import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.fullName} — Analista de negocio y sistemas · Del piso de tienda al software`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const P = 14; // tamaño de un pixel del avatar

const avatar = [
  "...hh.hhh...",
  "..hhhhhhhhh.",
  ".hhHhhhHhhh.",
  ".hgggssgggh.",
  ".hgkggggkgh.",
  "..gggssggg..",
  "..sssccsss..",
  "...dssssd...",
  "....dddd....",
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
const pal: Record<string, string> = {
  g: "#ffd23f",
  h: "#3a2418",
  H: "#5c3a26",
  s: "#e8b893",
  d: "#d49c78",
  k: "#0e0b2a",
  c: "#b0675a",
  v: "#5a3ae6",
  l: "#c8f031",
  w: "#f4f1ff",
  e: "#2d2a5a",
};

/** Carga Pixelify Sans solo con los caracteres usados; si falla, se usa la fuente por defecto. */
async function pixelFont(text: string) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@700&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a * 1664525 + 1013904223) % 4294967296;
    return a / 4294967296;
  };
}

export default async function OpenGraphImage() {
  const title = profile.name.toUpperCase();
  const tag = "JUGADOR 1 · LIMA, PERÚ";
  const surname = profile.surname.toUpperCase();
  const font = await pixelFont(title + surname + tag + "Del piso de tienda al software");

  const rnd = seeded(7);
  const buildings: { x: number; w: number; h: number }[] = [];
  for (let x = 0; x < 1200; ) {
    const w = 60 + Math.floor(rnd() * 90);
    buildings.push({ x, w, h: 90 + Math.floor(rnd() * 170) });
    x += w + 6;
  }
  const stars = Array.from({ length: 40 }, () => ({ x: Math.floor(rnd() * 1200), y: Math.floor(rnd() * 300) }));

  const pixels: { x: number; y: number; w: number; c: string }[] = [];
  avatar.forEach((row, j) => {
    let i = 0;
    while (i < row.length) {
      const ch = row[i];
      if (ch === ".") {
        i++;
        continue;
      }
      let k = i;
      while (k < row.length && row[k] === ch) k++;
      pixels.push({ x: i, y: j, w: k - i, c: pal[ch] });
      i = k;
    }
  });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0d0b24" }}>
        {stars.map((s, i) => (
          <div key={i} style={{ position: "absolute", left: s.x, top: s.y, width: 6, height: 6, background: "#f4f1ff" }} />
        ))}
        {buildings.map((b) => (
          <div
            key={b.x}
            style={{ position: "absolute", left: b.x, bottom: 110, width: b.w, height: b.h, background: "#221c58" }}
          />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 80, height: 30, background: "#2a2366" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80, background: "#120f30" }} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} style={{ position: "absolute", left: 30 + i * 160, bottom: 38, width: 80, height: 8, background: "#ffd23f" }} />
        ))}

        {/* Avatar */}
        <div style={{ position: "absolute", right: 150, bottom: 110, width: 12 * P, height: 19 * P, display: "flex" }}>
          {pixels.map((p, i) => (
            <div
              key={i}
              style={{ position: "absolute", left: p.x * P, top: p.y * P, width: p.w * P, height: P, background: p.c }}
            />
          ))}
        </div>

        {/* Texto */}
        <div style={{ position: "absolute", left: 72, top: 70, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#ffd23f", fontFamily: font ? "Pixelify" : undefined }}>{tag}</div>
          <div
            style={{
              fontSize: 190,
              lineHeight: 1,
              marginTop: 10,
              color: "#c8f031",
              textShadow: "10px 10px 0 #3a24b0",
              fontFamily: font ? "Pixelify" : undefined,
              fontWeight: 700,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 70, lineHeight: 1, marginTop: 6, color: "#f4f1ff", textShadow: "5px 5px 0 #3a24b0", fontFamily: font ? "Pixelify" : undefined, fontWeight: 700 }}>{surname}</div>
          <div
            style={{
              marginTop: 24,
              fontSize: 40,
              color: "#f4f1ff",
              background: "#5a3ae6",
              padding: "8px 18px",
              fontFamily: font ? "Pixelify" : undefined,
            }}
          >
            Del piso de tienda al software
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Pixelify", data: font, weight: 700, style: "normal" }] : undefined,
    },
  );
}
