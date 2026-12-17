import { blogUrl, profile } from "@/data/portfolio";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-2 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.fullName} · {profile.location}
        </p>
        <nav aria-label="Enlaces del pie" className="flex flex-wrap gap-x-4 gap-y-1">
          <a href="/proyectos" className="font-semibold text-fg underline underline-offset-4">Proyectos</a>
          <a href="/videos" className="font-semibold text-fg underline underline-offset-4">Videos</a>
          <a href="/newsletter" className="font-semibold text-fg underline underline-offset-4">Newsletter</a>
          <a href="/recursos" className="font-semibold text-fg underline underline-offset-4">Recursos</a>
          <a href="/servicios" className="font-semibold text-fg underline underline-offset-4">Servicios</a>
          <a href="/sobre-mi" className="font-semibold text-fg underline underline-offset-4">Sobre mí</a>
          <a href="/contacto" className="font-semibold text-fg underline underline-offset-4">Contacto</a>
          <a href="/cv-gustavo.pdf" download className="font-semibold text-fg underline underline-offset-4">CV</a>
        </nav>
        <p>
          Pixel art escrito como código · Next.js, TypeScript y Tailwind CSS ·{" "}
          <a href={blogUrl} target="_blank" rel="noopener" className="font-semibold text-fg underline underline-offset-4">
            Lee mi blog ↗
          </a>
        </p>
      </Container>
    </footer>
  );
}
