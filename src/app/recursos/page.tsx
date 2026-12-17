import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Gift, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui";
import { blogUrl, contact } from "@/data/portfolio";

export const metadata: Metadata = {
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

export default function RecursosPage() {
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tus recursos gratis y quiero conversar.")}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Recursos gratis",
    itemListElement: recursos.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.t, url: `${blogUrl}/recursos#${r.id}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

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
        </Container>
      </header>

      <section className="py-16 sm:py-24">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {recursos.map((r, i) => (
              <li key={r.id} className="flex flex-col rounded-2xl border border-line bg-surface p-6">
                <span className="font-pixel text-3xl text-accent-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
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
