import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Play } from "lucide-react";
import { Container } from "@/components/ui";
import { blogUrl, videos, youtubeUrl } from "@/data/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/videos" },
  title: "Videos",
  description:
    "Mi canal de YouTube y los videos publicados: casos de estudio explicados en pantalla, desde el problema hasta el sistema funcionando.",
};

export default function VideosPage() {
  const ld = videos.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: videos.map((v, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "VideoObject", name: v.title, description: v.description ?? v.title, embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtube}`, thumbnailUrl: `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg` },
        })),
      }
    : null;

  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}

      <header className="border-b border-line pt-28 sm:pt-36">
        <Container className="pb-14 sm:pb-20">
          <p className="inline-flex items-center gap-2 font-hud text-xl uppercase text-[#ffd23f]">
            <Play className="size-5" aria-hidden /> Sala de cine
          </p>
          <h1 className="mt-2 max-w-4xl font-pixel text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] text-[#c8f031] [text-shadow:4px_4px_0_#3a24b0]">
            Videos
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-fg">
            Un proyecto se entiende mejor cuando lo ves funcionando. Aquí reúno los videos que publico en mi canal.
          </p>
          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="pulse mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-7 py-3.5 text-lg font-semibold text-[#0d0b24]">
            Ir a mi canal <ArrowUpRight className="size-5" aria-hidden />
          </a>
        </Container>
      </header>

      <section className="py-16 sm:py-24">
        <Container>
          {videos.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2">
              {videos.map((v) => (
                <li key={v.youtube} className="overflow-hidden rounded-2xl border border-line bg-surface">
                  <div className="aspect-video bg-black">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${v.youtube}`}
                      title={v.title}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="size-full border-0"
                    />
                  </div>
                  <div className="p-5">
                    {v.caseSlug && <p className="font-hud text-lg uppercase text-accent-2-ink">Caso de estudio</p>}
                    <h2 className="text-xl font-bold text-fg">{v.title}</h2>
                    {v.description && <p className="mt-1 text-base leading-relaxed text-muted">{v.description}</p>}
                    {v.caseSlug && (
                      <Link href={`/proyectos/${v.caseSlug}`} className="mt-3 inline-flex items-center gap-1.5 font-hud text-xl uppercase text-accent-ink hover:underline">
                        Leer el caso <ArrowUpRight className="size-5" aria-hidden />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="max-w-3xl rounded-2xl border-2 border-dashed border-line p-8 sm:p-10">
              <p className="font-pixel text-3xl leading-tight text-fg sm:text-4xl">Todavía no hay videos aquí</p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Prefiero decirlo claro: esta sala está vacía por ahora. Cuando publique videos, aparecerán en esta página con su caso de estudio al lado.
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Mientras tanto, cada proyecto ya está explicado por escrito, con su problema, sus reglas de negocio y su arquitectura.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/proyectos" className="inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
                  Leer los casos de estudio
                </Link>
                <a href={`${blogUrl}/blog`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
                  Leer el blog ↗
                </a>
              </div>
            </div>
          )}
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-24">
        <Container className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div>
            <p className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Entérate cuando publique</p>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">
              Suscríbete al canal, o recibe lo nuevo en tu correo con la newsletter gratuita.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
              <Play className="size-4" aria-hidden /> Canal
            </a>
            <Link href="/newsletter" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
              <Mail className="size-4" aria-hidden /> Newsletter
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
