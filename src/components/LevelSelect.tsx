import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { caseZone, publicCases, statusMeta, tallerCount } from "@/data/portfolio";
import { ZoneScene } from "./pixel/zones";
import { Container, StatusBadge, Tag } from "./ui";

export function LevelSelect() {
  return (
    <section id="casos" className="py-24 sm:py-32">
      <Container>
        <div className="mb-12 max-w-3xl sm:mb-16">
          <h2 className="font-pixel text-4xl leading-none text-fg sm:text-6xl">Selecciona un caso</h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
            Cada caso se lee como un análisis de negocio y sistemas: el problema, la solución y su flujo, la arquitectura,
            mi rol y el estado real de lo entregado.
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-2">
          {publicCases.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/proyectos/${c.slug}`}
                className="group block h-full rounded-3xl border-2 border-line bg-surface p-3 transition-colors duration-300 hover:border-accent"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
                    <ZoneScene zone={caseZone[c.slug]} className="block aspect-[16/9] w-full" />
                  </div>
                  <span className="absolute left-3 top-3 bg-[#0d0b24] px-2 py-0.5 font-hud text-lg uppercase leading-tight text-[#ffd23f]">
                    Caso {c.index}
                  </span>
                </div>
                <div className="px-3 pb-3 pt-5">
                  <StatusBadge status={c.status} />
                  <h3 className="mt-2 font-pixel text-3xl leading-none text-fg sm:text-4xl">{c.name}</h3>
                  <p className="mt-2 text-base font-semibold text-fg">{c.tagline}</p>
                  <p className="mt-3 text-base leading-relaxed text-muted">{c.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {c.stack.slice(0, 4).map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                    {c.stack.length > 4 && <Tag>+{c.stack.length - 4}</Tag>}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-hud text-xl uppercase text-accent-ink">
                    Jugar caso
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link href="/proyectos" className="inline-flex items-center gap-2 font-hud text-xl uppercase text-accent-ink hover:underline">
            Ver todos los proyectos y filtrarlos <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>

        {tallerCount > 0 && (
          <div className="mt-6 grid gap-6 rounded-3xl border-2 border-dashed border-line p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-center">
            <div className="overflow-hidden rounded-2xl">
              <ZoneScene zone="taller" className="block aspect-[16/9] w-full" />
            </div>
            <div className="px-3 pb-3 sm:pb-0">
              <p className="inline-flex items-center gap-2 font-hud text-xl uppercase text-accent-2-ink">
                <Lock className="size-4" />
                {statusMeta.taller.label} · {tallerCount} proyectos
              </p>
              <h3 className="mt-2 font-pixel text-3xl leading-none text-fg">Niveles bloqueados</h3>
              <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted">
                Dos productos propios que estoy construyendo sin prisa. Se desbloquean cuando estén a la altura de lo que
                imagino.
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
