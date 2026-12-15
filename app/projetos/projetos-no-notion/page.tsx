import type { Metadata } from "next";

import { ProjectPage } from "@/components/projects/ProjectPage";
import { getProject } from "@/lib/projects";

const project = getProject("projetos-no-notion");

export const metadata: Metadata = {
  title: project.metaTitle,
  description: project.summary,
  alternates: { canonical: `/projetos/${project.slug}` },
};

export default function Page() {
  return <ProjectPage project={project} />;
}
