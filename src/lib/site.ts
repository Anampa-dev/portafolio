/* URL pública: en Vercel es el dominio principal; en otro hosting define NEXT_PUBLIC_SITE_URL. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL ? "https://gustavoanampa-portafolio.vercel.app" : "http://localhost:3000");
