import { profile } from "@/data/portfolio";
import { Banda } from "./Banda";
import { Container } from "./ui";

const fotos = [
  { src: "/fotos/gustavo-retrato.webp", alt: "Gustavo Anampa Ventura con gorra, lentes oscuros y polo azul", pie: "Jugador 1, listo para la siguiente partida" },
  { src: "/fotos/gustavo-vuelo.webp", alt: "Gustavo con audífonos de piloto dentro de una avioneta", pie: "Volar me enseña a ver el panorama completo" },
  { src: "/fotos/gustavo-viaje.webp", alt: "Gustavo de viaje en un hospedaje de la costa peruana", pie: "Viajar y conocer lugares nuevos" },
];

export function Personal() {
  return (
    <section id="detras" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <div className="mb-12 max-w-3xl">
          <p className="font-hud text-xl uppercase text-[#ffd23f]">Detrás del jugador</p>
          <h2 className="mt-1 font-pixel text-4xl leading-none text-fg sm:text-6xl">{profile.fullName}</h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">
            Detrás de cada sistema hay una persona. Me gusta viajar, volar y conocer lugares nuevos; de ahí salen las mejores ideas para resolver problemas de verdad.
          </p>
        </div>
        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
          {fotos.map((f) => (
            <li key={f.src} className="pixel-box w-[78%] shrink-0 snap-center p-3 sm:w-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt={f.alt} width={800} height={800} loading="lazy" className="aspect-square w-full object-cover" />
              <p className="mt-3 font-hud text-xl uppercase leading-tight text-muted">{f.pie}</p>
            </li>
          ))}
        </ul>
        <Banda />
      </Container>
    </section>
  );
}
