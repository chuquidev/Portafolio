import type { ReactNode } from "react";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/cn";

export function Section({
  id,
  index,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  index: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("border-t border-line py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl gutter">
        <Reveal className="mb-12 grid grid-cols-1 *:min-w-0 gap-4 sm:grid-cols-12">
          <p className="font-mono text-xs tracking-wide text-accent sm:col-span-3">{index} — {title}</p>
          <div className="sm:col-span-9">
            <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              {intro ?? title}
            </h2>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
