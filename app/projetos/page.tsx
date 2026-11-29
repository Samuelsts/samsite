import type { Metadata } from "next";

import { PageContent } from "@/components/layout/PageContent";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Projetos próprios da SAM: sistema de controle de veículo, automação de relatório mensal e portal de tutoriais. Cada um com problema, solução e tecnologias.",
  alternates: { canonical: "/projetos" },
};

export default function ProjetosPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Portfólio"
        title="Projetos"
        description="Projetos próprios, criados por mim. Cada página mostra o problema, o que o projeto faz e as tecnologias usadas."
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Projetos" }]}
      />

      <PageContent wide>
        <div className="grid gap-5 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </PageContent>
    </PageShell>
  );
}
