import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Gift, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui";
import { blogUrl, contact } from "@/data/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/recursos" },
  title: "Recursos gratis",
  description:
    "Siete herramientas gratis y sin registro que construí: carta web con pedidos por WhatsApp, página de negocio, afiches, prompts, calendario de contenido, portafolio con estilo retro y cotizador.",
};

const recursos = [
  { id: "constructor", t: "Constructor de carta web", d: "Escribe los datos de tu negocio, mira cómo queda en vivo y descarga un archivo listo para publicar. Los pedidos te llegan ordenados a tu WhatsApp.", para: "Pastelerías, restaurantes, emprendimientos de comida", caso: "pasteleria-almendra" },
  { id: "pagina-negocio", t: "Página de negocio", d: "Una página con lo esencial: qué haces, tus servicios, quién eres, horario y un botón de WhatsApp siempre visible.", para: "Negocios locales y profesionales independientes" },
  { id: "afiches", t: "Generador de afiches", d: "Cuenta qué ofreces y te propone titulares y llamadas a la acción. Descarga el afiche en PNG para redes o para imprimir.", para: "Promociones y publicaciones en redes" },
  { id: "prompts", t: "Biblioteca de prompts", d: "Prompts listos para copiar con un clic, con filtros y descarga del pack completo. Reemplazas lo que va entre [corchetes] con tus datos.", para: "Quien empieza a usar IA en su trabajo" },
  { id: "calendario", t: "Calendario de contenido", d: "Un mes de publicaciones: qué subir, en qué formato y con qué texto. Descargable para Excel o tu calendario.", para: "Negocios que no saben qué publicar" },
  { id: "portafolio", t: "Portafolio con estilo", d: "Tu historia, habilidades y proyectos en una página con estilo de videojuego retro, como este portafolio.", para: "Quien busca trabajo o quiere mostrarse" },
  { id: "cotizador", t: "Cotizador", d: "Una cotización clara en minutos, con descuento e impuesto opcional. Imprímela, guárdala como PDF o envíala por WhatsApp.", para: "Freelancers y negocios que cotizan seguido" },
];

const metas = [
  { q: "Quiero recibir pedidos por WhatsApp", id: "constructor" },
  { q: "Quiero que mi negocio tenga una página", id: "pagina-negocio" },
  { q: "Quiero publicar y no sé qué", id: "calendario" },
  { q: "Quiero hacer un afiche", id: "afiches" },
  { q: "Quiero empezar con IA", id: "prompts" },
  { q: "Quiero cotizar un trabajo", id: "cotizador" },
  { q: "Busco trabajo y quiero mostrarme", id: "portafolio" },
];

const faq = [
  { q: "¿Son gratis de verdad?", a: "Sí. No piden tarjeta, no tienen versión de pago escondida y no piden registro." },
  { q: "¿Qué pasa con lo que escribo?", a: "Las herramientas funcionan en tu navegador: lo que escribes no se envía a ningún servidor mío." },
  { q: "¿Puedo usar lo que descargue en mi negocio?", a: "Sí, es tuyo. Cartas, afiches, páginas y cotizaciones están pensados para publicarse o enviarse tal cual." },
  { q: "¿Y si necesito algo que no hacen?", a: "Escríbeme. Si es un caso concreto de tu negocio, puedo construirlo a tu medida." },
];

export default function RecursosPage() {
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tus recursos gratis y quiero conversar.")}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Recursos gratis",
    itemListElement: recursos.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.t, url: `${blogUrl}/recursos#${r.id}` })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <header className="border-b border-line pt-28 sm:pt-36">
        <Container className="pb-14 sm:pb-20">
          <p className="inline-flex items-center gap-2 font-hud text-xl uppercase text-[#ffd23f]">
            <Gift className="size-5" aria-hidden /> Gratis · sin registro
          </p>
          <h1 className="mt-2 max-w-4xl font-pixel text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] text-[#c8f031] [text-shadow:4px_4px_0_#3a24b0]">
            Herramientas que construí para ti
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-fg">
            Además de los casos de estudio, armé siete herramientas que cualquiera puede usar para su negocio. Funcionan en el navegador, no piden registro y están en mi blog.
          </p>
          <p className="mt-3 max-w-[60ch] text-base text-muted">
            Son aplicaciones reales y pequeñas: una buena prueba de cómo trabajo, de la idea a algo que se puede usar.
          </p>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
            {[
              { n: String(recursos.length), l: "herramientas" },
              { n: "0", l: "registros ni pagos" },
              { n: "100%", l: "en tu navegador" },
            ].map((c) => (
              <div key={c.l} className="border-l-4 border-[#c8f031] pl-4">
                <dd className="font-sans font-extrabold text-4xl leading-none text-fg tabular-nums">{c.n}</dd>
                <dt className="mt-1 font-hud text-lg uppercase leading-tight text-subtle">{c.l}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <section className="border-b border-line py-14 sm:py-20">
        <Container>
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-4xl">¿Qué quieres lograr?</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {metas.map((m) => (
              <li key={m.id}>
                <a href={`#${m.id}`} className="inline-block rounded-full border-2 border-line px-4 py-2 text-base font-semibold text-fg transition-colors hover:border-accent hover:bg-surface">
                  {m.q}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {recursos.map((r, i) => (
              <li key={r.id} id={r.id} className="flex scroll-mt-24 flex-col rounded-2xl border border-line bg-surface p-6 target:border-accent target:shadow-[0_0_0_3px_var(--accent)]">
                <span className="font-sans font-extrabold text-3xl text-accent-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 text-xl font-bold text-fg">{r.t}</h2>
                <p className="mt-2 text-base leading-relaxed text-muted">{r.d}</p>
                <p className="mt-3 font-hud text-lg uppercase leading-tight text-accent-2-ink">Para: {r.para}</p>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 font-hud text-xl uppercase text-accent-ink">
                  <a href={`${blogUrl}/recursos#${r.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                    Usarla gratis <ArrowUpRight className="size-5" aria-hidden />
                  </a>
                  {r.caso && (
                    <Link href={`/proyectos/${r.caso}`} className="inline-flex items-center gap-1.5 hover:underline">
                      Ver el caso <ArrowUpRight className="size-5" aria-hidden />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <Container className="max-w-4xl">
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Preguntas frecuentes</h2>
          <div className="mt-8 space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-surface p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-fg marker:hidden">
                  {f.q}
                  <span className="font-hud text-2xl text-accent-ink transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-24">
        <Container className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <div>
            <p className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">¿Necesitas algo distinto?</p>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">
              Si ninguna herramienta resuelve tu caso, puedo construir algo a tu medida. Cuéntame qué se traba y lo conversamos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="pulse inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
              <MessageCircle className="size-4" aria-hidden /> Escríbeme
            </a>
            <Link href="/servicios" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
              Ver servicios
            </Link>
            <Link href="/newsletter" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
              Newsletter
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
