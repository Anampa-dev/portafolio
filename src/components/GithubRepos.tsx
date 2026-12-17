import Link from "next/link";
import { ArrowUpRight, Github, Star } from "lucide-react";
import { contact, githubFallback, githubUser, repoCase, repoNames, publicCases } from "@/data/portfolio";
import { getPortfolioRepos, portfolioTopic, timeAgo } from "@/lib/github";
import { Container, Tag } from "./ui";

/** Nombre legible a partir del nombre del repositorio ("analisis-ventas-retail-sql" → "Analisis ventas retail sql"). */
function humanize(name: string) {
  const s = name.replace(/[-_]+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export async function GithubRepos() {
  const { repos: all } = await getPortfolioRepos(
    githubUser,
    githubFallback.map((r) => ({
      name: r.name,
      description: r.description,
      url: `https://github.com/${githubUser}/${r.name}`,
      homepage: ("homepage" in r ? r.homepage : null) ?? null,
      language: r.language,
      pushedAt: null,
      stars: 0,
    })),
  );
  // Los repositorios que ya son un caso de estudio se leen arriba; aquí van los demás.
  const repos = all.filter((r) => !repoCase[r.name]);
  if (repos.length === 0) return null;

  return (
    <section id="github" className="py-24 sm:py-32">
      <Container>
        <div className="mb-12 max-w-3xl sm:mb-16">
          <h2 className="font-pixel text-4xl leading-none text-fg sm:text-6xl">Más en GitHub</h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
            Los casos de estudio ya están arriba. Aquí aparece, sola, cada repositorio público mío con la etiqueta{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 text-base text-fg">{portfolioTopic}</code> que todavía no es un caso, con su
            último cambio.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {repos.map((r) => {
            const slug = repoCase[r.name];
            const caseStudy = slug ? publicCases.find((c) => c.slug === slug) : undefined;
            return (
              <li
                key={r.name}
                className="flex h-full flex-col rounded-3xl border-2 border-line bg-surface p-5 transition-colors duration-300 hover:border-accent"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-pixel text-2xl leading-tight text-fg sm:text-3xl">{caseStudy?.name ?? repoNames[r.name] ?? humanize(r.name)}</h3>
                  <Github className="mt-1 size-5 shrink-0 text-muted" aria-hidden />
                </div>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted">{r.description ?? "Sin descripción todavía."}</p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {r.language && <Tag>{r.language}</Tag>}
                  {r.pushedAt && <Tag>Actualizado {timeAgo(r.pushedAt)}</Tag>}
                  {r.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                      <Star className="size-3.5" aria-hidden /> {r.stars}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-hud text-xl uppercase text-accent-ink">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                    Ver código <ArrowUpRight className="size-5" aria-hidden />
                  </a>
                  {r.homepage && (
                    <a href={r.homepage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                      Ver en vivo <ArrowUpRight className="size-5" aria-hidden />
                    </a>
                  )}
                  {caseStudy && (
                    <Link href={`/proyectos/${caseStudy.slug}`} className="inline-flex items-center gap-1.5 hover:underline">
                      Leer el caso <ArrowUpRight className="size-5" aria-hidden />
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-base text-muted">
          Todos mis repositorios públicos:{" "}
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-ink underline underline-offset-4">
            github.com/{githubUser}
          </a>
        </p>
      </Container>
    </section>
  );
}
