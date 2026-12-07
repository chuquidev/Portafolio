"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

type Tok = [string, string];
const k = "text-accent"; // palabras clave
const s = "text-emerald-600 dark:text-emerald-400"; // cadenas
const p = "text-sky-600 dark:text-sky-400"; // propiedades
const m = "text-muted"; // signos

const lines: Tok[][] = [
  [["const ", k], ["dev", ""], [" = {", m]],
  [["  nombre", p], [": ", m], ['"Juan Carlos Chuquipoma"', s], [",", m]],
  [["  rol", p], [": ", m], ['"Software Developer"', s], [",", m]],
  [["  lugar", p], [": ", m], ['"Chiclayo, Perú"', s], [",", m]],
  [["  lenguajes", p], [": [", m], ['"Java"', s], [", ", m], ['"TypeScript"', s], [", ", m], ['"PHP"', s], [", ", m], ['"Python"', s], ["],", m]],
  [["  frameworks", p], [": [", m], ['"Spring Boot"', s], [", ", m], ['"Laravel"', s], [", ", m], ['"Angular"', s], [", ", m], ['"Flutter"', s], ["],", m]],
  [["  enfoque", p], [": [", m], ['"APIs REST"', s], [", ", m], ['"Microservicios"', s], [", ", m], ['"Mobile"', s], ["],", m]],
  [["} ", m], ["as const", k], [";", m]],
  [["", ""]],
  [["dev", ""], [".", m], ["build", p], ["();", m], [" // ✓ listo para producción", m]],
];

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.2 } } };
const row: Variants = { hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { duration: 0.35 } } };

/** Ventana de código decorativa con el perfil en forma de objeto TypeScript. */
export function CodeWindow() {
  const reduce = useReducedMotion();
  const animate = !reduce;
  return (
    <div
      role="img"
      aria-label="Fragmento de código que resume mi perfil: nombre, rol, lugar, lenguajes, frameworks y enfoque"
      className="overflow-hidden rounded-xl border border-line bg-surface"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-line" />
          <i className="size-2.5 rounded-full bg-line" />
          <i className="size-2.5 rounded-full bg-line" />
        </span>
        <span className="font-mono text-[11px] text-muted">perfil.ts</span>
      </div>
      <motion.pre
        aria-hidden="true"
        className="whitespace-pre-wrap p-4 font-mono text-[12px] leading-6 [overflow-wrap:anywhere] sm:p-5 sm:text-[13px]"
        variants={list}
        initial={animate ? "hidden" : false}
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      >
        <code className="block">
          {lines.map((line, i) => (
            <motion.span key={i} variants={row} className="block">
              {line.map(([t, c], j) => (
                <span key={j} className={c}>
                  {t}
                </span>
              ))}
              {i === lines.length - 1 && !reduce && <span className="caret" />}
              {line.length === 1 && line[0]?.[0] === "" && " "}
            </motion.span>
          ))}
        </code>
      </motion.pre>
    </div>
  );
}
