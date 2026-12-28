import Link from "next/link";
import { ArrowRight, Download, MessageCircle } from "lucide-react";
import { approach, contact, profile, publicCases, timeline } from "@/data/portfolio";
import { Container } from "./ui";

/** Resumen de un vistazo, para quien no quiere recorrer todo el juego. */
export function Summary() {
  const trabajos = timeline.filter((t) => t.type === "operativo");
  const carreras = timeline.filter((t) => t.type === "academico").length;
  const tecnologias = new Set(publicCases.flatMap((c) => c.stack)).size;
  const lugares = trabajos.map((t) => (t.org.startsWith("Proyectos propios") ? "Independiente" : t.org.replace("Supermercados Peruanos (Mass)", "Mass").replace(" Transporte de Carga E.I.R.L.", "")));
  const stats = [
    { n: trabajos.length, l: "puestos en operaciones, soporte y logística" },
    { n: carreras, l: "carreras completas" },
    { n: publicCases.length, l: "casos de estudio" },
    { n: tecnologias, l: "tecnologías usadas" },
  ];
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu portafolio y quiero conversar.")}`;

  return (
    <section id="resumen" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="font-hud text-xl uppercase text-[#ffd23f]">Resumen en 30 segundos</p>
            <div className="mt-3 flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/fotos/gustavo-retrato-240.webp" alt="" width={120} height={120} loading="lazy" className="size-20 shrink-0 border-4 border-[#c8f031] object-cover shadow-[4px_4px_0_#3a24b0]" />
              <div>
                <h2 className="font-pixel text-3xl leading-none text-fg sm:text-4xl">{profile.fullName}</h2>
                <p className="mt-1 font-hud text-xl uppercase leading-tight text-muted">{profile.role}</p>
              </div>
            </div>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-fg">{profile.subheadline}</p>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted">{profile.availability}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="pulse inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
              <Link href="/proyectos" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
                Ver proyectos <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a href={contact.cvUrl} download className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted underline underline-offset-4 hover:text-fg">
                <Download className="size-4" aria-hidden /> CV
              </a>
            </div>
          </div>

          <div>
            <dl className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.l} className="border-l-4 border-[#c8f031] pl-4">
                  <dt className="sr-only">{s.l}</dt>
                  <dd>
                    <span className="block font-sans font-extrabold text-5xl leading-none text-fg tabular-nums">{s.n}</span>
                    <span className="mt-1 block font-hud text-lg uppercase leading-tight text-subtle">{s.l}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 font-hud text-xl uppercase text-subtle">Dónde he trabajado</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {lugares.map((l) => (
                <li key={l} className="border-2 border-line px-3 py-1 font-hud text-lg uppercase leading-tight text-fg">{l}</li>
              ))}
            </ul>

            <p className="mt-10 font-hud text-xl uppercase text-subtle">Lo que hago bien</p>
            <ul className="mt-3 space-y-3">
              {approach.pillars.map((p) => (
                <li key={p.id} className="flex gap-3">
                  <span className="mt-[0.55em] size-2 shrink-0 bg-[#c8f031]" aria-hidden />
                  <span>
                    <strong className="block text-base text-fg">{p.title}</strong>
                    <span className="text-base leading-snug text-muted">{p.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
