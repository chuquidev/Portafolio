import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects, projectsWithDetail } from "@/data/projects";
import { Tag } from "@/components/shared/tag";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  // Next exige al menos un parámetro con dynamicParams=false; sin casos detallados se usa un slug inerte.
  const list = projectsWithDetail.length ? projectsWithDetail : projects.slice(0, 1);
  return list.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug && x.detail);
  if (!p) return { title: "Proyecto no encontrado", robots: { index: false } };
  return { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p?.detail) notFound();

  return (
    <article className="mx-auto max-w-3xl gutter pb-24 pt-32">
      <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" aria-hidden="true" /> Proyectos
      </Link>
      <p className="mt-8 font-mono text-xs text-muted">{p.category}{p.year ? ` · ${p.year}` : ""}</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance">{p.title}</h1>
      <p className="mt-4 text-lg text-muted">{p.summary}</p>
      <div className="mt-6 flex flex-wrap gap-1.5">{p.stack.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <section className="mt-12"><h2 className="font-mono text-xs text-accent">Problema</h2><p className="mt-3 leading-relaxed text-muted">{p.detail.problem}</p></section>
      <section className="mt-10"><h2 className="font-mono text-xs text-accent">Solución</h2><p className="mt-3 leading-relaxed text-muted">{p.detail.solution}</p></section>
      {p.detail.architecture && <section className="mt-10"><h2 className="font-mono text-xs text-accent">Arquitectura</h2><p className="mt-3 leading-relaxed text-muted">{p.detail.architecture}</p></section>}
    </article>
  );
}
