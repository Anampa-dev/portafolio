import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui";
import { contact, getCaseStudy, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Qué puedo hacer por tu negocio: ordenar procesos, software a medida, sitios web con pedidos por WhatsApp y herramientas con IA. Cada servicio, con un caso real que lo respalda.",
};

const servicios = [
  {
    t: "Análisis de procesos y requisitos",
    para: "Para negocios donde el trabajo se hace «como siempre» y nadie sabe bien dónde se pierde el tiempo.",
    d: "Entiendo cómo opera tu negocio, dónde se traba y qué reglas no se pueden romper, y lo dejo escrito: flujos, reglas, casos de uso y qué conviene automatizar primero.",
    da: ["Mapa del proceso actual y puntos de dolor", "Reglas de negocio y requisitos redactados con claridad", "Prioridad: qué resolver primero y por qué"],
    caso: "citaya",
  },
  {
    t: "Software a medida",
    para: "Para quien necesita una app, un panel o una automatización que no existe en el mercado tal como la necesita.",
    d: "De la idea a algo funcionando: modelo los datos, defino las reglas y dirijo la construcción en iteraciones, verificando cada entrega de punta a punta.",
    da: ["Diseño de datos y reglas de negocio", "Construcción por etapas, con avances que puedes probar", "Pruebas antes de cada entrega"],
    caso: "citaya",
  },
  {
    t: "Sitio web con pedidos o reservas",
    para: "Para negocios pequeños que venden por mensajes y quieren una carta o página clara que reciba pedidos.",
    d: "Un sitio simple, rápido en el celular y con pedido directo por WhatsApp, pensado para que quien atiende el negocio lo entienda y lo use.",
    da: ["Carta o catálogo con tus productos", "Pedido armado y enviado por WhatsApp", "Diseño propio, claro en el celular"],
    caso: "pasteleria-almendra",
  },
  {
    t: "Análisis de datos de tu operación",
    para: "Para quien tiene ventas, inventario o registros acumulados y no sabe qué le dicen.",
    d: "Convierto tus datos en respuestas concretas: qué se vende, qué rota, dónde hay mermas o diferencias, con consultas SQL y reportes que se entienden.",
    da: ["Limpieza y orden de los datos", "Consultas y reportes con las preguntas que importan", "Conclusiones explicadas sin jerga"],
    caso: "analisis-ventas-retail",
  },
];

const pasos = [
  { n: "1", t: "Conversamos", d: "Me cuentas tu caso por WhatsApp o con el formulario." },
  { n: "2", t: "Entiendo y propongo", d: "Te digo con claridad qué haría, qué no y qué necesitaría de tu lado." },
  { n: "3", t: "Construyo por etapas", d: "Ves avances que puedes probar, no solo un resultado final." },
  { n: "4", t: "Verifico y entrego", d: "Pruebo de punta a punta y te explico cómo usarlo." },
];

const faq = [
  { q: "¿Cuánto cuesta?", a: "Depende del alcance. Primero conversamos y entiendo tu caso; después te propongo algo concreto. No publico precios fijos porque cada proyecto es distinto." },
  { q: "¿Qué pasa si mi caso no encaja con estos servicios?", a: "Escríbeme igual. Si puedo ayudarte te lo digo; si no, prefiero decírtelo de frente." },
  { q: "¿Cómo sé qué tan avanzado está cada proyecto tuyo?", a: "Cada caso de estudio dice el estado real: en producción, en evolución o prototipo funcional." },
  { q: "¿Trabajas remoto?", a: "Sí, y también puedo reunirme en Lima." },
];

export default function ServiciosPage() {
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tus servicios en el portafolio y quiero conversar.")}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${profile.fullName} · Servicios`,
    areaServed: "PE",
    address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
    makesOffer: servicios.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.t, description: s.d } })),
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
          <p className="font-hud text-xl uppercase text-[#ffd23f]">Servicios</p>
          <h1 className="mt-2 max-w-4xl font-pixel text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] text-[#c8f031] [text-shadow:4px_4px_0_#3a24b0]">
            Cómo puedo ayudar a tu negocio
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-fg">
            Vengo de operar tiendas, dar soporte y coordinar logística, y hoy diseño sistemas. Eso me permite entender el problema real antes de proponer una solución. Cada servicio tiene un caso real que lo respalda.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="pulse inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
              <MessageCircle className="size-4" aria-hidden /> Contarme tu caso
            </a>
            <Link href="/proyectos" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
              Ver los casos <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </header>

      <section className="py-16 sm:py-24">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2">
            {servicios.map((s) => {
              const c = getCaseStudy(s.caso);
              return (
                <li key={s.t} className="flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-8">
                  <h2 className="font-pixel text-2xl leading-tight text-fg sm:text-3xl">{s.t}</h2>
                  <p className="mt-2 font-hud text-lg uppercase leading-tight text-accent-2-ink">{s.para}</p>
                  <p className="mt-4 text-base leading-relaxed text-muted">{s.d}</p>
                  <ul className="mt-4 space-y-2">
                    {s.da.map((x) => (
                      <li key={x} className="flex gap-3 text-base leading-snug text-fg">
                        <span className="mt-[0.5em] size-2 shrink-0 bg-[#c8f031]" aria-hidden />
                        {x}
                      </li>
                    ))}
                  </ul>
                  {c && (
                    <Link href={`/proyectos/${c.slug}`} className="mt-auto inline-flex items-center gap-2 pt-6 font-hud text-xl uppercase text-accent-ink hover:underline">
                      Caso que lo respalda: {c.name} <ArrowRight className="size-5" aria-hidden />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Cómo trabajamos juntos</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((p) => (
              <li key={p.n} className="rounded-2xl border-2 border-line p-6">
                <span className="font-pixel text-4xl text-accent-ink tabular-nums">{p.n}</span>
                <p className="mt-2 text-xl font-bold text-fg">{p.t}</p>
                <p className="mt-1 text-base leading-relaxed text-muted">{p.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-24">
        <Container className="max-w-4xl">
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Preguntas frecuentes</h2>
          <div className="mt-8 space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-bg p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-fg marker:hidden">
                  {f.q}
                  <span className="font-hud text-2xl text-accent-ink transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-base text-muted">
            ¿Listo para conversar? <Link href="/contacto" className="font-semibold text-fg underline underline-offset-4">Ir a contacto</Link>. Si prefieres conocerme primero, mira <Link href="/sobre-mi" className="font-semibold text-fg underline underline-offset-4">sobre mí</Link> o prueba los <Link href="/recursos" className="font-semibold text-fg underline underline-offset-4">recursos gratis</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
