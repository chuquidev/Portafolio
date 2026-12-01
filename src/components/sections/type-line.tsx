"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/** Línea tipo terminal que escribe y borra frases. Estática con prefers-reduced-motion. */
export function TypeLine({ phrases }: { phrases: string[] }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let n = 0;
    let deleting = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const phrase = phrases[i] ?? "";
      if (!deleting) {
        n += 1;
        setText(phrase.slice(0, n));
        if (n === phrase.length) {
          deleting = true;
          t = setTimeout(tick, 1700);
          return;
        }
        t = setTimeout(tick, 55);
      } else {
        n -= 1;
        setText(phrase.slice(0, n));
        if (n === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          t = setTimeout(tick, 350);
          return;
        }
        t = setTimeout(tick, 26);
      }
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [phrases, reduce]);

  const shown = reduce ? (phrases[0] ?? "") : text;

  return (
    <p className="mt-5 min-h-[3.25rem] font-mono text-sm text-muted sm:min-h-7 sm:text-base">
      <span className="sr-only">Construyo: {phrases.join(", ")}.</span>
      <span aria-hidden="true">
        <span className="text-accent">&gt;</span> construyo {shown}
        {!reduce && <span className="caret" />}
      </span>
    </p>
  );
}
