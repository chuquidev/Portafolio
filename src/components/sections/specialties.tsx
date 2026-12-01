import { Blocks, Cloud, Database, Layers, Server, Smartphone, type LucideIcon } from "lucide-react";
import { specialties } from "@/data/specialties";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/shared/reveal";
import { Tag } from "@/components/shared/tag";

const icons: Record<string, LucideIcon> = {
  layers: Layers,
  server: Server,
  smartphone: Smartphone,
  blocks: Blocks,
  database: Database,
  cloud: Cloud,
};

export function Specialties() {
  return (
    <Section id="specialties" index="02" title="Especialidades" intro="Áreas en las que desarrollo.">
      <ul className="divide-y divide-line border-y border-line">
        {specialties.map((s, i) => {
          const Icon = icons[s.icon] ?? Layers;
          return (
            <li key={s.id}>
              <Reveal delay={i * 0.03} className="grid grid-cols-1 *:min-w-0 items-start gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                <div className="flex items-center gap-3 sm:col-span-4">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="size-4 text-accent" aria-hidden="true" />
                  <h3 className="font-medium">{s.title}</h3>
                </div>
                <p className="text-sm text-muted sm:col-span-5">{s.description}</p>
                <div className="flex flex-wrap gap-1.5 sm:col-span-3 sm:justify-end">
                  {s.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
