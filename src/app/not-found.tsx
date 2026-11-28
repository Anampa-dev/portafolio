import { Container, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32">
      <p className="font-hud text-2xl uppercase text-accent-ink">Error 404</p>
      <h1 className="mt-2 font-pixel text-5xl text-fg sm:text-7xl">Game over: esta página no existe.</h1>
      <p className="mt-5 text-lg text-muted">El caso o la ruta que buscas no está en el portafolio.</p>
      <div className="mt-10">
        <ButtonLink href="/#casos">Ver casos de estudio</ButtonLink>
      </div>
    </Container>
  );
}
