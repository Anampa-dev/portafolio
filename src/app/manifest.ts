import type { MetadataRoute } from "next";
import { profile } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.fullName} · Portafolio`,
    short_name: profile.name,
    description: profile.role,
    start_url: "/",
    display: "browser",
    lang: "es-PE",
    background_color: "#0d0b24",
    theme_color: "#0d0b24",
  };
}
