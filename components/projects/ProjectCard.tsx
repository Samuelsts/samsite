import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/lib/projects";

/** Cartão de projeto (home e /projetos). O cartão inteiro é um único link. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-border-strong">
      <div
        data-surface="inverse"
        className="relative aspect-[16/10] overflow-hidden border-b border-border"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]">
          <span className="text-accent-text">{project.number}</span>
          <span className="text-text-muted">{project.category}</span>
        </p>

        <h3 className="mt-3 text-xl font-semibold text-text-primary">
          <Link
            href={`/projetos/${project.slug}`}
            className="after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border px-3 py-1 text-xs text-text-secondary"
            >
              {item}
            </li>
          ))}
        </ul>

        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-text-primary"
        >
          Ver o projeto
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}
