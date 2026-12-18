import type { Metadata } from "next";
import Link from "next/link";
import { Container, ButtonLink } from "@/components/ui";
import { contact, publicCases } from "@/data/portfolio";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

const atajos = [
  { h: "/proyectos", t: "Proyectos" },
  { h: "/servicios", t: "Servicios" },
  { h: "/recursos", t: "Recursos gratis" },
  { h: "/sobre-mi", t: "Sobre mí" },
  { h: "/contacto", t: "Contacto" },
];

export default function NotFound() {
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, encontré un enlace roto en tu portafolio.")}`;
  return (
    <Container className="py-32">
      <p className="font-hud text-2xl uppercase text-accent-ink">Error 404</p>
      <h1 className="mt-2 font-pixel text-5xl text-fg sm:text-7xl">Game over: esta página no existe.</h1>
      <p className="mt-5 max-w-[56ch] text-lg text-muted">La ruta que buscas no está en el portafolio, pero puedes continuar desde aquí.</p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {atajos.map((a) => (
          <li key={a.h}>
            <Link href={a.h} className="inline-block rounded-full border-2 border-line px-4 py-2 font-semibold text-fg hover:border-accent hover:bg-surface">
              {a.t}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10 font-hud text-xl uppercase text-subtle">Casos de estudio</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {publicCases.map((c) => (
          <li key={c.slug}>
            <Link href={`/proyectos/${c.slug}`} className="inline-block border-2 border-line px-3 py-1 font-hud text-lg uppercase text-fg hover:border-accent">
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ButtonLink href="/">Volver al inicio</ButtonLink>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-muted underline underline-offset-4 hover:text-fg">
          ¿Un enlace roto? Avísame por WhatsApp
        </a>
      </div>
    </Container>
  );
}
