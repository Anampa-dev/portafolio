import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Lightbulb, Mail, PenLine, SlidersHorizontal, Layers } from "lucide-react";
import { Container } from "@/components/ui";
import { blogUrl } from "@/data/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/newsletter" },
  title: "Newsletter",
  description:
    "Newsletter de IA en simple: una idea, un prompt para copiar y una herramienta explicada sin tecnicismos. Gratis, sin spam y con baja en un clic.",
};

const edicion = [
  { icon: Lightbulb, t: "Una idea", d: "Algo que puedes aplicar esa misma semana en tu trabajo, tus estudios o tu negocio." },
  { icon: PenLine, t: "Un prompt para copiar", d: "Una instrucción probada, con los espacios que debes completar, lista para pegar en tu IA." },
  { icon: SlidersHorizontal, t: "Una herramienta explicada simple", d: "Para qué sirve, para qué no y cuándo conviene usarla. Sin términos técnicos." },
  { icon: Layers, t: "Un caso o recurso", d: "Un proyecto real, un artículo del blog o una plantilla gratis para llevarte." },
];

const paraQuien = [
  "Quieres usar la IA en tu trabajo o tu negocio y no sabes por dónde empezar.",
  "Estudias o trabajas y buscas ahorrar tiempo sin copiar y pegar a ciegas.",
  "Tienes un emprendimiento y quieres ordenar tu web, tus afiches y tus redes.",
];

const faq = [
  { q: "¿Cada cuánto escribes?", a: "La idea es un correo por semana. Prefiero enviar poco y que valga la pena." },
  { q: "¿Cuesta algo?", a: "No. La newsletter es gratis." },
  { q: "¿Qué hacen con mi correo?", a: "Solo se usa para enviarte la newsletter. Se gestiona con Buttondown y puedes darte de baja cuando quieras." },
  { q: "¿Necesito saber de tecnología?", a: "No. Está escrita para personas que recién empiezan con la IA." },
];

export default function NewsletterPage() {
  const suscribir = `${blogUrl}/newsletter`;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <header className="border-b border-line pt-28 sm:pt-36">
        <Container className="pb-14 sm:pb-20">
          <p className="inline-flex items-center gap-2 font-hud text-xl uppercase text-[#ffd23f]">
            <Mail className="size-5" aria-hidden /> Gratis · sin spam
          </p>
          <h1 className="mt-2 max-w-4xl font-pixel text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] text-[#c8f031] [text-shadow:4px_4px_0_#3a24b0]">
            Newsletter de IA, en simple
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-fg">
            Un correo a la semana para usar la inteligencia artificial en tu trabajo o tu negocio, sin perderte en lo técnico. La escribo yo, igual que todo lo que ves en este portafolio.
          </p>
          <a
            href={suscribir}
            target="_blank"
            rel="noopener noreferrer"
            className="pulse mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8f031] px-7 py-3.5 text-lg font-semibold text-[#0d0b24]"
          >
            Suscribirme gratis <ArrowUpRight className="size-5" aria-hidden />
          </a>
          <p className="mt-3 text-sm text-subtle">Te lleva al formulario en mi blog. Solo pide tu correo.</p>
        </Container>
      </header>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Qué hay en cada edición</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {edicion.map((e) => (
              <li key={e.t} className="rounded-2xl border border-line bg-surface p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-on-accent">
                  <e.icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 text-xl font-bold text-fg">{e.t}</p>
                <p className="mt-1 text-base leading-relaxed text-muted">{e.d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-4xl">Es para ti si…</h2>
            <ul className="mt-6 space-y-3">
              {paraQuien.map((t) => (
                <li key={t} className="flex gap-3 text-base leading-relaxed text-muted">
                  <Check className="mt-1 size-5 shrink-0 text-accent-ink" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-4xl">Mientras llega la primera</h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Puedes empezar hoy con lo que ya está publicado: las guías del blog, las siete herramientas gratis o los casos de estudio de este portafolio.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-hud text-xl uppercase text-accent-ink">
              <li><a href={`${blogUrl}/blog`} target="_blank" rel="noopener noreferrer" className="hover:underline">Blog ↗</a></li>
              <li><Link href="/recursos" className="hover:underline">Recursos</Link></li>
              <li><Link href="/proyectos" className="hover:underline">Proyectos</Link></li>
            </ul>
          </div>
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
          <a href={suscribir} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 font-hud text-2xl uppercase text-accent-ink hover:underline">
            Suscribirme gratis <ArrowUpRight className="size-6" aria-hidden />
          </a>
        </Container>
      </section>
    </>
  );
}
