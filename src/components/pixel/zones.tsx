import type { ZoneId } from "@/data/portfolio";
import { C, Pixels, R, seeded } from "./Pixels";

/*
 * Cada zona mide 160 × 90 unidades. La vereda empieza en y = 72.
 * Todo se dibuja con rectángulos: no hay imágenes.
 */
export const ZONE_W = 160;
export const ZONE_H = 90;
export const GROUND = 72;

function Txt({
  x,
  y,
  size,
  fill,
  children,
  anchor = "middle",
  className,
  font = "pixel",
}: {
  x: number;
  y: number;
  size: number;
  fill: string;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  className?: string;
  font?: "pixel" | "hud";
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      className={className}
      style={{ fontFamily: font === "pixel" ? "var(--font-pixelify)" : "var(--font-vt323)" }}
    >
      {children}
    </text>
  );
}

export function Streetlight({ x }: { x: number }) {
  return (
    <g>
      <R x={x} y={38} w={1} h={34} f={C.steel} />
      <R x={x} y={38} w={6} h={1} f={C.steel} />
      <R x={x + 4} y={39} w={4} h={2} f={C.yellow} className="px-flicker" />
      <polygon points={`${x + 3},41 ${x + 9},41 ${x + 13},72 ${x - 1},72`} fill={C.yellow} opacity={0.08} />
    </g>
  );
}

/* ── Productos en una góndola ── */
function Shelf({ x, y, w, seed }: { x: number; y: number; w: number; seed: number }) {
  const rnd = seeded(seed);
  const colors = [C.lime, C.yellow, C.red, C.cyan, C.orange, C.white, C.pink];
  const items: React.ReactNode[] = [];
  for (let px = x + 1; px < x + w - 2; px += 3) {
    const h = 2 + Math.floor(rnd() * 3);
    items.push(<R key={px} x={px} y={y - h} w={2} h={h} f={colors[Math.floor(rnd() * colors.length)]} />);
  }
  return (
    <g>
      {items}
      <R x={x} y={y} w={w} h={1} f={C.shelf} />
    </g>
  );
}


/* ── Vehículos que pasan por la calle (se animan con CSS) ── */
function Wheel({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <R x={x} y={y} w={4} h={4} f={C.ink} />
      <R x={x + 1} y={y + 1} w={2} h={2} f={C.gray} className="px-spin" />
    </g>
  );
}

function Bus({ className }: { className?: string }) {
  return (
    <g className={className}>
      <g transform="translate(0,7)">
      <R x={0} y={68} w={30} h={12} f={C.orange} />
      <R x={0} y={76} w={30} h={1} f={C.ink} />
      {[2, 8, 14, 20].map((x) => (
        <R key={x} x={x} y={70} w={5} h={4} f={C.warm} />
      ))}
      <R x={25} y={70} w={4} h={7} f={C.cyan} style={{ opacity: 0.7 }} />
      <R x={2} y={66} w={8} h={2} f={C.ink} />
      <Txt x={6} y={67.4} size={2.2} fill={C.yellow} font="hud">
        LIMA
      </Txt>
      <R x={29} y={78} w={2} h={2} f={C.yellow} className="px-flicker" />
      <Wheel x={4} y={78} />
      <Wheel x={22} y={78} />
      </g>
    </g>
  );
}

function Truck({ className }: { className?: string }) {
  return (
    <g className={className}>
      <g transform="translate(0,7)">
      <R x={0} y={66} w={22} h={13} f={C.white} />
      <R x={0} y={70} w={22} h={2} f={C.violet} />
      <Txt x={11} y={69.2} size={2.6} fill={C.violet}>
        ENVÍOS
      </Txt>
      <R x={22} y={70} w={9} h={9} f={C.lime} />
      <R x={25} y={71} w={5} h={4} f={C.cyan} style={{ opacity: 0.8 }} />
      <R x={30} y={77} w={2} h={2} f={C.yellow} className="px-flicker" />
      <Wheel x={3} y={77} />
      <Wheel x={24} y={77} />
      </g>
    </g>
  );
}

function Moto({ className }: { className?: string }) {
  return (
    <g className={className}>
      <g transform="translate(0,7)">
      <R x={0} y={69} w={7} h={6} f={C.red} />
      <R x={1} y={70} w={5} h={1} f={C.white} />
      <R x={8} y={72} w={7} h={3} f={C.ink} />
      <R x={14} y={69} w={1} h={4} f={C.steel} />
      <R x={13} y={68} w={3} h={1} f={C.steel} />
      <R x={3} y={66} w={3} h={3} f={skinDot} />
      <R x={15} y={73} w={2} h={1} f={C.yellow} className="px-flicker" />
      <Wheel x={1} y={75} />
      <Wheel x={11} y={75} />
      </g>
    </g>
  );
}
const skinDot = "#e8b893";

function Tree({ x, y = 72 }: { x: number; y?: number }) {
  return (
    <g>
      <R x={x + 3} y={y - 8} w={2} h={8} f={C.wood} />
      <g className="px-tree">
        <R x={x} y={y - 18} w={8} h={7} f="#1f9d55" />
        <R x={x + 1} y={y - 21} w={6} h={4} f="#2dbd6e" />
        <R x={x + 2} y={y - 12} w={5} h={4} f="#1f9d55" />
      </g>
    </g>
  );
}

function Confetti({ x0, w, n, seed }: { x0: number; w: number; n: number; seed: number }) {
  const rnd = seeded(seed);
  const cols = [C.lime, C.yellow, C.pink, C.cyan, C.orange, C.violetLight];
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <R
          key={i}
          x={x0 + Math.floor(rnd() * w)}
          y={4 + Math.floor(rnd() * 10)}
          w={1.5}
          h={1.5}
          f={cols[i % cols.length]}
          className="px-fall"
          style={{ animationDelay: `${-rnd() * 3.6}s`, animationDuration: `${2.8 + rnd() * 2}s` }}
        />
      ))}
    </g>
  );
}

function Zone0() {
  return (
    <g>
      {/* Paradero */}
      <R x={112} y={50} w={1} h={22} f={C.gray} />
      <R x={108} y={44} w={9} h={7} f={C.lime} />
      <Txt x={112.5} y={49.5} size={4} fill={C.ink}>
        P
      </Txt>
      <R x={120} y={56} w={26} h={1} f={C.gray} />
      <R x={120} y={56} w={1} h={16} f={C.gray} />
      <R x={145} y={56} w={1} h={16} f={C.gray} />
      <R x={121} y={57} w={24} h={9} f={C.cyan} style={{ opacity: 0.18 }} />
      <R x={124} y={66} w={18} h={2} f={C.wood} />
      <R x={125} y={68} w={1} h={4} f={C.wood} />
      <R x={140} y={68} w={1} h={4} f={C.wood} />
      <Txt x={133} y={63} size={3.2} fill={C.white} font="hud">
        LIMA
      </Txt>
      {/* Poste con flechas: el camino empieza aquí */}
      <R x={72} y={44} w={2} h={28} f={C.steel} />
      <R x={56} y={46} w={26} h={7} f={C.lime} />
      <Txt x={69} y={51.4} size={3.6} fill={C.ink} font="hud">
        NIVEL 01 ▶
      </Txt>
      <R x={64} y={55} w={22} h={6} f={C.violet} />
      <Txt x={75} y={59.6} size={3.2} fill={C.white} font="hud">
        DESLIZA ▼
      </Txt>
      <Streetlight x={92} />
      {/* Moneda y flores */}
      <g className="px-bounce">
        <R x={48} y={38} w={4} h={4} f={C.yellow} className="px-pulse" />
        <R x={49} y={39} w={1} h={2} f={C.warm} />
      </g>
      {[40, 44, 100].map((x, i) => (
        <g key={x}>
          <R x={x} y={68} w={1} h={4} f={C.lime} />
          <R x={x - 1} y={66} w={3} h={2} f={[C.pink, C.yellow, C.cyan][i]} />
        </g>
      ))}
      {/* Un árbol, un basurero y el bus que pasa */}
      <Tree x={16} />
      <R x={30} y={65} w={5} h={7} f={C.steel} />
      <R x={29} y={64} w={7} h={2} f={C.gray} />
      <Bus className="px-drive-slow" />
    </g>
  );
}

function ZoneTienda() {
  return (
    <g>
      <R x={36} y={28} w={96} h={44} f="#2b2470" />
      {/* Letrero */}
      <R x={36} y={28} w={96} h={10} f={C.lime} />
      <Txt x={84} y={36} size={8} fill={C.ink}>
        TIENDA
      </Txt>
      <R x={36} y={38} w={96} h={1} f={C.ink} />
      {/* Vitrinas con góndolas */}
      <R x={40} y={42} w={30} h={26} f={C.warm} />
      <Shelf x={41} y={50} w={28} seed={11} />
      <Shelf x={41} y={57} w={28} seed={12} />
      <Shelf x={41} y={64} w={28} seed={13} />
      <R x={98} y={42} w={30} h={26} f={C.warm} />
      <Shelf x={99} y={50} w={28} seed={21} />
      <Shelf x={99} y={57} w={28} seed={22} />
      <Shelf x={99} y={64} w={28} seed={23} />
      {/* Puerta automática */}
      <R x={74} y={44} w={20} h={28} f={C.ink} />
      <R x={75} y={45} w={8} h={27} f={C.cyan} style={{ opacity: 0.35 }} className="px-door-l" />
      <R x={85} y={45} w={8} h={27} f={C.cyan} style={{ opacity: 0.35 }} className="px-door-r" />
      <Txt x={84} y={42.5} size={3} fill={C.red} font="hud" className="px-blink-slow">
        ABIERTO
      </Txt>
      {/* Cajas de mercadería */}
      <R x={136} y={62} w={10} h={10} f={C.woodLight} />
      <R x={136} y={66} w={10} h={1} f="#e6c18f" />
      <R x={138} y={54} w={8} h={8} f="#b07a4f" />
      <R x={138} y={57} w={8} h={1} f="#e6c18f" />
      <R x={148} y={66} w={7} h={6} f={C.woodLight} />
      {/* Cartel de oferta */}
      <g className="px-pulse">
        <R x={52} y={14} w={22} h={10} f={C.red} />
        <R x={55} y={24} w={1} h={4} f={C.steel} />
        <R x={70} y={24} w={1} h={4} f={C.steel} />
        <Txt x={63} y={21.6} size={5.4} fill={C.white}>
          -30%
        </Txt>
      </g>
      {/* Carrito de compras */}
      <R x={22} y={60} w={10} h={1} f={C.gray} />
      <R x={23} y={61} w={9} h={5} f={C.steel} />
      <R x={24} y={56} w={3} h={4} f={C.red} />
      <R x={28} y={57} w={3} h={3} f={C.yellow} />
      <R x={30} y={55} w={1} h={6} f={C.gray} />
      <R x={24} y={67} w={2} h={2} f={C.ink} />
      <R x={29} y={67} w={2} h={2} f={C.ink} />
      {/* Oficina de soporte técnico: escritorio, monitor con tickets, taza y el globo de siempre */}
      <R x={3} y={44} w={22} h={7} f={C.violet} />
      <Txt x={14} y={49.4} size={3.2} fill={C.white} font="hud">
        SOPORTE TI
      </Txt>
      <R x={3} y={51} w={1} h={3} f={C.steel} />
      <R x={24} y={51} w={1} h={3} f={C.steel} />
      {/* Monitor con la lista de tickets */}
      <R x={5} y={54} w={15} h={11} f={C.ink} />
      <R x={6} y={55} w={13} h={8} f="#0b3d4f" />
      <R x={7} y={56} w={11} h={1} f={C.cyan} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <R x={7} y={58 + i * 2} w={1} h={1} f={C.lime} />
          <R x={9} y={58 + i * 2} w={7 - i} h={1} f={i === 2 ? C.yellow : C.lime} className={i === 2 ? "px-blink" : undefined} />
        </g>
      ))}
      <R x={11} y={65} w={3} h={2} f={C.gray} />
      {/* Escritorio, teclado, torre y taza con vapor */}
      <R x={2} y={67} w={22} h={2} f={C.woodLight} />
      <R x={3} y={69} w={2} h={3} f="#b07a4f" />
      <R x={21} y={69} w={2} h={3} f="#b07a4f" />
      <R x={7} y={66} w={8} h={1} f={C.white} />
      <R x={17} y={61} w={5} h={6} f={C.steel} />
      <R x={18} y={62} w={3} h={1} f={C.ink} />
      <R x={19} y={64} w={1} h={1} f={C.lime} className="px-blink-slow" />
      <R x={1} y={64} w={3} h={3} f={C.white} />
      <R x={4} y={65} w={1} h={1} f={C.white} />
      <R x={2} y={61} w={1} h={2} f={C.white} style={{ opacity: 0.5 }} className="px-blink-slow" />
      {/* Globo: lo primero que pregunta todo soporte */}
      <g className="px-toast">
        <R x={2} y={32} w={30} h={9} f={C.white} />
        <R x={6} y={41} w={3} h={2} f={C.white} />
        <Txt x={17} y={38} size={3} fill={C.ink} font="hud">
          ¿LO REINICIASTE?
        </Txt>
      </g>
      {/* Camión de reparto que pasa */}
      <Truck className="px-drive" />
    </g>
  );
}

function ZoneInstituto() {
  const rnd = seeded(7);
  const windows: React.ReactNode[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      const lit = rnd() > 0.3;
      windows.push(<R key={`${r}${c}`} x={44 + c * 14} y={26 + r * 10} w={8} h={6} f={lit ? C.warm : C.night} />);
    }
  }
  return (
    <g>
      <R x={36} y={16} w={96} h={56} f="#3d3478" />
      <R x={32} y={14} w={104} h={3} f={C.gray} />
      <polygon points="84,2 32,14 136,14" fill="#4a4090" />
      <Txt x={84} y={12.5} size={5} fill={C.white}>
        INSTITUTO
      </Txt>
      {windows}
      {/* Columnas y puerta */}
      <R x={74} y={56} w={20} h={16} f={C.ink} />
      <R x={76} y={58} w={16} h={14} f={C.warm} style={{ opacity: 0.85 }} />
      {[40, 58, 104, 122].map((x) => (
        <R key={x} x={x} y={56} w={4} h={16} f={C.gray} />
      ))}
      {/* Banderolas de egresado */}
      <R x={50} y={58} w={2} h={14} f={C.gray} />
      <R x={52} y={58} w={6} h={9} f={C.lime} className="px-wave" />
      <R x={116} y={58} w={2} h={14} f={C.gray} />
      <R x={110} y={58} w={6} h={9} f={C.violet} className="px-wave" />
      {/* Cinta "EGRESADO" */}
      <R x={60} y={47} w={48} h={6} f={C.yellow} />
      <Txt x={84} y={51.8} size={4.2} fill={C.ink}>
        EGRESADO x2
      </Txt>
      {/* Reloj de la torre */}
      <R x={39} y={18} w={9} h={7} f={C.white} />
      <R x={43} y={19} w={1} h={1} f={C.ink} />
      <R x={43} y={23} w={1} h={1} f={C.ink} />
      <R x={43} y={21} w={1} h={1} f={C.ink} />
      <g className="px-hand">
        <R x={43} y={19} w={1} h={2.5} f={C.red} />
      </g>
      {/* Confeti de graduación */}
      <Confetti x0={40} w={90} n={18} seed={31} />
      {/* Carnets de las dos instituciones */}
      <Carnet x={50} y={23} head="#3a2418" name="ISAM" band={C.violet} />
      <Carnet x={100} y={23} head="#3a2418" name="ZEGEL" band="#0f766e" />
      {/* Diploma enrollado con lazo */}
      <R x={45} y={68} w={12} h={3} f={C.white} />
      <R x={50} y={67} w={2} h={5} f={C.red} />
      <R x={44} y={68} w={1} h={3} f="#e4e0f5" />
      <R x={57} y={68} w={1} h={3} f="#e4e0f5" />
      {/* Birrete flotando */}
      <g className="px-float">
        <R x={118} y={0} w={10} h={2} f={C.ink} />
        <R x={120} y={2} w={6} h={3} f={C.ink} />
        <R x={127} y={1} w={1} h={4} f={C.yellow} />
      </g>
      {/* Estrella de "doble carrera" sobre el frontón */}
      <R x={82} y={1} w={4} h={4} f={C.yellow} className="px-pulse" />
    </g>
  );
}

/** Carnet de estudiante colgado de un cordón. */
function Carnet({ x, y, head, name, band }: { x: number; y: number; head: string; name: string; band: string }) {
  return (
    <g className="px-sway">
      <R x={x + 8} y={y - 8} w={2} h={8} f={band} />
      <R x={x + 7} y={y - 1} w={4} h={2} f={C.gray} />
      <R x={x} y={y + 1} w={18} h={24} f={C.white} />
      <R x={x} y={y + 1} w={18} h={6} f={band} />
      <Txt x={x + 9} y={y + 5.6} size={3.8} fill={C.white} font="hud">
        {name}
      </Txt>
      <R x={x + 5} y={y + 9} w={8} h={8} f="#c9bfa0" />
      <R x={x + 6} y={y + 10} w={6} h={3} f={head} />
      <R x={x + 7} y={y + 12} w={4} h={4} f={C.skin} />
      <R x={x + 3} y={y + 19} w={12} h={1} f="#c9bfa0" />
      <R x={x + 3} y={y + 21} w={8} h={1} f="#c9bfa0" />
      <R x={x + 14} y={y + 20} w={2} h={3} f={C.lime} className="px-blink-slow" />
    </g>
  );
}

function Cake({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <R x={x} y={y + 6} w={12} h={1} f={C.white} />
      <R x={x + 1} y={y + 2} w={10} h={4} f={C.pink} />
      <R x={x + 1} y={y} w={10} h={2} f={C.white} />
      <R x={x + 2} y={y + 2} w={1} h={1} f={C.white} />
      <R x={x + 6} y={y + 2} w={1} h={2} f={C.white} />
      <R x={x + 5} y={y - 3} w={2} h={3} f={C.cyan} />
      <R x={x + 5} y={y - 5} w={2} h={2} f={C.yellow} className="px-flicker" />
    </g>
  );
}

function ZonePasteleria() {
  return (
    <g>
      <R x={44} y={34} w={80} h={38} f="#5b2a55" />
      {/* Toldo */}
      {Array.from({ length: 20 }).map((_, i) => (
        <R key={i} x={42 + i * 4.2} y={34} w={4.2} h={7} f={i % 2 ? C.white : C.red} />
      ))}
      <R x={42} y={41} w={84} h={1} f={C.ink} />
      <R x={56} y={22} w={56} h={10} f={C.ink} />
      <Txt x={84} y={29.6} size={6} fill={C.pink}>
        PASTELERÍA
      </Txt>
      {/* Banderines */}
      <R x={42} y={30} w={84} h={1} f={C.gray} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <R key={i} x={46 + i * 10} y={31} w={3} h={3} f={[C.yellow, C.pink, C.cyan, C.lime][i % 4]} className="px-wave" />
      ))}
      {/* Humo del horno */}
      <R x={118} y={30} w={5} h={4} f={C.steel} />
      {[0, 1, 2].map((i) => (
        <R key={i} x={119 + i} y={28} w={2} h={2} f={C.white} className="px-steam" style={{ animationDelay: `${i * 0.8}s` }} />
      ))}
      {/* Torta gigante en el techo */}
      <g className="px-float">
        <Cake x={114} y={15} />
      </g>
      {/* Vitrina */}
      <R x={48} y={45} w={44} h={23} f={C.warm} />
      <R x={48} y={58} w={44} h={1} f={C.woodLight} />
      <Cake x={51} y={50} />
      <Cake x={65} y={50} />
      <Cake x={79} y={50} />
      <R x={52} y={61} w={8} h={3} f={C.orange} />
      <R x={64} y={61} w={8} h={3} f={C.pink} />
      <R x={76} y={61} w={8} h={3} f={C.yellow} />
      {/* Puerta y pedido con ubicación */}
      <R x={98} y={46} w={16} h={26} f={C.ink} />
      <R x={100} y={48} w={12} h={10} f={C.warm} style={{ opacity: 0.8 }} />
      <g className="px-bounce">
        <R x={104} y={50} w={4} h={4} f={C.red} />
        <R x={105} y={54} w={2} h={2} f={C.red} />
        <R x={105} y={51} w={2} h={2} f={C.white} />
      </g>
      {/* Letrero de la puerta y luces del toldo */}
      <R x={101} y={59} w={10} h={4} f={C.lime} />
      <Txt x={106} y={62} size={2.6} fill={C.ink} font="hud">
        ABIERTO
      </Txt>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <R key={i} x={46 + i * 8.2} y={42.5} w={2} h={2} f={[C.yellow, C.pink, C.cyan, C.lime, C.orange][i % 5]} className={i % 2 ? "px-blink" : "px-blink-slow"} />
      ))}
      {/* Pizarra del día */}
      <R x={5} y={44} w={32} h={22} f="#8a5a36" />
      <R x={6} y={45} w={30} h={20} f="#1f2d2a" />
      <Txt x={21} y={51} size={4} fill={C.pink}>
        HOY
      </Txt>
      <R x={9} y={53} w={24} h={1} f={C.white} style={{ opacity: 0.5 }} />
      <Txt x={21} y={58} size={3.4} fill={C.white} font="hud">
        TORTAS · CUPCAKES
      </Txt>
      <Txt x={21} y={63} size={3.4} fill={C.yellow} font="hud">
        PIDE POR WHATSAPP
      </Txt>
      <R x={9} y={66} w={2} h={6} f="#8a5a36" />
      <R x={31} y={66} w={2} h={6} f="#8a5a36" />
      {/* Aviso: entra un pedido por WhatsApp */}
      <g className="px-toast">
        <R x={4} y={30} w={34} h={9} f={C.ink} />
        <R x={5} y={31} w={32} h={7} f="#128c4a" />
        <R x={7} y={33} w={3} h={3} f={C.white} />
        <Txt x={24} y={36.4} size={3.2} fill={C.white} font="hud">
          + NUEVO PEDIDO
        </Txt>
      </g>
      {/* Maceta con flores */}
      <R x={116} y={65} w={6} h={7} f="#b07a4f" />
      <R x={118} y={60} w={1} h={5} f={C.lime} />
      <R x={117} y={58} w={3} h={2} f={C.pink} />
      <R x={120} y={61} w={2} h={2} f={C.yellow} />
      {/* Reparto en moto */}
      <Moto className="px-drive-rev" />
    </g>
  );
}

const catRows = ["o...o..", "ooooo..", "okoko..", "ooooo.o", ".oooo.o", ".oooooo"];

function Garage({ x, wall, seed, open = false }: { x: number; wall: string; seed: number; open?: boolean }) {
  const slats: React.ReactNode[] = [];
  const shutterH = open ? 12 : 28;
  for (let y = 44; y < 43 + shutterH; y += 2) slats.push(<R key={y} x={x + 4} y={y} w={40} h={1} f="#454872" />);
  return (
    <g>
      <R x={x} y={30} w={48} h={42} f={wall} />
      <R x={x - 2} y={28} w={52} h={3} f={C.steel} />
      {/* Letrero */}
      <R x={x + 4} y={33} w={40} h={7} f={C.ink} />
      <Txt x={x + 24} y={38.6} size={3.8} fill={C.yellow} font="hud" className="px-blink-slow">
        PRÓXIMAMENTE
      </Txt>
      {/* Interior: banco de trabajo con monitor y planos (solo en la persiana entreabierta) */}
      {open && (
        <g>
          <R x={x + 4} y={43} w={40} h={28} f="#1a1530" />
          <R x={x + 6} y={58} w={14} h={9} f={C.ink} />
          <R x={x + 7} y={59} w={12} h={6} f="#0b3d4f" />
          <R x={x + 8} y={60} w={6} h={1} f={C.lime} />
          <R x={x + 8} y={62} w={9} h={1} f={C.cyan} />
          <R x={x + 8} y={64} w={3} h={1} f={C.lime} className="px-blink" />
          <R x={x + 4} y={67} w={40} h={2} f={C.woodLight} />
          <R x={x + 26} y={57} w={12} h={9} f="#2f6fb3" />
          <R x={x + 28} y={59} w={8} h={1} f={C.white} />
          <R x={x + 28} y={61} w={5} h={1} f={C.white} />
          <R x={x + 28} y={63} w={7} h={1} f={C.white} />
          <R x={x + 4} y={55} w={40} h={16} f={C.yellow} style={{ opacity: 0.08 }} />
        </g>
      )}
      {/* Persiana metálica */}
      <R x={x + 4} y={43} w={40} h={shutterH} f="#5b5f8a" />
      {slats}
      <R x={x + 21} y={43 + shutterH - 4} w={6} h={2} f={C.gray} />
      {/* Barra de progreso: el producto se está construyendo */}
      {!open && (
        <g>
          <R x={x + 9} y={57} w={30} h={6} f={C.ink} />
          <R x={x + 10} y={58} w={28} h={4} f="#2d2a6a" />
          {[0, 1, 2, 3, 4].map((i) => (
            <R key={i} x={x + 11 + i * 5} y={59} w={4} h={2} f={C.lime} className={i === 4 ? "px-blink" : undefined} />
          ))}
        </g>
      )}
      {/* Luz de alguien trabajando adentro */}
      <R x={x + 5} y={71} w={38} h={1} f={C.yellow} className="px-flicker" style={{ animationDelay: `${seed * 0.7}s` }} />
    </g>
  );
}

function ZoneTaller() {
  return (
    <g>
      <Garage x={30} wall="#2d2a6a" seed={1} />
      <Garage x={86} wall="#3a2f6a" seed={2} open />
      {/* Cartel del taller */}
      <R x={52} y={12} w={64} h={11} f={C.orange} />
      <R x={56} y={23} w={1} h={5} f={C.steel} />
      <R x={111} y={23} w={1} h={5} f={C.steel} />
      <Txt x={84} y={20.4} size={6.4} fill={C.ink}>
        EN EL TALLER
      </Txt>
      {/* Engranajes del letrero */}
      <g className="px-spin">
        <R x={44} y={14} w={7} h={7} f={C.steel} />
        <R x={46} y={12} w={3} h={11} f={C.steel} />
        <R x={42} y={16} w={11} h={3} f={C.steel} />
        <R x={46} y={16} w={3} h={3} f={C.orange} />
      </g>
      <g className="px-spin-rev">
        <R x={118} y={15} w={5} h={5} f={C.steel} />
        <R x={119} y={13} w={3} h={9} f={C.steel} />
        <R x={116} y={16} w={9} h={3} f={C.steel} />
        <R x={119} y={16} w={3} h={3} f={C.orange} />
      </g>
      {/* Chispas de soldadura bajo la persiana */}
      {[0, 1, 2].map((i) => (
        <R key={i} x={108 + i * 3} y={68} w={1} h={1} f={C.yellow} className="px-spark" style={{ ["--sx" as string]: `${3 + i * 2}px`, ["--sy" as string]: `${-3 - i}px`, animationDelay: `${i * 0.35}s` }} />
      ))}
      {/* Foco colgante */}
      <g className="px-sway">
        <R x={80} y={0} w={1} h={6} f={C.gray} />
        <R x={78} y={6} w={5} h={3} f={C.yellow} className="px-flicker" />
        <polygon points="78,9 83,9 86,28 75,28" fill={C.yellow} opacity={0.07} />
      </g>
      {/* El michi vigila el taller */}
      <g className="px-tail">
        <Pixels rows={catRows} palette={{ o: C.orange, k: C.ink }} x={40} y={22} />
      </g>
      {/* Planos clavados y un martillo en la pared */}
      <R x={4} y={36} w={14} h={10} f="#2f6fb3" />
      <R x={6} y={38} w={10} h={1} f={C.white} />
      <R x={6} y={40} w={6} h={1} f={C.white} />
      <R x={6} y={42} w={8} h={1} f={C.white} />
      <R x={10} y={35} w={2} h={2} f={C.red} />
      <R x={138} y={46} w={9} h={3} f={C.steel} />
      <R x={142} y={49} w={2} h={9} f={C.woodLight} />
      <R x={138} y={44} w={3} h={5} f={C.gray} />
      {/* Cono y caja de herramientas */}
      <R x={141} y={70} w={9} h={2} f={C.orange} />
      <R x={143} y={64} w={5} h={6} f={C.orange} />
      <R x={143} y={66} w={5} h={1} f={C.white} />
      <R x={144} y={61} w={3} h={3} f={C.orange} />
      <R x={14} y={66} w={12} h={6} f={C.red} />
      <R x={18} y={64} w={4} h={2} f={C.steel} />
      <R x={14} y={68} w={12} h={1} f={C.ink} />
    </g>
  );
}

const robotRows = ["...y...", "..ggg..", ".ggggg.", ".gtgtg.", ".ggggg.", "..vvv..", ".vvvvv.", ".v.v.v.", ".g...g."];

function ZoneCitaya() {
  const cells: React.ReactNode[] = [];
  const state = ["ok", "busy", "", "ok", "busy", "", "ok", "", "busy", "ok", "new", "", "ok", "busy", "ok"];
  state.forEach((s, i) => {
    const c = i % 5;
    const r = Math.floor(i / 5);
    const x = 50 + c * 13;
    const y = 30 + r * 9;
    const fill = s === "ok" ? C.lime : s === "busy" ? C.violet : s === "new" ? C.yellow : "#e4e0f5";
    cells.push(
      <g key={i} className={s === "new" ? "px-blink-slow" : undefined}>
        <R x={x} y={y} w={11} h={7} f={fill} />
        {s === "ok" && (
          <>
            <R x={x + 3} y={y + 3} w={1} h={1} f={C.ink} />
            <R x={x + 4} y={y + 4} w={1} h={1} f={C.ink} />
            <R x={x + 5} y={y + 3} w={1} h={1} f={C.ink} />
            <R x={x + 6} y={y + 2} w={1} h={1} f={C.ink} />
          </>
        )}
      </g>,
    );
  });
  return (
    <g>
      {/* Oficina de vidrio */}
      <R x={34} y={8} w={100} h={64} f="#16324a" />
      {Array.from({ length: 6 }).map((_, i) => (
        <R key={i} x={34 + i * 20} y={8} w={1} h={64} f="#24506f" />
      ))}
      <R x={40} y={10} w={88} h={9} f={C.ink} />
      <Txt x={84} y={17.2} size={7} fill="#2dd4bf">
        CITAYA
      </Txt>
      {/* Pantalla con la agenda */}
      <R x={46} y={22} w={76} h={36} f={C.white} />
      <R x={46} y={22} w={76} h={6} f="#0f766e" />
      <Txt x={84} y={26.8} size={3.6} fill={C.white} font="hud">
        AGENDA · HOY
      </Txt>
      {cells}
      <R x={76} y={62} w={16} h={10} f={C.ink} />
      <Txt x={84} y={70} size={3} fill={C.gray} font="hud">
        CHESIA
      </Txt>
      {/* Mostrador y puestos de trabajo */}
      <R x={38} y={66} w={36} h={2} f={C.woodLight} />
      <R x={94} y={66} w={36} h={2} f={C.woodLight} />
      {[40, 124].map((x) => (
        <R key={x} x={x} y={68} w={2} h={4} f="#b07a4f" />
      ))}
      <R x={70} y={68} w={2} h={4} f="#b07a4f" />
      <R x={96} y={68} w={2} h={4} f="#b07a4f" />
      {/* Laptops con vida */}
      <R x={44} y={61} w={9} h={5} f={C.ink} />
      <R x={45} y={62} w={7} h={3} f="#0b3d4f" />
      <R x={46} y={63} w={4} h={1} f={C.lime} className="px-blink-slow" />
      <R x={108} y={61} w={9} h={5} f={C.ink} />
      <R x={109} y={62} w={7} h={3} f="#0f766e" />
      <R x={110} y={63} w={3} h={1} f={C.yellow} className="px-blink" />
      {/* Taza y papeles */}
      <R x={58} y={63} w={3} h={3} f={C.white} />
      <R x={61} y={64} w={1} h={1} f={C.white} />
      <R x={98} y={64} w={6} h={2} f={C.white} />
      <R x={99} y={63} w={5} h={1} f="#e4e0f5" />
      {/* Reflejos del vidrio */}
      <polygon points="38,8 48,8 34,40 34,30" fill={C.white} opacity={0.07} />
      <polygon points="104,8 118,8 98,72 90,72" fill={C.white} opacity={0.05} />
      {/* Reloj y luz de techo */}
      <R x={126} y={12} w={5} h={5} f={C.white} />
      <R x={128} y={13} w={1} h={2} f={C.ink} />
      <R x={128} y={15} w={2} h={1} f={C.ink} />
      <R x={60} y={19} w={48} h={1} f={C.yellow} style={{ opacity: 0.5 }} />
      {/* Indicador en vivo */}
      <R x={41} y={12} w={14} h={5} f="#0f766e" />
      <R x={42} y={14} w={2} h={2} f={C.lime} className="px-blink" />
      <Txt x={50} y={16} size={3} fill={C.white} font="hud">
        EN VIVO
      </Txt>
      {/* Plantas junto a la oficina */}
      <R x={26} y={64} w={6} h={8} f="#b07a4f" />
      <R x={27} y={60} w={1} h={4} f={C.lime} />
      <R x={29} y={57} w={1} h={7} f={C.lime} />
      <R x={31} y={60} w={1} h={4} f={C.lime} />
      <R x={25} y={59} w={3} h={2} f={C.lime} />
      <R x={30} y={56} w={3} h={2} f={C.lime} />
      {/* Aviso: llega una reserva nueva */}
      <g className="px-toast">
        <R x={92} y={32} w={38} h={9} f={C.ink} />
        <R x={93} y={33} w={36} h={7} f="#0f766e" />
        <Txt x={111} y={38.4} size={3.2} fill={C.white} font="hud">
          + NUEVA CITA
        </Txt>
      </g>
      {/* Agentes de IA */}
      <g className="px-bob">
        <Pixels rows={robotRows} palette={{ y: C.yellow, g: C.gray, t: C.cyan, v: C.violet }} x={138} y={63} />
      </g>
      <g className="px-bob" style={{ animationDelay: "0.3s" }}>
        <Pixels rows={robotRows} palette={{ y: C.lime, g: C.white, t: C.violet, v: C.cyan }} x={148} y={63} />
      </g>
    </g>
  );
}

const heartRows = ["..k.k..", ".kkkkk.", ".kkkkk.", "..kkk..", "...k..."];
const crossRows = ["w...w", ".w.w.", "..w..", ".w.w.", "w...w"];

/** SwipeLab: un teléfono gigante con la tarjeta de un perfil y los botones ✗ y ❤; un robot vigila. */
function ZoneMovil() {
  return (
    <g>
      {/* Cartel */}
      <R x={10} y={22} w={44} h={11} f={C.lime} />
      <R x={14} y={33} w={1} h={5} f={C.steel} />
      <R x={49} y={33} w={1} h={5} f={C.steel} />
      <Txt x={32} y={30.4} size={6.4} fill={C.ink}>
        SWIPELAB
      </Txt>
      {/* Teléfono */}
      <R x={62} y={8} w={36} h={64} f={C.steel} />
      <R x={64} y={11} w={32} h={58} f="#2b2470" />
      <R x={74} y={9} w={12} h={1} f={C.ink} />
      {/* Tarjeta de un perfil (silueta genérica) */}
      <R x={66} y={14} w={28} h={30} f={C.warm} />
      <R x={77} y={19} w={6} h={6} f={C.skin} />
      <R x={73} y={26} w={14} h={9} f={C.violet} />
      <R x={68} y={37} w={18} h={1} f="#c9bfa0" />
      <R x={68} y={40} w={12} h={1} f="#c9bfa0" />
      {/* Tarjeta que se desliza al aceptar */}
      <g className="px-swipe">
        <R x={66} y={14} w={28} h={30} f={C.warm} />
        <R x={77} y={19} w={6} h={6} f={C.skin} />
        <R x={73} y={26} w={14} h={9} f={C.cyan} />
        <R x={68} y={37} w={18} h={1} f="#c9bfa0" />
        <R x={68} y={40} w={12} h={1} f="#c9bfa0" />
        <R x={80} y={15} w={13} h={5} f={C.lime} />
        <Txt x={86.5} y={19} size={3.2} fill={C.ink} font="hud">
          ENCAJA
        </Txt>
      </g>
      {/* Botones ✗ y ❤ */}
      <R x={67} y={50} w={11} h={11} f={C.red} />
      <Pixels rows={crossRows} palette={{ w: C.white }} x={70} y={53} />
      <g className="px-pulse">
        <R x={82} y={50} w={11} h={11} f={C.lime} />
        <Pixels rows={heartRows} palette={{ k: C.ink }} x={84} y={53} />
      </g>
      {/* Corazones que flotan */}
      <Pixels rows={heartRows} palette={{ k: C.pink }} x={108} y={20} className="px-blink-slow" />
      <Pixels rows={heartRows} palette={{ k: C.yellow }} x={118} y={32} className="px-blink" />
      {/* Etiquetas de los botones */}
      <Txt x={72.5} y={66.6} size={3} fill={C.white} font="hud">
        NO
      </Txt>
      <Txt x={87.5} y={66.6} size={3} fill={C.lime} font="hud">
        ENCAJA
      </Txt>
      {/* Aviso de coincidencia y globo del agente */}
      <g className="px-toast">
        <R x={102} y={44} w={30} h={9} f={C.ink} />
        <R x={103} y={45} w={28} h={7} f="#be185d" />
        <Txt x={117} y={50.4} size={3.4} fill={C.white} font="hud">
          ¡MATCH!
        </Txt>
      </g>
      <R x={104} y={54} w={34} h={7} f={C.white} />
      <R x={120} y={61} w={3} h={2} f={C.white} />
      <Txt x={121} y={59.2} size={2.8} fill={C.ink} font="hud">
        ¿LE DOY LIKE?
      </Txt>
      {/* Agentes */}
      <g className="px-bob">
        <Pixels rows={robotRows} palette={{ y: C.lime, g: C.white, t: C.violet, v: C.cyan }} x={118} y={63} />
      </g>
      <g className="px-bob" style={{ animationDelay: "0.4s" }}>
        <Pixels rows={robotRows} palette={{ y: C.pink, g: C.gray, t: C.lime, v: C.violet }} x={128} y={63} />
      </g>
      <Streetlight x={142} />
    </g>
  );
}

function ZoneContinuar() {
  return (
    <g>
      <R x={40} y={18} w={84} h={54} f="#1a0f3d" />
      <R x={38} y={16} w={88} h={2} f={C.pink} className="px-flicker" />
      <R x={38} y={16} w={2} h={56} f={C.pink} className="px-flicker" />
      <R x={124} y={16} w={2} h={56} f={C.pink} className="px-flicker" />
      <R x={46} y={22} w={72} h={14} f={C.ink} />
      <Txt x={82} y={32.5} size={8} fill={C.lime} className="px-blink-slow">
        ¿CONTINUAR?
      </Txt>
      {/* Máquina arcade */}
      <R x={56} y={40} w={24} h={32} f={C.violet} />
      <R x={59} y={43} w={18} h={13} f={C.ink} />
      <Txt x={68} y={51.5} size={3.6} fill={C.yellow} font="hud" className="px-blink">
        JUGADOR 2
      </Txt>
      <R x={59} y={43} w={18} h={1} f={C.lime} style={{ opacity: 0.35 }} className="px-scan" />
      <R x={60} y={59} w={3} h={3} f={C.red} />
      <R x={66} y={60} w={2} h={2} f={C.lime} />
      <R x={70} y={60} w={2} h={2} f={C.cyan} />
      <R x={88} y={44} w={26} h={28} f={C.ink} />
      <R x={90} y={46} w={22} h={26} f={C.lime} style={{ opacity: 0.25 }} />
      <Txt x={101} y={58} size={5} fill={C.lime}>
        SÍ
      </Txt>
      <Txt x={101} y={66} size={3.6} fill={C.gray} font="hud">
        PRESIONA
      </Txt>
      {/* Marcador y ranura de crédito */}
      <Txt x={82} y={20.6} size={3} fill={C.cyan} font="hud">
        NIVELES 6/6 · DISPONIBLE
      </Txt>
      <R x={69} y={66} w={5} h={1} f={C.yellow} className="px-blink" />
      <Txt x={68} y={70.6} size={2.6} fill={C.gray} font="hud">
        CRÉDITO
      </Txt>
      {/* Flecha hacia el SÍ */}
      <R x={82} y={55} w={1} h={5} f={C.lime} className="px-blink" />
      <R x={83} y={56} w={1} h={3} f={C.lime} className="px-blink" />
      <R x={84} y={57} w={1} h={1} f={C.lime} className="px-blink" />
      {/* Trofeo */}
      <g className="px-float">
        <R x={132} y={54} w={10} h={7} f={C.yellow} />
        <R x={130} y={55} w={2} h={3} f={C.yellow} />
        <R x={142} y={55} w={2} h={3} f={C.yellow} />
        <R x={136} y={61} w={2} h={4} f={C.yellow} />
        <R x={134} y={65} w={6} h={2} f={C.orange} />
      </g>
      {/* Estrellas */}
      {[[30, 24], [140, 28], [26, 50], [146, 44]].map(([x, y], i) => (
        <R key={i} x={x} y={y} w={2} h={2} f={C.white} className="px-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      {/* Monedas girando */}
      <g className="px-bounce">
        <R x={44} y={50} w={4} h={4} f={C.yellow} className="px-pulse" />
        <R x={45} y={51} w={1} h={2} f={C.warm} />
      </g>
      <g className="px-bounce" style={{ animationDelay: "0.4s" }}>
        <R x={124} y={46} w={4} h={4} f={C.yellow} className="px-pulse" />
        <R x={125} y={47} w={1} h={2} f={C.warm} />
      </g>

    </g>
  );
}

export function ZoneArt({ zone }: { zone: ZoneId }) {
  switch (zone) {
    case "inicio":
      return <Zone0 />;
    case "tienda":
      return <ZoneTienda />;
    case "instituto":
      return <ZoneInstituto />;
    case "pasteleria":
      return <ZonePasteleria />;
    case "taller":
      return <ZoneTaller />;
    case "citaya":
      return <ZoneCitaya />;
    case "movil":
      return <ZoneMovil />;
    case "continuar":
      return <ZoneContinuar />;
  }
}

/* ── Fondo: cielo, estrellas, luna y skyline (lejano) ── */
export function Sky({ width }: { width: number }) {
  const rnd = seeded(99);
  const stars: React.ReactNode[] = [];
  for (let i = 0; i < width / 11; i++) {
    const x = Math.floor(rnd() * width);
    const y = Math.floor(rnd() * 30);
    stars.push(
      <R key={i} x={x} y={y} w={1} h={1} f={C.white} className={i % 4 === 0 ? "px-twinkle" : undefined} style={{ animationDelay: `${(i % 7) * 0.4}s` }} />,
    );
  }
  return (
    <g>
      <R x={0} y={0} w={width} h={ZONE_H} f={C.sky} />
      <R x={0} y={40} w={width} h={50} f={C.sky2} />
      <g style={{ opacity: "var(--px-stars)" as unknown as number }}>{stars}</g>
    </g>
  );
}

export function Skyline({ width, seed = 5 }: { width: number; seed?: number }) {
  const rnd = seeded(seed);
  const items: React.ReactNode[] = [];
  let x = 0;
  while (x < width) {
    const w = 10 + Math.floor(rnd() * 14);
    const h = 16 + Math.floor(rnd() * 26);
    const top = GROUND - h;
    items.push(<R key={`b${x}`} x={x} y={top} w={w} h={h} f={C.bldg} />);
    for (let wy = top + 3; wy < GROUND - 4; wy += 4) {
      for (let wx = x + 2; wx < x + w - 2; wx += 3) {
        if (rnd() > 0.72) items.push(<R key={`w${wx}-${wy}`} x={wx} y={wy} w={1} h={2} f={C.yellow} style={{ opacity: 0.75 }} />);
      }
    }
    x += w + Math.floor(rnd() * 3);
  }
  return <g>{items}</g>;
}

export function Street({ width }: { width: number }) {
  const dashes: React.ReactNode[] = [];
  for (let x = 4; x < width; x += 14) dashes.push(<R key={x} x={x} y={83} w={7} h={1} f={C.yellow} style={{ opacity: 0.8 }} />);
  const tiles: React.ReactNode[] = [];
  for (let x = 0; x < width; x += 8) tiles.push(<R key={x} x={x} y={72} w={1} h={4} f={C.ink} style={{ opacity: 0.25 }} />);
  return (
    <g>
      <R x={0} y={72} w={width} h={4} f={C.floor} />
      {tiles}
      <R x={0} y={76} w={width} h={14} f={C.street} />
      {dashes}
    </g>
  );
}

/** Escena aislada de una zona (para miniaturas y cabeceras de casos). */
export function ZoneScene({ zone, className, align = "xMidYMax" }: { zone: ZoneId; className?: string; align?: string }) {
  return (
    <svg
      viewBox={`0 0 ${ZONE_W} ${ZONE_H}`}
      shapeRendering="crispEdges"
      className={className}
      preserveAspectRatio={`${align} slice`}
      role="img"
      aria-hidden="true"
    >
      <Sky width={ZONE_W} />
      <Skyline width={ZONE_W} seed={zone.length * 13} />
      <Street width={ZONE_W} />
      <ZoneArt zone={zone} />
    </svg>
  );
}

/** Estrellas fijas a la pantalla (en %), iguales en servidor y cliente. */
export const seededStars = (() => {
  const rnd = seeded(42);
  return Array.from({ length: 46 }, () => ({ x: Math.round(rnd() * 980) / 10, y: Math.round(rnd() * 950) / 10 }));
})();
