import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { approach, publicCases } from "@/data/portfolio";
import { Container } from "./ui";

/* Los productos de la góndola rotan entre los colores del mundo. */
const boxColors = [
  "bg-[#c8f031] text-[#0d0b24]",
  "bg-[#ffd23f] text-[#0d0b24]",
  "bg-[#4cc9f0] text-[#0d0b24]",
  "bg-[#ff8fb1] text-[#0d0b24]",
  "bg-[#f4f1ff] text-[#0d0b24]",
  "bg-[#ff8a3d] text-[#0d0b24]",
];

export function Inventory() {
  return (
    <section id="enfoque" className="scroll-mt-28 bg-accent-2 py-24 text-on-accent-2 sm:py-32">
      <Container>
        <div className="mb-14 max-w-3xl">
          <h2 className="font-pixel text-4xl leading-none sm:text-6xl">Inventario de habilidades</h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-white/85">
            Ordenado como lo aprendí a ordenar en tienda: por góndola. {approach.intro}
          </p>
          <ol className="mt-8 flex flex-wrap gap-2 font-hud text-xl uppercase">
            {approach.steps.map((step, i) => (
              <li key={step} className="bg-[#0d0b24] px-3 py-1 text-[#c8f031]">
                {i + 1}. {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-10">
          {approach.pillars.map((pillar, pi) => (
            <article key={pillar.id} className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-10">
              <div>
                <p className="font-hud text-xl uppercase text-[#c8f031]">Góndola {pi + 1}</p>
                <h3 className="mt-1 font-pixel text-3xl leading-tight">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/85">{pillar.description}</p>
                <div className="mt-5 space-y-1.5">
                  {pillar.evidence.map((e) => {
                    const c = publicCases.find((x) => x.slug === e.slug);
                    if (!c) return null;
                    return (
                      <Link key={e.slug} href={`/proyectos/${e.slug}`} className="group flex items-start gap-2 text-sm">
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-[#c8f031] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        <span>
                          <span className="font-bold underline decoration-white/30 underline-offset-4 group-hover:decoration-[#c8f031]">
                            {c.name}
                          </span>
                          <span className="text-white/80"> — {e.note}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* La góndola */}
              <div className="self-end">
                <ul className="flex flex-wrap items-end gap-2 px-3 pt-3">
                  {pillar.skills.map((skill, i) => (
                    <li
                      key={skill}
                      className={`px-3 py-2 text-sm font-bold leading-tight shadow-[0_3px_0_rgba(0,0,0,0.3)] ${boxColors[(i + pi * 2) % boxColors.length]}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                <div className="h-3 bg-[#0d0b24]" />
                <ul className="flex flex-wrap gap-2 bg-[#0d0b24]/40 px-3 py-3">
                  {pillar.tools.map((t) => (
                    <li key={t} className="bg-[#ffd23f] px-2 py-0.5 font-hud text-lg leading-tight text-[#0d0b24]">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
