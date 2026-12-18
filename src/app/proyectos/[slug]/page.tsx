import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, MessageCircle } from "lucide-react";
import { caseZone, contact, getCaseStudy, profile, publicCases } from "@/data/portfolio";
import { servicios } from "@/data/servicios";
import { siteUrl } from "@/lib/site";
import { ZoneScene } from "@/components/pixel/zones";
import { ButtonLink, Container, StatusBadge, Tag } from "@/components/ui";

type Params = { params: Promise<{ slug: string }> };

/* Solo existen páginas para los casos publicados. */
export const dynamicParams = false;

export function generateStaticParams() {
  return publicCases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return { title: `${c.name} — ${c.tagline}`, description: c.summary, alternates: { canonical: `/proyectos/${slug}` } };
}

/* La numeración refleja la estructura fija que comparten todos los casos. */
const sections = [
  { id: "contexto", n: "1", title: "Contexto y problema de negocio", short: "Contexto" },
  { id: "solucion", n: "2", title: "Solución y flujo operativo", short: "Solución" },
  { id: "arquitectura", n: "3", title: "Arquitectura y stack técnico", short: "Arquitectura" },
  { id: "rol", n: "4", title: "Mi rol y decisiones clave", short: "Mi rol" },
  { id: "estado", n: "5", title: "Estado y entregables", short: "Estado" },
];

function Section({ id, children }: { id: string; children: React.ReactNode }) {
  const s = sections.find((x) => x.id === id)!;
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-14 first:border-t-0 first:pt-0">
      <h2 className="flex items-baseline gap-4 font-pixel text-[1.9rem] leading-tight text-fg sm:text-[2.5rem]">
        <span className="text-accent-ink tabular-nums">{s.n}.</span>
        {s.title}
      </h2>
      <div className="mt-8 space-y-8">{children}</div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-4 font-hud text-xl uppercase leading-none text-accent-ink">{children}</h3>;
}

function Lead({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[65ch] text-lg leading-relaxed text-fg">{children}</p>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-base leading-relaxed text-muted">
          <span className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent" />
          {i}
        </li>
      ))}
    </ul>
  );
}

function FlowColumn({ title, steps, tone }: { title: string; steps: string[]; tone: "asis" | "tobe" }) {
  const isToBe = tone === "tobe";
  return (
    <div className={`rounded-2xl p-6 ${isToBe ? "bg-accent text-on-accent" : "border border-line bg-surface text-fg"}`}>
      <p className="mb-5 font-hud text-xl uppercase leading-none">{title}</p>
      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-4 text-base leading-snug">
            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums ${
                isToBe ? "bg-on-accent text-accent" : "bg-surface-2 text-muted"
              }`}
            >
              {i + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const idx = publicCases.findIndex((x) => x.slug === c.slug);
  const next = publicCases[(idx + 1) % publicCases.length];
  const prev = publicCases[(idx - 1 + publicCases.length) % publicCases.length];
  const relacionados = servicios.filter((s) => s.caso === c.slug);
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hola Gustavo, vi el caso "${c.name}" en tu portafolio y quiero conversar.`)}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: c.name,
        headline: c.tagline,
        description: c.summary,
        url: `${siteUrl}/proyectos/${c.slug}`,
        inLanguage: "es-PE",
        author: { "@type": "Person", name: profile.fullName },
        keywords: c.stack.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Proyectos", item: `${siteUrl}/proyectos` },
          { "@type": "ListItem", position: 3, name: c.name, item: `${siteUrl}/proyectos/${c.slug}` },
        ],
      },
    ],
  };
  const ficha = [
    { l: "Categoría", v: c.category },
    { l: "Reglas de negocio", v: String(c.solution.businessRules.length) },
    { l: "Decisiones clave", v: String(c.role.decisions.length) },
    { l: "Entregables", v: String(c.delivery.deliverables.length) },
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="border-b border-line">
        <div className="relative h-[38vh] min-h-[240px] overflow-hidden border-b-4 border-[#0d0b24] sm:h-[56vh]">
          <ZoneScene zone={caseZone[c.slug]} align="xMidYMid" className="absolute inset-0 h-full w-full" />
          <span className="absolute bottom-4 left-4 bg-[#0d0b24] px-3 py-1 font-hud text-xl uppercase text-[#ffd23f] sm:left-6">
            Caso {c.index} · {c.name}
          </span>
        </div>
        <Container className="pb-16 pt-10 sm:pb-20 sm:pt-12">
          <Link
            href="/proyectos"
            className="group inline-flex items-center gap-2 font-hud text-xl uppercase text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Todos los casos
          </Link>

          <div className="mt-12">
            <StatusBadge status={c.status} />
          </div>
          <h1 className="fade-up mt-4 font-pixel text-[clamp(3rem,9vw,6rem)] leading-[0.9] text-fg">
            {c.name}
          </h1>
          {c.codename && <p className="mt-3 font-mono text-sm text-accent-2-ink">{c.codename}</p>}
          <p className="mt-6 text-2xl font-semibold tracking-[-0.015em] text-fg sm:text-3xl">{c.tagline}</p>
          <p className="mt-2 text-base text-subtle">{c.category}</p>
          <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-muted">{c.summary}</p>

          <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {ficha.map((f) => (
              <div key={f.l} className="border-l-4 border-accent pl-3">
                <dt className="font-hud text-base uppercase text-subtle">{f.l}</dt>
                <dd className="text-base font-bold leading-tight text-fg">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-1.5">
            {c.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-line px-5 py-2.5 text-sm font-semibold text-fg hover:border-accent hover:bg-surface">
              <MessageCircle className="size-4" aria-hidden /> Hablemos de este caso
            </a>
          </div>

          {c.links.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-3">
              {c.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pulse group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent"
                >
                  Ver en vivo: {l.label}
                  <ExternalLink className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          )}
        </Container>
      </header>

      {/* Índice del caso en móvil (en escritorio va al costado) */}
      <nav aria-label="Secciones del caso" className="sticky top-16 z-10 border-b border-line bg-bg/95 backdrop-blur lg:hidden">
        <ul className="flex gap-2 overflow-x-auto px-4 py-2">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="inline-flex gap-2 border-2 border-line px-3 py-1 font-hud text-lg uppercase leading-tight text-muted hover:border-fg hover:text-fg">
                <span className="text-accent-ink">{s.n}</span>
                {s.short}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Container className="grid gap-12 py-16 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Secciones del caso" className="hidden lg:block">
          <ul className="sticky top-24 space-y-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                >
                  <span className="text-accent-ink tabular-nums">{s.n}</span>
                  {s.short}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 max-w-3xl">
          <Section id="contexto">
            <Lead>{c.context.problem}</Lead>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <Label>A quién afecta</Label>
                <Bullets items={c.context.stakeholders} />
              </div>
              <div>
                <Label>Puntos de dolor</Label>
                <Bullets items={c.context.painPoints} />
              </div>
            </div>
          </Section>

          <Section id="solucion">
            <Lead>{c.solution.overview}</Lead>
            <div className="grid gap-4 md:grid-cols-2">
              <FlowColumn title="Antes (AS-IS)" steps={c.solution.asIs} tone="asis" />
              <FlowColumn title="Después (TO-BE)" steps={c.solution.toBe} tone="tobe" />
            </div>
            <div>
              <Label>Reglas de negocio</Label>
              <dl className="divide-y divide-line border-y border-line">
                {c.solution.businessRules.map((r) => (
                  <div key={r.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-4">
                    <dt className="text-sm font-bold text-accent-ink tabular-nums">{r.id}</dt>
                    <dd className="text-base leading-relaxed text-muted">{r.rule}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Section>

          <Section id="arquitectura">
            <Lead>{c.architecture.overview}</Lead>
            <ol className="divide-y divide-line border-y border-line">
              {c.architecture.layers.map((layer) => (
                <li key={layer.name} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-6">
                  <span className="text-base font-bold text-fg">{layer.name}</span>
                  <span className="text-base leading-relaxed text-muted">{layer.detail}</span>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="rol">
            <Lead>{c.role.summary}</Lead>
            <div>
              <Label>Responsabilidades</Label>
              <Bullets items={c.role.responsibilities} />
            </div>
            <div>
              <Label>Decisiones clave</Label>
              <div className="space-y-6 px-1">
                {c.role.decisions.map((d) => (
                  <div key={d.decision} className="pixel-box p-5">
                    <p className="text-base font-bold leading-snug text-[#c8f031]">{d.decision}</p>
                    <p className="mt-2 text-base leading-relaxed text-[#e4e0ff]">{d.rationale}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section id="estado">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={c.status} />
              <span className="text-base text-muted">{c.delivery.statusNote}</span>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <Label>Entregables</Label>
                <Bullets items={c.delivery.deliverables} />
              </div>
              <div>
                <Label>Próximos pasos</Label>
                <Bullets items={c.delivery.nextSteps} />
              </div>
            </div>
            <div className="rounded-2xl bg-surface-2 p-5">
              <Label>Limitaciones, dichas con claridad</Label>
              <p className="text-base leading-relaxed text-muted">{c.delivery.limitations}</p>
            </div>
          </Section>
        </div>
      </Container>

      {/* Cierre: invitación a conversar + siguiente caso */}
      <section className="border-t border-line bg-surface">
        <Container className="grid gap-10 py-16 sm:py-20 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div>
            <p className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">
              ¿Un reto parecido en tu operación?
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="pulse inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
                <MessageCircle className="size-4" aria-hidden /> Conversemos por WhatsApp
              </a>
              <ButtonLink href="/contacto" variant="secondary">
                Otras formas de contacto
              </ButtonLink>
            </div>
            {relacionados.length > 0 && (
              <div className="mt-8">
                <p className="font-hud text-lg uppercase text-subtle">Este caso respalda estos servicios</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {relacionados.map((r) => (
                    <li key={r.t}>
                      <Link href="/servicios" className="inline-block border-2 border-line px-3 py-1 font-hud text-lg uppercase text-fg hover:border-accent">
                        {r.t}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="space-y-4">
          <Link
            href={`/proyectos/${prev.slug}`}
            className="group flex items-center gap-4 rounded-2xl border border-line bg-bg p-4 transition-colors hover:border-accent-2-ink"
          >
            <ArrowLeft className="size-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>
              <span className="block text-sm font-medium text-subtle">Caso anterior</span>
              <span className="block text-lg font-bold tracking-[-0.02em] text-fg">{prev.name}</span>
            </span>
          </Link>
          <Link
            href={`/proyectos/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-2xl border border-line bg-bg p-6 transition-colors hover:border-accent-2-ink"
          >
            <span>
              <span className="block text-sm font-medium text-subtle">Siguiente caso</span>
              <span className="mt-1 block text-2xl font-bold tracking-[-0.02em] text-fg">{next.name}</span>
            </span>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
          </div>
        </Container>
      </section>
    </article>
  );
}
