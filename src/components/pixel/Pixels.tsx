/**
 * Primitivas de pixel art en SVG.
 * Cada carácter de una fila es un pixel; "." es transparente.
 * Los tramos del mismo color se unen en un solo <rect> para aligerar el DOM.
 */

export type Palette = Record<string, string>;

export function Pixels({
  rows,
  palette,
  x = 0,
  y = 0,
  className,
}: {
  rows: string[];
  palette: Palette;
  x?: number;
  y?: number;
  className?: string;
}) {
  const rects: React.ReactNode[] = [];
  rows.forEach((row, j) => {
    let i = 0;
    while (i < row.length) {
      const ch = row[i];
      if (ch === "." || !palette[ch]) {
        i++;
        continue;
      }
      let k = i;
      while (k < row.length && row[k] === ch) k++;
      rects.push(<rect key={`${j}-${i}`} x={x + i} y={y + j} width={k - i} height={1} fill={palette[ch]} />);
      i = k;
    }
  });
  return <g className={className}>{rects}</g>;
}

/** Rectángulo en coordenadas de pixel. */
export function R({
  x,
  y,
  w,
  h,
  f,
  className,
  style,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  f: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return <rect x={x} y={y} width={w} height={h} fill={f} className={className} style={style} />;
}

/** Generador pseudoaleatorio determinista: misma escena en servidor y cliente. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Paleta del mundo ── */
export const C = {
  ink: "#0e0b2a",
  night: "#1b1650",
  violet: "#5a3ae6",
  violetLight: "#7b61ff",
  violetDark: "#3a24b0",
  lime: "#c8f031",
  yellow: "#ffd23f",
  warm: "#ffe9a8",
  orange: "#ff8a3d",
  red: "#ff4f6d",
  pink: "#ff8fb1",
  cyan: "#4cc9f0",
  white: "#f4f1ff",
  gray: "#8a86b3",
  steel: "#2d2a5a",
  shelf: "#3a2f8f",
  wood: "#7b4a2a",
  woodLight: "#c98b5b",
  skin: "#c98b5b",
  hair: "#2b1a12",
  sky: "var(--px-sky)",
  sky2: "var(--px-sky-2)",
  bldg: "var(--px-bldg)",
  street: "var(--px-street)",
  wall: "var(--px-wall)",
  floor: "var(--px-floor)",
};

/* ── Avatar de Gustavo (12 × 19) ── */
const avatarRows = [
  "....hhhh....",
  "...hhhhhh...",
  "..hhhhhhhh..",
  "..hssssssh..",
  "..skssssks..",
  "..ssssssss..",
  "..sssccsss..",
  "...ssssss...",
  "....ssss....",
  "..vvvllvvv..",
  ".vvvvllvvvv.",
  "svvvvllvvvvs",
  "svvvvllvvvvs",
  "svvvvwwvvvvs",
  ".vvvvvvvvvv.",
  ".eeeeeeeeee.",
  ".eeee..eeee.",
  ".eeee..eeee.",
  ".kkkk..kkkk.",
];

const avatarPalette: Palette = {
  h: C.hair,
  s: C.skin,
  k: C.ink,
  c: "#8a4b33",
  v: C.violet,
  l: C.lime,
  w: C.white,
  e: C.steel,
};

const legsA = [".eeee..eeee.", ".eeee..eeee.", ".kkkk..kkkk."];
const legsB = ["..eeeeeeee..", "..eee..eee..", ".kkk....kkk."];

export function Avatar({ x, y, bob = true }: { x: number; y: number; bob?: boolean }) {
  return (
    <g className={bob ? "px-bob" : undefined}>
      <Pixels rows={avatarRows.slice(0, 16)} palette={avatarPalette} x={x} y={y} />
      <Pixels rows={legsA} palette={avatarPalette} x={x} y={y + 16} className="leg-a" />
      <Pixels rows={legsB} palette={avatarPalette} x={x} y={y + 16} className="leg-b" />
    </g>
  );
}

/** Solo la cabeza, para el logo. */
export function AvatarHead({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 9" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <Pixels rows={avatarRows.slice(0, 9)} palette={avatarPalette} />
    </svg>
  );
}
