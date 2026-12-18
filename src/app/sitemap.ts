import type { MetadataRoute } from "next";
import { publicCases } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const fijas: [string, number][] = [
    ["", 1], ["/proyectos", 0.9], ["/servicios", 0.9], ["/contacto", 0.8], ["/sobre-mi", 0.8],
    ["/recursos", 0.7], ["/videos", 0.6], ["/newsletter", 0.6],
  ];
  return [
    ...fijas.map(([p, priority]) => ({ url: `${siteUrl}${p}`, priority })),
    ...publicCases.map((c) => ({ url: `${siteUrl}/proyectos/${c.slug}`, priority: 0.8 })),
  ];
}
