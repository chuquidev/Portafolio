"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";

const initial: ContactState = { status: "idle" };

const field =
  "mt-1.5 w-full rounded-md border border-line bg-surface px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-xl border border-line bg-surface p-6">
        <CheckCircle2 className="size-6 text-emerald-500" aria-hidden="true" />
        <p className="mt-3 font-medium">Mensaje enviado</p>
        <p className="mt-1 text-sm text-muted">Gracias por escribir. Te responderé a la brevedad.</p>
      </div>
    );
  }

  const err = state.errors ?? {};
  const v = state.values;

  return (
    <form action={action} noValidate className="space-y-5" aria-describedby={state.status === "error" ? "form-error" : undefined}>
      <div>
        <label htmlFor="name" className="text-sm font-medium">Nombre</label>
        <input id="name" name="name" type="text" autoComplete="name" required defaultValue={v?.name}
          aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} className={field} placeholder="Tu nombre" />
        {err.name && <p id="name-error" className="mt-1 text-xs text-red-500">{err.name}</p>}
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Correo</label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v?.email}
          aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} className={field} placeholder="tu@correo.com" />
        {err.email && <p id="email-error" className="mt-1 text-xs text-red-500">{err.email}</p>}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">Mensaje</label>
        <textarea id="message" name="message" rows={5} required defaultValue={v?.message}
          aria-invalid={!!err.message} aria-describedby={err.message ? "message-error" : undefined} className={field} placeholder="Cuéntame brevemente sobre tu proyecto" />
        {err.message && <p id="message-error" className="mt-1 text-xs text-red-500">{err.message}</p>}
      </div>

      {/* Honeypot anti-spam: oculto para personas y lectores de pantalla */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>No completar<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {state.status === "error" && state.message && (
        <p id="form-error" role="alert" className="flex items-start gap-2 text-sm text-red-500">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {state.message}
        </p>
      )}

      <Button type="submit" disabled={pending}>
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
        {pending ? "Enviando…" : "Enviar mensaje"}
      </Button>
    </form>
  );
}
