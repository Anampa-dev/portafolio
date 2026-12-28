# Portafolio — Gustavo

**Del piso de tienda al software.** Portafolio de un analista de negocio y sistemas contado como un juego:
al hacer scroll caminas por una calle pixel de Lima y cada local es un nivel de la historia
(Mass → dos carreras → Pastelería Almendra → el taller de proyectos propios → Citaya → ¿Continuar?).
Los conocimientos se van sumando a una mochila mientras avanzas.

**En vivo:** https://gustavoanampa-portafolio.vercel.app · **Blog:** https://blog-chi-lovat-34.vercel.app

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Lucide React · pixel art escrito como código en SVG (sin imágenes).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción
```

## Estructura

```
src/
├── app/
│   ├── layout.tsx                 # Fuentes (Familjen Grotesk, Pixelify Sans, VT323), tema y metadatos
│   ├── globals.css                # Paleta, mundo pixel (día/noche) y animaciones
│   ├── page.tsx                   # Mundo → Casos → Inventario → Trayectoria → Contacto
│   ├── icon.svg                   # Favicon (cabeza pixel del avatar)
│   ├── opengraph-image.tsx        # Imagen al compartir el enlace
│   └── proyectos/[slug]/page.tsx  # Caso de estudio (5 secciones)
├── components/
│   ├── World.tsx                  # Mundo con scroll horizontal, diálogo RPG y mochila
│   ├── pixel/Pixels.tsx           # Primitivas de pixel art y avatar
│   ├── pixel/zones.tsx            # Cada local de la calle + cielo, skyline y vereda
│   ├── LevelSelect.tsx            # "Selecciona un caso"
│   ├── Inventory.tsx              # Habilidades como góndolas
│   ├── Timeline.tsx               # Experiencia y formación
│   ├── Contact.tsx · ContactForm.tsx
│   └── Navbar · ThemeToggle · FloatingContact · Footer · ui
└── data/
    └── portfolio.ts               # TODO el contenido editable
```

## Editar contenido

Todo vive en `src/data/portfolio.ts`:

- `story`: los niveles del mundo (texto, botín y `skills` que se suman a la mochila).
- `caseStudies`: los casos con contexto, flujo AS-IS/TO-BE, reglas, arquitectura, decisiones y entregables.
- `contact`: email, GitHub, LinkedIn y CV (`public/cv-gustavo.pdf`). Los campos vacíos se ocultan.
- `timeline`: experiencia y formación.

## Despliegue

Pensado para Vercel: importa el repositorio y despliega. La URL pública se detecta sola para la imagen
de vista previa; en otro hosting define `NEXT_PUBLIC_SITE_URL`.
