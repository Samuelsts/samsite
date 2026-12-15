import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PageContent } from "@/components/layout/PageContent";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { PROJECTS, type Project } from "@/lib/projects";

const h2Class =
  "font-heading text-2xl font-semibold tracking-tight text-text-primary";

const chipClass =
  "rounded-full border border-border px-3 py-1 text-xs text-text-secondary";

/** Corpo padrão de uma página de projeto. */
export function ProjectPage({ project }: { project: Project }) {
  const others = PROJECTS.filter((item) => item.slug !== project.slug);

  return (
    <PageShell>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Início", href: "/" },
          { label: "Projetos", href: "/projetos" },
          { label: project.title },
        ]}
      >
        <ul className="mt-6 flex flex-wrap gap-2 text-sm text-text-secondary">
          {[project.origin, project.status].filter(Boolean).map((label) => (
            <li
              key={label}
              className="rounded-full border border-border-strong px-3 py-1"
            >
              {label}
            </li>
          ))}
        </ul>
      </PageHeader>

      <PageContent>
        <div
          data-surface="inverse"
          className="relative aspect-[16/9] overflow-hidden rounded-card border border-border"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-10">
          {project.sections.map((section) => (
            <section key={section.title}>
              <h2 className={h2Class}>{section.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {section.body}
              </p>
            </section>
          ))}

          {project.features.length > 0 && (
          <section>
            <h2 className={h2Class}>O que ele faz</h2>
            <ul className="mt-4 space-y-3 text-base text-text-secondary">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
          )}

          {project.tech.length > 0 && (
          <section>
            <h2 className={h2Class}>Tecnologias</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li key={item} className={chipClass}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          )}

          {project.links && project.links.length > 0 && (
            <section>
              <h2 className={h2Class}>Links</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {project.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("/") ? (
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-2 font-medium text-accent-text underline underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-accent-text underline underline-offset-4"
                      >
                        {link.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="mt-14 rounded-card border border-border bg-surface-alt p-6 md:p-8">
          <h2 className="font-heading text-xl font-semibold text-text-primary">
            Tem um problema parecido?
          </h2>
          <p className="mt-2 text-base text-text-secondary">
            Me conte como o trabalho é feito hoje. A conversa inicial é simples
            e sem compromisso.
          </p>
          <ButtonLink href="/contato" variant="primary" className="mt-5">
            Falar sobre o seu caso
          </ButtonLink>
        </div>

        <nav aria-label="Outros projetos" className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">
            Outros projetos
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/projetos/${item.slug}`}
                  className="block rounded-card border border-border p-4 transition-colors hover:border-border-strong"
                >
                  <span className="block font-medium text-text-primary">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm text-text-muted">
                    {item.category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageContent>
    </PageShell>
  );
}
