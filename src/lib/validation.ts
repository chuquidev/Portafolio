import { z } from "zod";

const clean = (s: string) =>
  s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export const contactSchema = z.object({
  name: z.string().transform(clean).pipe(z.string().min(2, "Escribe tu nombre.").max(80, "Máximo 80 caracteres.")),
  email: z.string().transform(clean).pipe(z.email("Ingresa un correo válido.").max(120)),
  message: z
    .string()
    .transform(clean)
    .pipe(z.string().min(10, "Cuéntame un poco más (mínimo 10 caracteres).").max(2000, "Máximo 2000 caracteres.")),
});

export type ContactInput = z.infer<typeof contactSchema>;
