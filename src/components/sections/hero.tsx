import { ArrowDown, Mail } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/button";
import { BrandIcon, LinkedInIcon } from "@/components/ui/brand-icon";
import { Reveal } from "@/components/shared/reveal";
import { ArchitectureSheet } from "./architecture-sheet";
import { HeroBackdrop } from "./hero-backdrop";
import { TypeLine } from "./type-line";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <HeroBackdrop />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 gutter lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-7">
          {site.available && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
              <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" /> Disponible para nuevos proyectos
            </p>
          )}
          <Reveal><p className="font-mono text-sm text-accent">{site.name}</p></Reveal>
          <Reveal delay={0.08}><h1 id="hero-title" className="mt-4 text-[clamp(2rem,8vw,2.5rem)] font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {site.role}
            <span className="block text-muted">{site.headline}</span>
          </h1></Reveal>
          <Reveal delay={0.16}><p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">{site.tagline}</p></Reveal>
          <Reveal delay={0.2}>
            <TypeLine
              phrases={["arquitecturas escalables", "apps móviles con Flutter", "APIs REST seguras con JWT", "microservicios con Spring Boot", "sistemas administrativos y e-commerce"]}
            />
          </Reveal>

          <Reveal delay={0.24}><div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">
              Explorar proyectos <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              <Mail className="size-4" aria-hidden="true" /> Contactar
            </ButtonLink>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid size-11 place-items-center rounded-md text-muted transition-colors hover:text-fg"
              >
                <BrandIcon name="github" className="size-5" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-11 place-items-center rounded-md text-muted transition-colors hover:text-fg"
              >
                <LinkedInIcon className="size-5" />
              </a>
            </div>
          </div>
          </Reveal>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <ArchitectureSheet />
        </div>
      </div>
    </section>
  );
}
