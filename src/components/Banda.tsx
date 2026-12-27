import { banda } from "@/data/portfolio";
import { Pixels } from "./pixel/Pixels";

/* Guitarra eléctrica en pixel art, propia: no usa portadas ni personajes de la banda. */
const guitarra = [
  "..............cc",
  ".............ccc",
  "............ccc.",
  "...........nn...",
  "..........nn....",
  ".........nn.....",
  "....rr..nn......",
  "....rrrnnr......",
  "....rrnnrrrr....",
  "..rrrnnrrrrr....",
  ".rrrnnrwwrr.....",
  "rrrrrrwwrr......",
  "rrrrwwrrrr......",
  "rrrrrrrrr.......",
  ".rrrrrrr........",
  "..rrrr..........",
];

export function Banda() {
  return (
    <div className="pixel-box mt-12 grid items-center gap-6 p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10 sm:p-8">
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden className="mx-auto size-32 sm:size-40">
        <Pixels rows={guitarra} palette={{ r: "#ff3b30", n: "#ffd23f", c: "#f4f1ff", w: "#f4f1ff" }} />
      </svg>
      <div>
        <h3 className="font-pixel text-3xl leading-tight sm:text-4xl">{banda.titulo}</h3>
        <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{banda.texto}</p>
        {banda.url && (
          <a href={banda.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24] hover:bg-[#ffd23f]">
            {banda.boton}
          </a>
        )}
      </div>
    </div>
  );
}
