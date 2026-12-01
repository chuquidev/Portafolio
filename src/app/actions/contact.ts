"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validation";

export interface ContactState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string };
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: los bots rellenan este campo oculto. Respondemos "éxito" sin enviar nada.
  if (String(formData.get("website") ?? "").length > 0) return { status: "success" };

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: NonNullable<ContactState["errors"]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as "name" | "email" | "message";
      errors[key] ??= issue.message;
    }
    return { status: "error", errors, values: raw, message: "Revisa los campos marcados." };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return { status: "error", values: raw, message: "Demasiados intentos. Inténtalo de nuevo en unos minutos." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!apiKey || !to) {
    console.error("RESEND_API_KEY / CONTACT_TO no están configurados.");
    return { status: "error", values: raw, message: "El envío no está disponible ahora. Escríbeme por correo." };
  }

  const { name, email, message } = parsed.data;
  const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portafolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Nuevo mensaje de ${oneLine(name)} (portafolio)`,
        text: `Nombre: ${oneLine(name)}\nCorreo: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
    return { status: "success" };
  } catch (err) {
    console.error("Error al enviar contacto:", err);
    return { status: "error", values: raw, message: "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por correo." };
  }
}
