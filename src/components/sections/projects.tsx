import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LayoutDashboard, Lock } from "lucide-react";
import { projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/shared/reveal";
import { Tag } from "@/components/shared/tag";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ProjectCover } from "@/components/shared/project-covers";
import type { Project } from "@/types";

function Preview({ project }: { project: Project }) {
  if (!project.image && project.cover) {
    return (
      <div role="img" aria-label={`Ilustración representativa de ${project.title}`} className="aspect-[16/10] overflow-hidden">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <ProjectCover name={project.cover} />
        </div>
      </div>
    );
  }
  return (
    <div className="bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-line" />
          <i className="size-2.5 rounded-full bg-line" />
          <i className="size-2.5 rounded-full bg-line" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded bg-bg px-3 py-0.5 font-mono text-[11px] text-muted">
          {project.domain ?? project.title}
        </span>
        <span className="w-9" aria-hidden="true" />
      </div>
      {project.image && (
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          width={1600}
          height={800}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[2/1] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      )}
    </div>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="05" title="Proyectos" intro="Sitios en producción, cada uno con su panel administrativo.">
      <ul className="space-y-20">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Reveal className="group grid grid-cols-1 *:min-w-0 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div
                className={`overflow-hidden rounded-xl border border-line bg-surface lg:col-span-7 ${
                  i % 2 ? "lg:order-2" : ""
                }`}
              >
                <Preview project={p} />
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-muted">
                  {String(i + 1).padStart(2, "0")} · {p.category}
                  {p.year ? ` · ${p.year}` : ""}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-balance">{p.title}</h3>
                <p className="mt-3 text-muted leading-relaxed text-pretty">{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  {p.detail && (
                    <Link href={`/projects/${p.slug}`} className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                      Ver caso <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  )}
                  {p.demoUrl && (
                    <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                      Visitar sitio <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                  {p.repoUrl && (
                    <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                      <BrandIcon name="github" className="size-4" /> Repositorio
                    </a>
                  )}
                  {p.adminPanel && (
                    <span className="inline-flex items-center gap-1.5 text-muted">
                      <LayoutDashboard className="size-3.5" aria-hidden="true" /> Panel administrativo
                    </span>
                  )}
                  {p.privateCode && (
                    <span className="inline-flex items-center gap-1.5 text-muted">
                      <Lock className="size-3.5" aria-hidden="true" /> Código de cliente
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
