"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contact, navItems, profile } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { AvatarHead } from "./pixel/Pixels";

/** Enlaces que solo aparecen en el menú del celular (en pantalla ancha están en el pie de página). */
const extraMovil = [
  { label: "Recursos gratis", href: "/recursos" },
  { label: "Videos", href: "/videos" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "CV (PDF)", href: contact.cvUrl, download: true },
];

export function Navbar() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [rutaAbierta, setRutaAbierta] = useState(path);
  // El menú se cierra solo al cambiar de página.
  const open = abierto && rutaAbierta === path;
  const setOpen = (v: boolean | ((x: boolean) => boolean)) => {
    setRutaAbierta(path);
    setAbierto((x) => (typeof v === "function" ? v(x && rutaAbierta === path) : v));
  };
  const boton = useRef<HTMLButtonElement>(null);
  const active = (href: string) => !href.startsWith("http") && !href.includes("#") && (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", k);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Principal">
        <Link href="/#inicio" className="flex items-center gap-2 font-pixel text-base leading-none text-fg sm:text-xl" onClick={() => setOpen(false)}>
          <AvatarHead className="h-6 w-8 shrink-0" />
          {profile.fullName}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active(item.href) ? "page" : undefined}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className={`rounded-full px-3 py-1.5 font-hud text-xl uppercase leading-none transition-colors hover:bg-surface-2 hover:text-fg ${active(item.href) ? "bg-surface-2 text-fg" : "text-muted"}`}
              >
                {item.label}
                {item.href.startsWith("http") ? " ↗" : ""}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contacto"
            className="hidden items-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-[filter] hover:brightness-105 sm:inline-flex"
          >
            Hablemos
          </Link>
          <ThemeToggle />
          <button
            ref={boton}
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-movil" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg px-4 py-3 lg:hidden">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active(item.href) ? "page" : undefined}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className={`block rounded-lg px-2 py-3 text-lg font-semibold hover:bg-surface-2 ${active(item.href) ? "bg-surface-2 text-accent-ink" : "text-fg"}`}
                >
                  {item.label}
                  {item.href.startsWith("http") ? " ↗" : ""}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-line px-2 pt-3 font-hud text-lg uppercase text-subtle">Más</p>
          <ul className="pb-3">
            {extraMovil.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active(item.href) ? "page" : undefined}
                  {...(item.download ? { download: true } : {})}
                  className={`block rounded-lg px-2 py-2.5 text-base font-medium hover:bg-surface-2 ${active(item.href) ? "bg-surface-2 text-accent-ink" : "text-muted"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contacto" onClick={() => setOpen(false)} className="mb-3 block rounded-full bg-accent px-4 py-3 text-center font-semibold text-on-accent">
            Hablemos
          </Link>
        </div>
      )}
    </header>
  );
}
