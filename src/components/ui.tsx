import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectStatus } from "@/data/portfolio";
import { statusMeta } from "@/data/portfolio";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function SectionHeader({ title, description }: { title: string; description?: string; pixel?: boolean }) {
  return (
    <div className="mb-12 max-w-3xl sm:mb-16">
      <h2 className="font-pixel text-4xl leading-none text-fg sm:text-6xl">{title}</h2>
      {description && <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-muted">
      {children}
    </span>
  );
}

const statusColor: Record<ProjectStatus, string> = {
  produccion: "text-ok",
  evolucion: "text-warn",
  prototipo: "text-accent-2-ink",
  taller: "text-info",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold ${statusColor[status]}`}
      title={statusMeta[status].description}
    >
      <span className={`size-1.5 rounded-full bg-current ${status === "produccion" ? "live-dot" : ""}`} />
      {statusMeta[status].label}
    </span>
  );
}

/**
 * Botón principal. `pulse` añade un anillo que late para invitar a la acción.
 * La flecha se desplaza al pasar el cursor; el botón no se mueve.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  pulse = false,
  download = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  pulse?: boolean;
  download?: boolean;
  className?: string;
}) {
  const styles = {
    primary: "bg-accent text-on-accent hover:brightness-105",
    secondary: "border border-line text-fg hover:border-fg/40 hover:bg-surface-2",
    dark: "bg-on-accent text-accent hover:bg-black [--pulse-color:var(--on-accent)]",
  }[variant];
  const external = href.startsWith("http");
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-[background-color,border-color,filter] duration-200 ${styles} ${pulse ? "pulse" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
    </>
  );
  if (download || external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(download ? { download: true } : {})}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
