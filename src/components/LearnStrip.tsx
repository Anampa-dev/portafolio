import { blogUrl, youtubeUrl } from "@/data/portfolio";
import { Container } from "./ui";

const items = [
  { t: "Blog", d: "Guías de IA y tecnología, en simple.", h: blogUrl, ext: true },
  { t: "Recursos gratis", d: "Siete herramientas que se usan en el navegador.", h: "/recursos", ext: false },
  { t: "Newsletter", d: "Un correo por semana, sin spam.", h: "/newsletter", ext: false },
  { t: "Videos", d: "Canal de YouTube y biblioteca de videos.", h: "/videos", ext: false },
];

/** Invitación a lo gratuito: blog, herramientas, newsletter y videos. */
export function LearnStrip() {
  return (
    <section id="aprende" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <Container>
        <p className="font-hud text-xl uppercase text-[#ffd23f]">Aprende gratis</p>
        <h2 className="mt-2 font-pixel text-3xl leading-none text-fg sm:text-5xl">Lo que comparto</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <li key={i.t}>
              <a
                href={i.h}
                {...(i.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="block h-full rounded-2xl border-2 border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <h3 className="font-pixel text-xl text-fg">{i.t}{i.ext ? " ↗" : ""}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{i.d}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-subtle">
          También en{" "}
          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline underline-offset-4">
            YouTube ↗
          </a>
        </p>
      </Container>
    </section>
  );
}
