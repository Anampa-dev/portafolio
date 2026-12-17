import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Pixelify_Sans, VT323 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { profile } from "@/data/portfolio";

const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen", display: "swap" });
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify", display: "swap" });
const vt323 = VT323({ subsets: ["latin"], weight: "400", variable: "--font-vt323", display: "swap" });

/* URL pública: en Vercel se toma sola; en otro hosting define NEXT_PUBLIC_SITE_URL. */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const shareDescription =
  "Analista de negocio y sistemas en Lima. Recorre mi historia como un juego: de las operaciones y el soporte técnico al software, con casos de estudio reales.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.fullName} — ${profile.role}`,
    template: `%s · ${profile.fullName}`,
  },
  description: profile.subheadline,
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: `${profile.fullName} · Portafolio`,
    title: `${profile.fullName} — De la operación al software`,
    description: shareDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} — De la operación al software`,
    description: shareDescription,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0b24" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4ff" },
  ],
};

/** Aplica el tema guardado antes del primer pintado (oscuro por defecto). */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=document.documentElement;if(t==='light'){d.classList.remove('dark')}else{d.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`dark ${familjen.variable} ${pixelify.variable} ${vt323.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
