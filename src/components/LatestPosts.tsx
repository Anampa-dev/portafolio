import { ArrowRight } from "lucide-react";
import { blogUrl } from "@/data/portfolio";
import { getLatestPosts } from "@/lib/blog";
import { Container } from "./ui";

const fecha = (d: string) => {
  const t = new Date(d);
  return Number.isNaN(t.getTime()) ? "" : t.toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

/** Últimos artículos del blog (leídos de su RSS). Si no se pueden leer, la sección no aparece. */
export async function LatestPosts() {
  const posts = await getLatestPosts(3);
  if (posts.length === 0) return null;
  return (
    <section id="blog" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <Container>
        <p className="font-hud text-xl uppercase text-[#ffd23f]">Del blog</p>
        <h2 className="mt-2 font-pixel text-3xl leading-none text-fg sm:text-5xl">Lo último que escribí</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.link}>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border-2 border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <span className="font-hud text-base uppercase text-subtle">
                  {[p.category, fecha(p.date)].filter(Boolean).join(" · ")}
                </span>
                <h3 className="mt-2 font-pixel text-xl leading-snug text-fg">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 font-hud text-lg uppercase text-[#ab98ff]">
                  Leer artículo <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href={`${blogUrl}/blog`} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
          Ver todos los artículos ↗
        </a>
      </Container>
    </section>
  );
}
