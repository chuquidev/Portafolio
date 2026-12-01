"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "./theme-toggle";

export function Navbar({ cvUrl }: { cvUrl: string | null }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1)).filter((id) => id !== "top");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const onTop = () => window.scrollY < 200 && setActive("#top");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = (href: string) =>
    `text-sm transition-colors ${active === href ? "text-fg" : "text-muted hover:text-fg"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gutter">
        <a href="#top" className="flex items-center text-fg" aria-label={`${site.name}, inicio`}>
          <Logo className="h-7 w-auto" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={linkClass(l.href)} aria-current={active === l.href ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {cvUrl && (
            <a
              href={cvUrl}
              download
              className="hidden items-center gap-1.5 rounded-md border border-line px-3 py-2 text-sm text-fg transition-colors hover:border-fg/40 sm:inline-flex"
            >
              <Download className="size-3.5" aria-hidden="true" /> CV
            </a>
          )}
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className="grid size-10 place-items-center rounded-md border border-line text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Menú móvil" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg gutter pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 text-base text-fg"
                  aria-current={active === l.href ? "true" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {cvUrl && (
            <a href={cvUrl} download className="mt-4 inline-flex items-center gap-2 text-sm text-accent">
              <Download className="size-4" aria-hidden="true" /> Descargar CV
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
