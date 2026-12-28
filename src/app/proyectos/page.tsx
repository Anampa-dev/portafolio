import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import type { ExplorerCase } from "@/components/ProjectsExplorer";
import { ZoneScene } from "@/components/pixel/zones";
import { ButtonLink, Container } from "@/components/ui";
import { caseZone, contact, githubUser, publicCases, statusMeta, tallerCount } from "@/data/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/proyectos" },
  title: "Proyectos y casos de estudio",
  description:
    "Casos de estudio de negocio y sistemas con su problema, solución, arquitectura, mi rol y el estado real de lo entregado: Citaya, Nova, SwipeLab, Pastelería Almendra y análisis de ventas retail.",
};

const pasos = [
  { n: "1", t: "Contexto", d: "El problema de negocio y a quién afecta." },
  { n: "2", t: "Solución", d: "Cómo era el proceso y cómo quedó, con sus reglas." },
  { n: "3", t: "Arquitectura", d: "Las piezas técnicas y cómo se conectan." },
  { n: "4", t: "Mi rol", d: "Qué hice yo y qué decisiones tomé." },
  { n: "5", t: "Estado real", d: "Qué está entregado, qué falta y sus límites." },
];

export default function ProyectosPage() {
  const cases: ExplorerCase[] = publicCases.map((c) => ({
    slug: c.slug,
    index: c.index,
    name: c.name,
    tagline: c.tagline,
    category: c.category,
    summary: c.summary,
    status: c.status,
    stack: c.stack,
    zone: caseZone[c.slug],
  }));
  const enProduccion = publicCases.filter((c) => c.status === "produccion").length;
  const tecnologias = new Set(publicCases.flatMap((c) => c.stack)).size;
  const stats = [
    { n: publicCases.length, l: "casos publicados" },
    { n: enProduccion, l: "en producción" },
    { n: tecnologias, l: "tecnologías usadas" },
    { n: tallerCount, l: "en el taller" },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Casos de estudio de Gustavo Anampa Ventura",
    itemListElement: publicCases.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `/proyectos/${c.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="border-b border-line pt-28 sm:pt-36">
        <Container className="pb-14 sm:pb-20">
          <p className="font-hud text-xl uppercase text-accent-2-ink">Selección de nivel</p>
          <h1 className="mt-2 font-pixel text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.92] text-fg">Proyectos y casos de estudio</h1>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted">
            Cada caso se lee como un análisis de negocio y sistemas, y dice con claridad qué está en producción y qué sigue en construcción.
            Elige uno, o filtra por estado y tecnología.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="border-l-4 border-accent pl-4">
                <dt className="sr-only">{s.l}</dt>
                <dd>
                  <span className="block font-sans font-extrabold text-4xl leading-none text-fg tabular-nums">{s.n}</span>
                  <span className="mt-1 block font-hud text-lg uppercase text-subtle">{s.l}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <section className="py-16 sm:py-20">
        <Container>
          <ProjectsExplorer cases={cases} />
        </Container>
      </section>

      {tallerCount > 0 && (
        <section className="pb-4">
          <Container>
            <div className="grid gap-6 rounded-3xl border-2 border-dashed border-line p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-center">
              <div className="overflow-hidden rounded-2xl">
                <ZoneScene zone="taller" className="block aspect-[16/9] w-full" />
              </div>
              <div className="px-3 pb-3 sm:pb-0">
                <p className="inline-flex items-center gap-2 font-hud text-xl uppercase text-accent-2-ink">
                  <Lock className="size-4" />
                  {statusMeta.taller.label} · {tallerCount} proyectos
                </p>
                <h2 className="mt-2 font-pixel text-3xl leading-none text-fg">Niveles bloqueados</h2>
                <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted">
                  Dos productos propios que estoy construyendo sin prisa. No tienen enlaces todavía: se desbloquean cuando estén a la altura de lo que imagino.
                </p>
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Cómo se lee cada caso</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {pasos.map((p) => (
              <li key={p.n} className="rounded-2xl border border-line bg-surface p-5">
                <span className="font-sans font-extrabold text-3xl text-accent-ink tabular-nums">{p.n}</span>
                <p className="mt-2 text-lg font-bold text-fg">{p.t}</p>
                <p className="mt-1 text-base leading-snug text-muted">{p.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <Container className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div>
            <p className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">¿Tienes un reto parecido?</p>
            <p className="mt-4 max-w-[52ch] text-lg text-muted">Cuéntame qué se traba en tu operación o qué producto quieres construir. Te respondo personalmente.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/#contacto" pulse>Conversemos</ButtonLink>
              <a href={`https://github.com/${githubUser}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-2 border-line px-5 py-2.5 font-hud text-xl uppercase text-fg hover:border-fg">
                Ver el código en GitHub <ArrowUpRight className="size-5" aria-hidden />
              </a>
            </div>
          </div>
          <p className="text-base text-muted">
            También puedes <a href={contact.cvUrl} className="font-semibold text-fg underline underline-offset-4">descargar mi CV</a> o volver al{" "}
            <Link href="/" className="font-semibold text-fg underline underline-offset-4">recorrido del juego</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
