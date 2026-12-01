import { education, experience } from "@/data/experience";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/shared/reveal";
import { Tag } from "@/components/shared/tag";

export function Experience() {
  return (
    <Section id="experience" index="03" title="Experiencia" intro="Trayectoria y formación.">
      <ol className="relative space-y-12 border-l border-line pl-6 sm:ml-[25%] sm:pl-10">
        {experience.map((item) => (
          <li key={item.organization} className="relative">
            <span aria-hidden="true" className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-accent bg-bg sm:-left-[45px]" />
            <Reveal>
              {item.period && <p className="font-mono text-xs text-muted">{item.period}</p>}
              <h3 className="mt-1 text-lg font-medium">{item.role}</h3>
              <p className="text-sm text-accent">{item.organization}</p>
              {item.summary && <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{item.summary}</p>}
              {item.responsibilities && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                  {item.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
              {item.contributions && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                  {item.contributions.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Reveal>
          </li>
        ))}

        <li className="relative">
          <span aria-hidden="true" className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-line bg-bg sm:-left-[45px]" />
          <Reveal>
            <p className="font-mono text-xs text-muted">Formación</p>
            {education.map((e, i) => (
              <div key={e.title} className={i === 0 ? "mt-1" : "mt-3"}>
                <h3 className={i === 0 ? "text-lg font-medium" : "text-sm text-fg"}>{e.title}</h3>
                {(e.institution || e.period) && (
                  <p className="text-sm text-muted">{[e.institution, e.period].filter(Boolean).join(" · ")}</p>
                )}
              </div>
            ))}
          </Reveal>
        </li>
      </ol>
    </Section>
  );
}
