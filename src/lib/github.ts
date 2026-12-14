/**
 * Repositorios de GitHub que aparecen solos en el portafolio.
 * Regla: cualquier repositorio PÚBLICO de la cuenta con la etiqueta (topic) "portafolio".
 * Se vuelve a consultar cada hora. Si GitHub no responde (límite de consultas, caída), se muestra una
 * lista de respaldo en vez de ocultar la sección.
 */
export interface PortfolioRepo {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  /** null cuando los datos son de respaldo (sin fecha real). */
  pushedAt: string | null;
  stars: number;
}

export const portfolioTopic = "portafolio";

export async function getPortfolioRepos(
  user: string,
  fallback: PortfolioRepo[],
): Promise<{ repos: PortfolioRepo[]; live: boolean }> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "portafolio-gustavo",
    };
    // Opcional: un token de solo lectura (GITHUB_TOKEN en Vercel) sube el límite de consultas.
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    // /users/{user}/repos incluye los topics y tiene un límite mucho mayor que /search.
    const res = await fetch(`https://api.github.com/users/${user}/repos?type=owner&sort=pushed&per_page=100`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const json = (await res.json()) as {
      name: string;
      description: string | null;
      html_url: string;
      homepage: string | null;
      language: string | null;
      pushed_at: string;
      stargazers_count: number;
      topics?: string[];
      fork: boolean;
      private: boolean;
    }[];
    const repos = json
      .filter((r) => !r.fork && !r.private && r.topics?.includes(portfolioTopic))
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        pushedAt: r.pushed_at,
        stars: r.stargazers_count,
      }));
    return repos.length ? { repos, live: true } : { repos: fallback, live: false };
  } catch {
    return { repos: fallback, live: false };
  }
}

/** "hace 3 días", "hace 2 horas"… */
export function timeAgo(iso: string, now = Date.now()): string {
  const diff = Math.max(0, now - new Date(iso).getTime());
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [1000 * 60 * 60 * 24 * 365, "year"],
    [1000 * 60 * 60 * 24 * 30, "month"],
    [1000 * 60 * 60 * 24, "day"],
    [1000 * 60 * 60, "hour"],
    [1000 * 60, "minute"],
  ];
  const rtf = new Intl.RelativeTimeFormat("es", { numeric: "auto" });
  for (const [ms, unit] of units) if (diff >= ms) return rtf.format(-Math.floor(diff / ms), unit);
  return "hace un momento";
}
