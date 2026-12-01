import { technologies } from "@/data/technologies";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/shared/reveal";
import { BrandIcon } from "@/components/ui/brand-icon";

export function Stack() {
  return (
    <Section id="stack" index="04" title="Tecnologías" intro="Herramientas con las que trabajo, por categoría.">
      <div className="divide-y divide-line border-y border-line">
        {technologies.map((cat) => (
          <Reveal key={cat.id} className="grid grid-cols-1 *:min-w-0 gap-4 py-6 sm:grid-cols-12">
            <h3 className="font-mono text-xs text-muted sm:col-span-3">{cat.label}</h3>
            <ul className="flex flex-wrap gap-2 sm:col-span-9">
              {cat.items.map((t) => (
                <li
                  key={t.name}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-sm transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent/60"
                >
                  {t.icon && <BrandIcon name={t.icon} className="size-4 text-muted" />}
                  {t.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
