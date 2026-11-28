"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Botón flotante "Hablemos": aparece al dejar atrás el hero
 * y se oculta cuando la sección de contacto ya está a la vista.
 */
export function FloatingContact() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("mundo") ?? document.getElementById("inicio");
    const contact = document.getElementById("contacto");
    let pastHero = !hero;
    let atContact = false;
    const update = () => setVisible(pastHero && !atContact);

    const observers: IntersectionObserver[] = [];
    if (hero) {
      const o = new IntersectionObserver(([e]) => {
        pastHero = !e.isIntersecting;
        update();
      });
      o.observe(hero);
      observers.push(o);
    }
    if (contact) {
      const o = new IntersectionObserver(
        ([e]) => {
          atContact = e.isIntersecting;
          update();
        },
        { threshold: 0.15 },
      );
      o.observe(contact);
      observers.push(o);
    }
    update();
    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  return (
    <Link
      href="/#contacto"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`pulse fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-500 ease-out-expo ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageCircle className="size-4" />
      Hablemos
    </Link>
  );
}
