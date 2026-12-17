"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { AvatarHead } from "./pixel/Pixels";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="rounded-full px-3 py-1.5 font-hud text-xl uppercase leading-none text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                {item.label}
                {item.href.startsWith("http") ? " ↗" : ""}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contacto"
            className="hidden items-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-[filter] hover:brightness-105 sm:inline-flex"
          >
            Hablemos
          </Link>
          <ThemeToggle />
          <button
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
        <ul id="menu-movil" className="border-t border-line px-4 py-3 lg:hidden">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="block rounded-lg px-2 py-3 text-lg font-semibold text-fg hover:bg-surface-2 hover:text-fg"
              >
                {item.label}
                {item.href.startsWith("http") ? " ↗" : ""}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
