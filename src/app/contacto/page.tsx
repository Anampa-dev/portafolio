import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Code2, Download, Handshake, MapPin, MessageCircle, Newspaper, Youtube } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Container } from "@/components/ui";
import { contact, profile, youtubeUrl } from "@/data/portfolio";

export const metadata: Metadata = {
  alternates: { canonical: "/contacto" },
  title: "Contacto",
  description:
    "Escríbeme por WhatsApp o con el formulario: roles de análisis funcional y sistemas, operaciones, desarrollo de producto, proyectos a medida o colaboraciones. Lima, Perú · remoto o presencial.",
};

const temas = [
  { icon: Briefcase, msg: "Hola Gustavo, vi tu portafolio y quiero conversar sobre un rol en mi equipo.", t: "Un rol en tu equipo", d: "Análisis funcional y de sistemas, operaciones, soporte administrativo o desarrollo de producto." },
  { icon: Code2, msg: "Hola Gustavo, vi tu portafolio y tengo un proyecto a medida para conversar.", t: "Un proyecto a medida", d: "Una herramienta, un sistema o un flujo que tu negocio necesita y todavía no existe." },
  { icon: Handshake, msg: "Hola Gustavo, vi tu portafolio y quiero colaborar o hacerte una pregunta.", t: "Colaborar o preguntar", d: "Dudas sobre alguno de mis casos, una idea para trabajar juntos o simplemente saludar." },
];

const pasos = [
  { n: "1", t: "Me escribes", d: "Por WhatsApp o con el formulario. Cuéntame el contexto, el problema o el rol." },
  { n: "2", t: "Leo y te respondo", d: "Yo mismo, sin plantillas. Si me falta información, te pregunto." },
  { n: "3", t: "Conversamos", d: "Vemos si encajo, qué haría falta y cuáles serían los siguientes pasos." },
];

const faq = [
  { q: "¿Qué tipo de roles busco?", a: profile.availability },
  { q: "¿Trabajas de forma remota?", a: "Sí. Trabajo remoto y también puedo reunirme en Lima, Perú." },
  { q: "¿Por qué el formulario abre WhatsApp?", a: "Porque es la vía más directa para que conversemos. Tu mensaje se arma solo y tú decides si lo envías." },
  { q: "¿Dónde veo mi trayectoria?", a: "En el CV descargable, en la sección de experiencia del inicio y en los casos de estudio, donde explico qué hice yo en cada proyecto." },
];

export default function ContactoPage() {
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu portafolio y quiero conversar.")}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contacto · ${profile.fullName}`,
    about: { "@type": "Person", name: profile.fullName, jobTitle: profile.role, address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" } },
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

      <section id="contacto" className="bg-accent pb-20 pt-28 text-on-accent sm:pb-28 sm:pt-36">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p className="font-hud text-2xl uppercase">Nivel final · Jugador 2</p>
            <h1 className="mt-2 font-pixel text-5xl leading-[0.95] sm:text-7xl">¿Continuamos la partida?</h1>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed sm:text-xl">
              Cuéntame qué se traba en tu operación, qué rol buscas cubrir o qué producto quieres construir. Te respondo personalmente.
            </p>

            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="pulse group mt-10 inline-flex items-center gap-3 rounded-full bg-on-accent px-7 py-4 text-lg font-semibold text-accent [--pulse-color:var(--on-accent)] hover:bg-black"
            >
              <MessageCircle className="size-5" aria-hidden />
              Escríbeme por WhatsApp
            </a>
            <p className="mt-3 text-sm font-medium opacity-80">La vía más rápida. También puedes usar el formulario.</p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-base font-semibold underline decoration-on-accent/30 decoration-2 underline-offset-4 hover:decoration-on-accent">
                  <LinkedinIcon className="size-5" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-base font-semibold underline decoration-on-accent/30 decoration-2 underline-offset-4 hover:decoration-on-accent">
                  <GithubIcon className="size-5" /> GitHub
                </a>
              </li>
              <li>
                <a href={contact.cvUrl} download className="text-base font-semibold underline decoration-on-accent/30 decoration-2 underline-offset-4 hover:decoration-on-accent">
                  Descargar CV
                </a>
              </li>
            </ul>
            <p className="mt-8 inline-flex items-center gap-2 text-sm font-medium opacity-80">
              <MapPin className="size-4" aria-hidden /> {profile.location} · Remoto o presencial
            </p>
          </div>

          <ContactForm />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">¿Sobre qué puedes escribirme?</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {temas.map((t) => (
              <li key={t.t} className="rounded-2xl border border-line bg-surface p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-on-accent">
                  <t.icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 text-xl font-bold text-fg">{t.t}</p>
                <p className="mt-1 text-base leading-relaxed text-muted">{t.d}</p>
                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(t.msg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-hud text-lg uppercase text-accent-ink underline underline-offset-4"
                >
                  Escribir sobre esto <ArrowRight className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Otras formas de encontrarme</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "LinkedIn", d: "Mi perfil profesional.", h: contact.linkedin, ext: true, icon: <LinkedinIcon className="size-5" /> },
              { t: "GitHub", d: "El código de mis proyectos.", h: contact.github, ext: true, icon: <GithubIcon className="size-5" /> },
              { t: "YouTube", d: "Mi canal de videos.", h: youtubeUrl, ext: true, icon: <Youtube className="size-5" aria-hidden /> },
              { t: "Blog", d: "Guías de IA y tecnología, en simple.", h: contact.blog, ext: true, icon: <Newspaper className="size-5" aria-hidden /> },
              { t: "Newsletter", d: "Un correo por semana.", h: "/newsletter", ext: false, icon: <Newspaper className="size-5" aria-hidden /> },
              { t: "CV en PDF", d: "Mi trayectoria en una hoja.", h: contact.cvUrl, ext: false, icon: <Download className="size-5" aria-hidden />, dl: true },
            ].map((c) => (
              <li key={c.t}>
                <a
                  href={c.h}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(c.dl ? { download: true } : {})}
                  className="flex h-full items-start gap-4 rounded-2xl border-2 border-line bg-surface p-5 transition-colors hover:border-accent"
                >
                  <span className="mt-0.5 text-accent-ink">{c.icon}</span>
                  <span>
                    <span className="block text-lg font-bold text-fg">{c.t}{c.ext ? " ↗" : ""}</span>
                    <span className="block text-sm text-muted">{c.d}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-24">
        <Container>
          <h2 className="font-pixel text-3xl leading-tight text-fg sm:text-5xl">Qué pasa después de escribirme</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {pasos.map((p) => (
              <li key={p.n} className="rounded-2xl border-2 border-line p-6">
                <span className="font-sans font-extrabold text-4xl text-accent-ink tabular-nums">{p.n}</span>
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
            Antes de escribir, quizá quieras ver los <Link href="/proyectos" className="font-semibold text-fg underline underline-offset-4">proyectos</Link> o leer el{" "}
            <a href={contact.blog} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline underline-offset-4">blog</a>.
          </p>
        </Container>
      </section>
    </>
  );
}
