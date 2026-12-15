import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { Container } from "@/components/ui/Container";

/** Projetos na home. A mesma grade é usada em /projetos. */
export function ProjectsPreview() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="scroll-mt-16 bg-surface-alt py-20 md:py-28"
    >
      <Container>
        <div className="sam-reveal mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
            Projetos
          </p>

          {/* Dois tons, como em "Como eu trabalho" */}
          <h2
            id="projetos-titulo"
            className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl"
          >
            <span className="block">Projetos próprios,</span>
            <span className="block text-text-muted">do problema à solução.</span>
          </h2>
        </div>

        <div className="mt-14 md:mt-20">
          <ProjectsGrid />
        </div>

        {/* Botão circular de fechamento (anel deslocado que reage ao hover) */}
        <div className="mt-16 flex justify-center md:mt-24">
          <Link
            href="/projetos"
            className="sam-more group relative inline-flex h-32 w-32 items-center justify-center rounded-full bg-brand-blue text-white transition-transform duration-300 hover:scale-105 md:h-36 md:w-36"
          >
            <span
              aria-hidden="true"
              className="sam-more__ring pointer-events-none absolute inset-0 rounded-full border border-brand-blue"
            />
            <span className="flex flex-col items-center gap-1.5 px-4 text-center text-xs font-semibold leading-tight">
              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
              Ver todos os projetos
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
