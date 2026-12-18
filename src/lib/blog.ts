import { blogUrl } from "@/data/portfolio";

export interface BlogPost {
  title: string;
  link: string;
  description: string;
  date: string;
  category?: string;
}

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[|\]\]>$/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
};

/** Últimos artículos del blog, leídos de su RSS (se actualiza cada hora). Si falla, devuelve []. */
export async function getLatestPosts(n = 3): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${blogUrl}/feed.xml`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.split("<item>").slice(1, n + 1);
    return items
      .map((it) => ({
        title: tag(it, "title"),
        link: tag(it, "link"),
        description: tag(it, "description"),
        date: tag(it, "pubDate"),
        category: tag(it, "category") || undefined,
      }))
      .filter((p) => p.title && p.link.startsWith("http"));
  } catch {
    return [];
  }
}
