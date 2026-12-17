"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ProjectStatus } from "@/data/portfolio";
import { ZoneScene } from "./pixel/zones";
import { StatusBadge, Tag } from "./ui";

export type ExplorerCase = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  status: ProjectStatus;
  stack: string[];
  zone: Parameters<typeof ZoneScene>[0]["zone"];
};

type Filter = "todos" | Exclude<ProjectStatus, "taller">;

const filters: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "produccion", label: "En producción" },
  { id: "evolucion", label: "En evolución" },
  { id: "prototipo", label: "Prototipo funcional" },
];

/** Lista de casos con filtro por estado y por tecnología. */
export function ProjectsExplorer({ cases }: { cases: ExplorerCase[] }) {
  const [status, setStatus] = useState<Filter>("todos");
  const [tech, setTech] = useState<string | null>(null);

  const counts = useMemo(() => {
    const m: Record<string, number> = { todos: cases.length };
    cases.forEach((c) => (m[c.status] = (m[c.status] ?? 0) + 1));
    return m;
  }, [cases]);

  const techs = useMemo(() => {
    const m = new Map<string, number>();
    cases.forEach((c) => c.stack.forEach((s) => m.set(s, (m.get(s) ?? 0) + 1)));
    return [...m.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([s]) => s);
  }, [cases]);

  const shown = cases.filter((c) => (status === "todos" || c.status === status) && (!tech || c.stack.includes(tech)));

  const chip = (on: boolean) =>
    `inline-flex items-center gap-2 border-2 px-3 py-1.5 font-hud text-lg uppercase leading-none transition-colors ${
      on ? "border-accent bg-accent text-on-accent" : "border-line text-muted hover:border-fg hover:text-fg"
    }`;

  return (
    <div>
      <div className="space-y-4">
        <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={status === f.id} onClick={() => setStatus(f.id)} className={chip(status === f.id)}>
              {f.label}
              <span className="opacity-70">{counts[f.id] ?? 0}</span>
            </button>
          ))}
        </div>
        {techs.length > 0 && (
          <div role="group" aria-label="Filtrar por tecnología" className="flex flex-wrap items-center gap-2">
            <span className="font-hud text-lg uppercase text-subtle">Tecnología:</span>
            {techs.map((t) => (
              <button key={t} type="button" aria-pressed={tech === t} onClick={() => setTech(tech === t ? null : t)} className={chip(tech === t)}>
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="mt-6 font-hud text-xl uppercase text-subtle" role="status">
        {shown.length} {shown.length === 1 ? "caso" : "casos"}
      </p>

      {shown.length === 0 ? (
        <div className="mt-4 rounded-3xl border-2 border-dashed border-line p-8">
          <p className="font-pixel text-2xl text-fg">Ningún caso cumple esos filtros</p>
          <button type="button" onClick={() => { setStatus("todos"); setTech(null); }} className="mt-4 font-hud text-xl uppercase text-accent-ink underline underline-offset-4">
            Quitar filtros
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-6 md:grid-cols-2">
          {shown.map((c) => (
            <li key={c.slug}>
              <Link href={`/proyectos/${c.slug}`} className="group block h-full rounded-3xl border-2 border-line bg-surface p-3 transition-colors duration-300 hover:border-accent">
                <div className="relative overflow-hidden rounded-2xl">
                  <div className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
                    <ZoneScene zone={c.zone} className="block aspect-[16/9] w-full" />
                  </div>
                  <span className="absolute left-3 top-3 bg-[#0d0b24] px-2 py-0.5 font-hud text-lg uppercase leading-tight text-[#ffd23f]">Caso {c.index}</span>
                </div>
                <div className="px-3 pb-3 pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={c.status} />
                    <span className="text-sm text-subtle">{c.category}</span>
                  </div>
                  <h3 className="mt-2 font-pixel text-3xl leading-none text-fg sm:text-4xl">{c.name}</h3>
                  <p className="mt-2 text-base font-semibold text-fg">{c.tagline}</p>
                  <p className="mt-3 text-base leading-relaxed text-muted">{c.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {c.stack.slice(0, 5).map((s) => (<Tag key={s}>{s}</Tag>))}
                    {c.stack.length > 5 && <Tag>+{c.stack.length - 5}</Tag>}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-hud text-xl uppercase text-accent-ink">
                    Leer el caso
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
