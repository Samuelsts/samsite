import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PROJECTS } from "@/lib/projects";

import "./projects-list.css";

/**
 * Lista de projetos (home e /projetos). Sem cartões: linhas com filetes finos.
 * Cada linha inteira é um link (o <Link> do título cobre a linha com ::after).
 * Dados em lib/projects.ts. A lógica de hover/imagens está em projects-list.css.
 */
export function ProjectsList() {
  return (
    <div className="sam-proj grid gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:gap-16">
      <ol>
        {PROJECTS.map((project) => (
          <li
            key={project.slug}
            className="sam-proj__row group relative border-t border-border py-8 last:border-b md:py-10"
          >
            <div className="pr-10 md:pr-14">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]">
                <span className="text-accent-text">{project.number}</span>
                <span className="text-text-muted">{project.category}</span>
              </p>

              <h3 className="mt-3 font-heading text-3xl font-medium leading-tight tracking-tight text-text-primary transition-transform duration-300 group-hover:translate-x-1 md:text-5xl">
                <Link
                  href={`/projetos/${project.slug}`}
                  className="after:absolute after:inset-0"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-4 line-clamp-2 max-w-xl text-base leading-relaxed text-text-secondary">
                {project.summary}
              </p>

              <p className="mt-3 text-sm text-text-muted">
                {project.tech.join(" · ")}
              </p>

              {/* Celular / sem hover: imagem na própria linha */}
              <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-card border border-border md:hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <ArrowUpRight
              size={28}
              aria-hidden="true"
              className="absolute right-0 top-8 text-text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-text md:top-10"
            />
          </li>
        ))}
      </ol>

      {/* Desktop: moldura fixa com a imagem do projeto em destaque (decorativa) */}
      <div aria-hidden="true" className="hidden md:block">
        <div
          data-surface="inverse"
          className="sticky top-24 relative aspect-[4/3] overflow-hidden rounded-card border border-border"
        >
          {PROJECTS.map((project) => (
            <Image
              key={project.slug}
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="sam-proj__img object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
