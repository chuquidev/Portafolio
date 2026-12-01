import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "@/data/site";

/** Devuelve la URL del CV solo si el archivo existe en /public. */
export function getCvUrl(): string | null {
  const file = path.join(process.cwd(), "public", site.cvFile);
  return existsSync(file) ? `/${site.cvFile}` : null;
}
