import { blogUrl, contact, profile, publicCases, youtubeUrl } from "@/data/portfolio";
import { Container } from "./ui";

const enlace = "font-semibold text-fg underline-offset-4 hover:underline";

const columnas: { titulo: string; items: { l: string; h: string; ext?: boolean; descarga?: boolean }[] }[] = [
  {
    titulo: "Explorar",
    items: [
      { l: "Historia", h: "/#historia" },
      { l: "Proyectos", h: "/proyectos" },
      { l: "Servicios", h: "/servicios" },
      { l: "Sobre mí", h: "/sobre-mi" },
      { l: "CV (PDF)", h: contact.cvUrl, descarga: true },
    ],
  },
  {
    titulo: "Casos de estudio",
    items: publicCases.map((c) => ({ l: c.name, h: `/proyectos/${c.slug}` })),
  },
  {
    titulo: "Contenido",
    items: [
      { l: "Blog", h: blogUrl, ext: true },
      { l: "Videos", h: "/videos" },
      { l: "Newsletter", h: "/newsletter" },
      { l: "Recursos gratis", h: "/recursos" },
    ],
  },
  {
    titulo: "Encuéntrame",
    items: [
      { l: "Contacto", h: "/contacto" },
      { l: "WhatsApp", h: `https://wa.me/${contact.whatsapp}`, ext: true },
      { l: "LinkedIn", h: contact.linkedin, ext: true },
      { l: "GitHub", h: contact.github, ext: true },
      { l: "YouTube", h: youtubeUrl, ext: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line pt-12">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div>
            <p className="font-pixel text-2xl text-fg">{profile.fullName}</p>
            <p className="mt-2 max-w-xs text-sm text-muted">{profile.role}</p>
            <p className="mt-1 text-sm text-subtle">{profile.location} · {profile.availabilityShort}</p>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu portafolio y quiero conversar.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center rounded-lg border-2 border-fg bg-[#c8f031] px-4 py-2 text-sm font-bold text-[#12130d]"
            >
              Escríbeme por WhatsApp ↗
            </a>
          </div>
          {columnas.map((c) => (
            <nav key={c.titulo} aria-label={c.titulo}>
              <p className="text-xs font-bold uppercase tracking-wider text-subtle">{c.titulo}</p>
              <ul className="mt-3 grid gap-2 text-sm">
                {c.items.map((i) => (
                  <li key={i.l}>
                    <a
                      href={i.h}
                      className={enlace}
                      {...(i.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(i.descarga ? { download: true } : {})}
                    >
                      {i.l}{i.ext ? " ↗" : ""}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-dashed border-line pb-24 pt-6 text-sm sm:pb-6 text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.fullName} · Pixel art escrito como código · Next.js, TypeScript y Tailwind CSS</p>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="/sitemap.xml" className={enlace}>Mapa del sitio</a>
            <a href="#top" className={enlace}>↑ Volver arriba</a>
          </span>
        </div>
      </Container>
    </footer>
  );
}
