import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, MessageCircle } from "lucide-react";
import { Inventory } from "@/components/Inventory";
import { Personal } from "@/components/Personal";
import { Timeline } from "@/components/Timeline";
import { ButtonLink, Container } from "@/components/ui";
import { contact, courses, profile, publicCases, story, timeline } from "@/data/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/sobre-mi" },
  title: "Sobre mí",
  description:
    "Gustavo Anampa Ventura, de Lima: de las operaciones de tienda y el soporte técnico al análisis de negocio y sistemas. Mi historia, cómo trabajo, mi formación y qué busco.",
};

const principios = [
  { t: "Primero entender, después construir", d: "Antes de escribir una línea, me siento a ver cómo trabaja el negocio y qué reglas no se pueden romper." },
  { t: "Decir el estado real", d: "Cuento qué está en producción y qué todavía es un prototipo. Prefiero una verdad pequeña a una promesa grande." },
  { t: "Verificar de punta a punta", d: "Dirijo agentes de IA como un equipo, pero cada entrega se prueba antes de avanzar." },
  { t: "Explicar sin jerga", d: "Si alguien del negocio no entiende lo que hice, todavía no terminé de explicarlo." },
];

const indice = [
  { id: "historia", t: "Historia" },
  { id: "como-trabajo", t: "Cómo trabajo" },
  { id: "enfoque", t: "Habilidades" },
  { id: "experiencia", t: "Experiencia" },
  { id: "cursos", t: "Cursos" },
  { id: "detras", t: "Detrás del código" },
  { id: "busco", t: "Qué busco" },
];

export default function SobreMiPage() {
  const cifras = [
    { n: timeline.filter((t) => t.type === "operativo").length, l: "puestos en operaciones, soporte y logística" },
    { n: timeline.filter((t) => t.type === "academico").length, l: "carreras completas" },
    { n: publicCases.length, l: "casos de estudio" },
    { n: new Set(publicCases.flatMap((c) => c.stack)).size, l: "tecnologías usadas" },
  ];
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu portafolio y quiero conversar.")}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: profile.fullName,
      jobTitle: profile.role,
      address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
      sameAs: [contact.github, contact.linkedin],
      description: profile.subheadline,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <header className="border-b border-line pt-28 sm:pt-36">
        <Container className="grid items-center gap-10 pb-16 sm:pb-24 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <p className="font-hud text-xl uppercase text-[#ffd23f]">Sobre mí · {profile.location}</p>
            <h1 className="mt-2 font-pixel text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.92] text-[#c8f031] [text-shadow:4px_4px_0_#3a24b0]">
              {profile.fullName}
            </h1>
            <p className="mt-4 font-hud text-2xl uppercase leading-tight text-fg sm:text-3xl">{profile.role}</p>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-fg">{profile.subheadline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="pulse inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
                <MessageCircle className="size-4" aria-hidden /> Hablemos
              </a>
              <a href={contact.cvUrl} download className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
                <Download className="size-4" aria-hidden /> Descargar CV
              </a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/fotos/gustavo-hero-640.webp" alt="Gustavo Anampa Ventura sonriendo en las dunas de Ica, Perú" width={900} height={900} className="mx-auto aspect-[4/5] w-full max-w-xs rotate-2 border-4 border-[#c8f031] object-cover shadow-[8px_8px_0_#3a24b0]" />
        </Container>
      </header>

      <nav aria-label="En esta página" className="sticky top-16 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <Container>
          <ul className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
            {indice.map((i) => (
              <li key={i.id} className="shrink-0">
                <a href={`#${i.id}`} className="inline-block rounded-full border-2 border-line px-3 py-1 text-sm font-semibold text-fg hover:border-accent hover:bg-surface">
                  {i.t}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <section className="border-b border-line py-12 sm:py-16">
        <Container>
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {cifras.map((c) => (
              <div key={c.l} className="border-l-4 border-[#c8f031] pl-4">
                <dd className="font-sans font-extrabold text-5xl leading-none text-fg tabular-nums">{c.n}</dd>
                <dt className="mt-1 font-hud text-lg uppercase leading-tight text-subtle">{c.l}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="historia" className="scroll-mt-28 py-20 sm:py-28">
        <Container>
          <h2 className="font-pixel text-4xl leading-none text-fg sm:text-6xl">Mi historia, por niveles</h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
            Es la misma que recorres en el juego de la portada, contada de corrido.
          </p>
          <ol className="relative mt-12 space-y-6 border-l-4 border-dashed border-line pl-6 sm:pl-10">
            {story.map((s) => (
              <li key={s.zone} className="relative">
                <span className="absolute -left-[2.35rem] top-5 size-5 border-2 border-[#0d0b24] bg-[#c8f031] sm:-left-[3.35rem]" aria-hidden />
                <div className="rounded-2xl border border-line bg-surface p-6">
                  <p className="font-hud text-lg uppercase text-subtle">Nivel {s.level}</p>
                  <h3 className="font-pixel text-2xl leading-tight text-fg sm:text-3xl">{s.title}</h3>
                  <p className="font-hud text-lg uppercase leading-tight text-accent-2-ink">{s.place}</p>
                  <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-muted">{s.text}</p>
                  {s.caseSlug && (
                    <Link href={`/proyectos/${s.caseSlug}`} className="mt-4 inline-flex items-center gap-2 font-hud text-xl uppercase text-accent-ink hover:underline">
                      Leer el caso <ArrowRight className="size-5" aria-hidden />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="como-trabajo" className="scroll-mt-28 border-t border-line bg-surface py-20 sm:py-28">
        <Container>
          <h2 className="font-pixel text-4xl leading-none text-fg sm:text-6xl">Cómo trabajo</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {principios.map((p) => (
              <li key={p.t} className="border-l-4 border-[#c8f031] bg-bg p-5">
                <p className="text-xl font-bold text-fg">{p.t}</p>
                <p className="mt-1 text-base leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Inventory />
      <Timeline />

      <section id="cursos" className="scroll-mt-28 border-t border-line py-20 sm:py-28">
        <Container>
          <h2 className="font-pixel text-4xl leading-none text-fg sm:text-6xl">Cursos y formación complementaria</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {courses.map((c) => (
              <li key={c} className="flex gap-3 text-base leading-relaxed text-muted">
                <span className="mt-[0.6em] size-1.5 shrink-0 bg-[#c8f031]" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Personal />

      <section id="busco" className="scroll-mt-28 border-t border-line bg-surface py-20 sm:py-28">
        <Container className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div>
            <p className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Qué estoy buscando</p>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{profile.availability}</p>
            <p className="mt-2 text-base text-subtle">{profile.location} · Remoto o presencial</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contacto" pulse>Conversemos</ButtonLink>
            <ButtonLink href="/proyectos" variant="secondary">Ver proyectos</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
