"use client";

import { Check, Copy, Send } from "lucide-react";
import { useState } from "react";
import { contact } from "@/data/portfolio";

const reasons = [
  "Desarrollo web / front-end",
  "Rol de Analista Funcional / Sistemas",
  "Rol de Operaciones",
  "Soporte Administrativo",
  "Desarrollo de Producto",
  "Proyecto o desarrollo a medida",
  "Colaboración o pregunta",
  "Otro",
];

const hints: Record<string, string> = {
  "Desarrollo web / front-end": "Cuéntame de la empresa, el puesto y la tecnología que usan.",
  "Rol de Analista Funcional / Sistemas": "Cuéntame de la empresa, el puesto y qué necesitan resolver.",
  "Rol de Operaciones": "Cuéntame de la operación, el puesto y el tamaño del equipo.",
  "Soporte Administrativo": "Cuéntame de la empresa, el puesto y las herramientas que usan.",
  "Desarrollo de Producto": "Cuéntame del producto, la etapa en que está y qué falta construir.",
  "Proyecto o desarrollo a medida": "Cuéntame qué se traba hoy en tu negocio y cómo lo resuelven ahora.",
  "Colaboración o pregunta": "Cuéntame tu idea o tu duda; si es sobre un caso, dime cuál.",
  Otro: "Cuéntame el contexto, el problema o el rol.",
};

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-subtle transition-colors focus:border-accent-ink focus:outline-none";

/**
 * Formulario sin backend: con clave de Web3Forms envía directo; sin ella, abre WhatsApp
 * (o el correo del visitante si `contact.email` está definido en src/data/portfolio.ts).
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [reason, setReason] = useState(reasons[0]);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  const enabled = Boolean(key || contact.email || contact.whatsapp);
  // Con WhatsApp no hace falta el correo del visitante; con Web3Forms o correo sí, para poder responderle.
  const needsEmail = Boolean(key || contact.email);

  async function copy(form: HTMLFormElement | null) {
    if (!form) return;
    const d = new FormData(form);
    const text = `Hola Gustavo, te escribo desde tu portafolio.\nMotivo: ${d.get("reason")}\n\n${d.get("message") || ""}\n\n— ${d.get("name") || ""}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!enabled) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // trampa anti-spam

    // Con clave de Web3Forms el mensaje se envía directo; sin ella, se abre el correo del visitante.
    if (key) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: key,
            subject: `[Portafolio] ${data.get("reason")} — ${data.get("name")}`,
            from_name: "Portafolio de Gustavo",
            name: data.get("name"),
            email: data.get("email"),
            message: `${data.get("reason")}\n\n${data.get("message")}`,
          }),
        });
        const json = await res.json();
        if (json.success) { setStatus("ok"); setSent(true); form.reset(); } else setStatus("error");
      } catch {
        setStatus("error");
      }
      return;
    }
    if (!contact.email && contact.whatsapp) {
      // Sin clave de Web3Forms ni correo público: el mensaje se arma y se abre en WhatsApp.
      const text = `Hola Gustavo, te escribo desde tu portafolio.\nMotivo: ${data.get("reason")}\n\n${data.get("message")}\n\n— ${data.get("name")} ${data.get("email") ? `(${data.get("email")})` : ""}`;
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("idle");
      setSent(true);
      return;
    }
    const subject = `[Portafolio] ${data.get("reason")} — ${data.get("name")}`;
    const body = `${data.get("message")}\n\n—\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl bg-surface p-6 text-fg shadow-[0_24px_60px_-20px_rgba(18,19,13,0.45)] sm:p-8"
    >
      <p className="text-xl font-bold tracking-[-0.02em]">Escríbeme aquí</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-muted">Tu nombre</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-muted">Tu correo{needsEmail ? "" : " (opcional)"}</span>
          <input name="email" type="email" required={needsEmail} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-muted">Motivo</span>
        <select name="reason" className={field} value={reason} onChange={(e) => setReason(e.target.value)}>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-muted">Mensaje</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={hints[reason]}
          className={`${field} resize-y`}
        />
      </label>

      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button
        type="submit"
        disabled={!enabled || status === "sending"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-6 py-3.5 text-base font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {sent ? <Check className="size-4" /> : <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
        {status === "sending" ? "Enviando…" : sent ? (status === "ok" ? "Mensaje enviado" : "Mensaje listo en tu correo") : "Enviar mensaje"}
      </button>

      {!needsEmail && (
        <button
          type="button"
          onClick={(e) => copy(e.currentTarget.form)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-fg hover:bg-surface-2"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Mensaje copiado" : "Copiar el mensaje (por si prefieres pegarlo tú)"}
        </button>
      )}

      {!sent && !process.env.NEXT_PUBLIC_WEB3FORMS_KEY && !contact.email && contact.whatsapp && (
        <p className="text-sm text-muted">Al enviar se abrirá WhatsApp con tu mensaje ya escrito; tú decides si lo mandas.</p>
      )}

      {sent && (
        <p className="text-sm text-muted" role="status">
          {status === "ok"
            ? "¡Gracias! Recibí tu mensaje y te respondo personalmente."
            : contact.email
              ? "Se abrió tu programa de correo con el mensaje armado: solo falta presionar enviar."
              : "Se abrió WhatsApp con tu mensaje armado: solo falta presionar enviar."}
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-warn" role="alert">
          No se pudo enviar. Inténtalo de nuevo o escríbeme por LinkedIn.
        </p>
      )}
      {!enabled && process.env.NODE_ENV === "development" && (
        <p className="text-sm text-warn">Dev: define contact.email en src/data/portfolio.ts para activar el envío.</p>
      )}
    </form>
  );
}
