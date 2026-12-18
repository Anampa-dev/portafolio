import { ImageResponse } from "next/og";
import { getCaseStudy, publicCases } from "@/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Caso de estudio · Gustavo Anampa Ventura";


export function generateStaticParams() {
  return publicCases.map((c) => ({ slug: c.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d0b24", color: "#f4f1ff", padding: 64, border: "14px solid #5a3ae6" }}>
        <div style={{ display: "flex", fontSize: 32, color: "#c8f031", letterSpacing: 2 }}>{`> CASO ${c?.index ?? ""} · ${(c?.category ?? "").toUpperCase()}`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800, lineHeight: 1 }}>{c?.name ?? "Caso de estudio"}</div>
          <div style={{ display: "flex", fontSize: 38, color: "#b0abd6", marginTop: 24 }}>{c?.tagline ?? ""}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#b0abd6" }}>Gustavo Anampa Ventura · Portafolio</div>
      </div>
    ),
    { ...size }
  );
}
