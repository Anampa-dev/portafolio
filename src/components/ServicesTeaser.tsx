import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicios } from "@/data/servicios";
import { Container } from "./ui";

/** Los cuatro servicios en la portada, cada uno con su caso real. */
export function ServicesTeaser() {
  return (
    <section id="servicios" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <Container>
        <div className="mb-12 max-w-3xl sm:mb-16">
          <p className="font-hud text-xl uppercase text-[#ffd23f]">Cómo puedo ayudarte</p>
          <h2 className="mt-2 font-pixel text-4xl leading-none text-fg sm:text-6xl">Servicios</h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
            Cuatro formas de trabajar juntos. Cada una tiene un caso real que la respalda.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {servicios.map((s, i) => (
            <li key={s.t}>
              <Link
                href={`/proyectos/${s.caso}`}
                className="group flex h-full flex-col rounded-2xl border-2 border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <span className="font-hud text-lg uppercase text-subtle">Servicio 0{i + 1}</span>
                <h3 className="mt-1 font-pixel text-2xl leading-tight text-fg">{s.t}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{s.para}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 font-hud text-lg uppercase text-[#ab98ff]">
                  Ver el caso que lo respalda
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link href="/servicios" className="inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
            Ver todos los servicios <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}
