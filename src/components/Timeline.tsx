import { Briefcase, CheckCircle2, GraduationCap, Lightbulb } from "lucide-react";
import { timeline, timelineIntro } from "@/data/portfolio";
import type { TimelineItem } from "@/data/portfolio";
import { Container, SectionHeader } from "./ui";

function FinishedBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-2 px-3 py-1 text-xs font-bold text-on-accent-2">
      <CheckCircle2 className="size-3.5" />
      {label}
    </span>
  );
}

function Experience({ item }: { item: TimelineItem }) {
  return (
    <article className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-on-accent">
            <Briefcase className="size-6" />
          </span>
          <div>
            <h3 className="text-2xl font-bold tracking-[-0.025em] text-fg sm:text-3xl">{item.org}</h3>
            <p className="mt-1 text-lg text-muted">{item.role}</p>
          </div>
        </div>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-bold text-accent-ink">
          {item.period} · {item.status}
        </span>
      </div>

      <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-fg">{item.summary}</p>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h4 className="mb-4 text-base font-bold text-fg">Qué hacía</h4>
          <ul className="space-y-3">
            {item.points.map((p) => (
              <li key={p} className="flex gap-3 text-base leading-relaxed text-muted">
                <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        {item.takeaways && (
          <div className="rounded-2xl bg-accent-2-soft p-6">
            <h4 className="mb-4 flex items-center gap-2 text-base font-bold text-accent-2-ink">
              <Lightbulb className="size-5" />
              Lo que me llevé al análisis de sistemas
            </h4>
            <ul className="space-y-4">
              {item.takeaways.map((t) => (
                <li key={t} className="text-base leading-relaxed text-fg">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

function Education({ item }: { item: TimelineItem }) {
  return (
    <article className="flex flex-col rounded-3xl border border-line p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-accent-2-soft text-accent-2-ink">
          <GraduationCap className="size-6" />
        </span>
        <FinishedBadge label={item.status} />
      </div>
      <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em] text-fg">{item.role}</h3>
      <p className="mt-1 text-base font-semibold text-accent-2-ink">{item.org}</p>
      <p className="mt-4 text-base leading-relaxed text-muted">{item.summary}</p>
      <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
        {item.points.map((p) => (
          <li key={p} className="flex gap-3 text-base text-fg">
            <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent-2" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Timeline() {
  const work = timeline.filter((t) => t.type === "operativo");
  const studies = timeline.filter((t) => t.type === "academico");

  return (
    <section id="experiencia" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader title="Experiencia y formación" pixel description={timelineIntro} />

        <div className="space-y-6">
          {work.map((item) => (
            <Experience key={item.org} item={item} />
          ))}
          <div className="grid gap-6 md:grid-cols-2">
            {studies.map((item) => (
              <Education key={item.org} item={item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
