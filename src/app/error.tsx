"use client";

import Link from "next/link";
import { Container } from "@/components/ui";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="py-32">
      <p className="font-hud text-2xl uppercase text-accent-ink">Algo falló</p>
      <h1 className="mt-2 font-pixel text-5xl text-fg sm:text-6xl">Esta página tuvo un problema.</h1>
      <p className="mt-5 max-w-[56ch] text-lg text-muted">Puedes intentarlo de nuevo o volver al inicio.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="rounded-full bg-[#c8f031] px-6 py-3 font-semibold text-[#0d0b24]">
          Reintentar
        </button>
        <Link href="/" className="rounded-full border border-line px-6 py-3 font-semibold text-fg hover:bg-surface-2">
          Volver al inicio
        </Link>
      </div>
    </Container>
  );
}
