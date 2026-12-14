import type { Metadata } from "next";

import { ProjectPage } from "@/components/projects/ProjectPage";
import { getProject } from "@/lib/projects";

const project = getProject("projetos-no-notion");

export const metadata: Metadata = {
  title: project.metaTitle,
  description: project.summary,
  alternates: { canonical: `/projetos/${project.slug}` },
  // [A PREENCHER] Página ainda curta: fica FORA do índice do Google até ter conteúdo
  // de verdade. Ao completar o texto em lib/projects.ts (problema, solução, o que faz,
  // tecnologias), apague a linha abaixo e acrescente esta página ao app/sitemap.ts.
  robots: { index: false, follow: true },
};

export default function Page() {
  return <ProjectPage project={project} />;
}
