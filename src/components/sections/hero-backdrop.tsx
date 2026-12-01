"use client";

import { useEffect, useRef } from "react";

/** Cuadrícula tenue con un haz de luz que sigue al cursor (solo dispositivos con puntero). */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--o", "1");
      });
    };
    const leave = () => el.style.setProperty("--o", "0");
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000_0%,transparent_85%)]" />
      <div
        className="spotlight grid-bg absolute inset-0 opacity-[--o,0] transition-opacity duration-300 [filter:saturate(0)_brightness(1)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--accent) 1px, transparent 1px), linear-gradient(to bottom, var(--accent) 1px, transparent 1px)",
          maskImage: "radial-gradient(220px circle at var(--mx, 50%) var(--my, 30%), #000, transparent 70%)",
          WebkitMaskImage: "radial-gradient(220px circle at var(--mx, 50%) var(--my, 30%), #000, transparent 70%)",
        }}
      />
    </div>
  );
}
