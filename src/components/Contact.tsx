import Link from "next/link";
import { BookOpen, Download, Mail, MessageCircle } from "lucide-react";
import { contact, profile, publicCases, statusMeta, tallerCount } from "@/data/portfolio";
import type { ProjectStatus } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { ContactForm } from "./ContactForm";
import { ButtonLink, Container, SectionHeader, StatusBadge } from "./ui";

const order: ProjectStatus[] = ["produccion", "evolucion", "prototipo", "taller"];

export function Contact() {
  const links = [
    contact.github && { label: "GitHub", href: contact.github, icon: <GithubIcon className="size-5" /> },
    contact.linkedin && { label: "LinkedIn", href: contact.linkedin, icon: <LinkedinIcon className="size-5" /> },
    contact.blog && { label: "Mi blog", href: contact.blog, icon: <BookOpen className="size-5" /> },
    contact.cvUrl && { label: "Descargar CV", href: contact.cvUrl, icon: <Download className="size-5" />, download: true },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode; download?: boolean }[];

  return (
    <>
      {/* Transparencia */}
      <section className="border-t border-line py-24 sm:py-32">
        <Container>
          <SectionHeader
            title="Lo que está en producción y lo que sigue en construcción"
            description="Prefiero decirlo claro: no todos los proyectos están desplegados. Este es el estado real de cada uno."
          />
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {order.map((status) => {
              const items = publicCases.filter((c) => c.status === status);
              return (
                <div key={status} className="border-t border-line pt-5">
                  <StatusBadge status={status} />
                  <p className="mt-2 text-sm text-subtle">{statusMeta[status].description}</p>
                  <ul className="mt-5 space-y-4">
                    {status === "taller" && (
                      <li className="text-lg font-bold text-fg">
                        {tallerCount} proyectos propios
                        <p className="mt-0.5 text-sm font-normal text-muted">Sin enlaces hasta que estén listos.</p>
                      </li>
                    )}
                    {status !== "taller" && items.length === 0 && <li className="text-base text-subtle">Ninguno por ahora.</li>}
                    {items.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/proyectos/${c.slug}`}
                          className="text-lg font-bold tracking-[-0.01em] text-fg underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                        >
                          {c.name}
                        </Link>
                        <p className="mt-0.5 text-sm text-muted">{c.delivery.statusNote}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Contacto: el momento de mayor energía de la página */}
      <section id="contacto" className="bg-accent py-20 text-on-accent sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p className="font-hud text-2xl uppercase">Nivel final · Jugador 2</p>
            <h2 className="mt-2 font-pixel text-5xl leading-[0.95] sm:text-7xl">{profile.contactPitch.title}</h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed sm:text-xl">{profile.contactPitch.body}</p>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed opacity-80">{profile.availability}</p>

            {contact.whatsapp && (
              <div className="mt-10">
                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu portafolio y quiero conversar.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pulse inline-flex items-center gap-3 rounded-full bg-on-accent px-6 py-3.5 text-base font-semibold text-accent [--pulse-color:var(--on-accent)] hover:bg-black"
                >
                  <MessageCircle className="size-5" aria-hidden />
                  Escríbeme por WhatsApp
                </a>
                <p className="mt-2 text-sm font-medium opacity-80">La vía más rápida. O usa el formulario.</p>
              </div>
            )}

            {contact.email && (
              <div className="mt-10">
                <ButtonLink href={`mailto:${contact.email}`} variant="dark" pulse>
                  <span className="inline-flex items-center gap-2">
                    <Mail className="size-4" />
                    {contact.email}
                  </span>
                </ButtonLink>
              </div>
            )}

            {links.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      {...(l.download
                        ? { download: true }
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      className="inline-flex items-center gap-2 text-base font-semibold underline decoration-on-accent/30 decoration-2 underline-offset-4 transition-colors hover:decoration-on-accent"
                    >
                      {l.icon}
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-8 text-sm font-medium opacity-75">{profile.location} · Remoto o presencial</p>
            <p className="mt-2 text-sm font-semibold">
              <Link href="/contacto" className="underline decoration-on-accent/30 decoration-2 underline-offset-4 hover:decoration-on-accent">
                Ver todas las formas de contacto y preguntas frecuentes →
              </Link>
            </p>
          </div>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}
