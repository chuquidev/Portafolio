import { technologies } from "@/data/technologies";
import { BrandIcon } from "@/components/ui/brand-icon";

const items = Array.from(
  new Map(technologies.flatMap((c) => c.items).filter((t) => t.icon).map((t) => [t.name, t])).values(),
);

/** Cinta de tecnologías: decorativa, se pausa al pasar el cursor y se detiene con prefers-reduced-motion. */
export function TechMarquee() {
  return (
    <div
      className="marquee relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      aria-label="Tecnologías con las que trabajo"
      role="group"
    >
      <ul className="marquee-track flex w-max gap-10 pr-10">
        {[...items, ...items].map((t, i) => (
          <li key={`${t.name}-${i}`} aria-hidden={i >= items.length} className="flex items-center gap-2.5 text-sm text-muted">
            {t.icon && <BrandIcon name={t.icon} className="size-5" />}
            <span className="whitespace-nowrap font-mono text-xs">{t.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
