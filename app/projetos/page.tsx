import type { Metadata } from "next";

import { PageContent } from "@/components/layout/PageContent";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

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
        <ProjectsGrid />
      </PageContent>
    </PageShell>
  );
}
