"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { BrandIcon } from "@/components/ui/brand-icon";

const layers = [
  { label: "Cliente", note: "web · móvil", icons: ["react", "nextjs", "vue", "flutter"] },
  { label: "API", note: "REST · validación · auth", icons: ["springboot", "laravel", "dotnet", "django"] },
  { label: "Datos", note: "modelado relacional", icons: ["postgresql", "mysql"] },
  { label: "Infraestructura", note: "contenedores · proxy · CI/CD", icons: ["docker", "nginx", "digitalocean", "githubactions"] },
] as const;

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } } };
const row: Variants = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const iconPop: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: 0.5 + i * 0.05, type: "spring", stiffness: 300, damping: 18 } }),
};

/** Elemento visual propio: una “ficha” de las capas con las que trabajo. */
export function ArchitectureSheet() {
  const reduce = useReducedMotion();
  const animate = !reduce;

  return (
    <motion.figure
      aria-label="Capas de un sistema: cliente, API, datos e infraestructura"
      className="rounded-xl border border-line bg-surface p-5 shadow-[0_1px_0_0_var(--border)]"
      initial={animate ? { opacity: 0, y: 20 } : false}
      animate={animate ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <figcaption className="mb-4 flex items-center justify-between font-mono text-[11px] text-muted">
        <span>system.layers</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-accent cv-pulse" aria-hidden="true" /> live
        </span>
      </figcaption>
      <motion.ol className="relative space-y-3" variants={list} initial={animate ? "hidden" : false} animate="show">
        <motion.span
          aria-hidden="true"
          className="absolute left-[19px] top-6 bottom-6 w-px origin-top overflow-hidden bg-line"
          initial={animate ? { scaleY: 0 } : false}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          <span className="trace absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-accent to-transparent" />
        </motion.span>
        {layers.map((layer, i) => (
          <motion.li
            key={layer.label}
            variants={row}
            whileHover={animate ? { x: 4 } : undefined}
            className="relative flex items-center gap-4 rounded-lg border border-line bg-bg px-4 py-3.5 transition-colors hover:border-accent/60"
          >
            <span className="relative z-10 grid size-5 place-items-center rounded-full border border-line bg-surface font-mono text-[10px] text-accent">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{layer.label}</p>
              <p className="truncate font-mono text-[11px] text-muted">{layer.note}</p>
            </div>
            <div className="flex items-center gap-2 text-muted">
              {layer.icons.map((n, k) => (
                <motion.span key={n} custom={k} variants={iconPop} className="inline-flex">
                  <BrandIcon name={n} className="size-4" />
                </motion.span>
              ))}
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </motion.figure>
  );
}
