import { ProjectCard } from "@/components/projects/ProjectCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PROJECTS } from "@/lib/projects";

/** Prévia dos projetos na home (substitui o antigo Projects.tsx). */
export function ProjectsPreview() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="bg-surface-alt py-20 md:py-28"
    >
      <Container>
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
          <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
          Projetos
        </p>

        <h2
          id="projetos-titulo"
          className="mt-5 max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl"
        >
          Ferramentas que eu mesmo criei.
        </h2>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
          Cada projeto tem uma página com o problema, a solução e o que ele faz.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-10">
          <ButtonLink href="/projetos" variant="ghost">
            Ver todos os projetos
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
