import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/ui/Reveal";
import { PROJECTS } from "@/lib/projects";

import "./projects-grid.css";

/*
  Grade em blocos de tamanhos diferentes, SEM buracos (desktop, 12 colunas):
    linha 1:  [ projeto 1 · 8 col ] [ projeto 2 · 4 col ]   (altura 26rem)
    linha 2:  [ 3 · 4 col ] [ 4 · 4 col ] [ 5 · 4 col ]     (altura 16rem)
  O padrão se repete a cada 5 projetos. As alturas são fixas em cada linha, então
  os blocos da mesma linha ficam sempre alinhados. No celular: 1 coluna, 4:3.
  Tamanhos ideais das imagens: ver o comentário no topo de lib/projects.ts.
*/
const LAYOUT = [
  { col: "md:col-span-8", height: "md:h-[26rem]" },
  { col: "md:col-span-4", height: "md:h-[26rem]" },
  { col: "md:col-span-4", height: "md:h-[16rem]" },
  { col: "md:col-span-4", height: "md:h-[16rem]" },
  { col: "md:col-span-4", height: "md:h-[16rem]" },
];

/** Cada item inteiro é um link (o <Link> do título cobre o item com ::after). */
export function ProjectsGrid() {
  return (
    <ol className="mx-auto grid max-w-6xl grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-14">
      {PROJECTS.map((project, index) => {
        const { col, height } = LAYOUT[index % LAYOUT.length];

        return (
          <Reveal
            as="li"
            key={project.slug}
            delay={(index % 3) * 130}
            className={`group relative ${col}`}
          >
            <div
              className={`relative aspect-[4/3] overflow-hidden rounded-card border border-border bg-surface md:aspect-auto ${height}`}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(min-width: 768px) 760px, 100vw"
                style={{ objectPosition: project.imagePosition }}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="mt-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                  <span className="text-accent-text">{project.number}</span>
                  <span className="text-text-muted">{project.category}</span>
                </p>

                <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-text-primary md:text-2xl">
                  <Link
                    href={`/projetos/${project.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                  {project.summary}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-text-muted transition-colors duration-300 group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white"
              >
                <ArrowUpRight size={16} />
              </span>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
