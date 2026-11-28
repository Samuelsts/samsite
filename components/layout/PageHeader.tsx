import Link from "next/link";

import { Container } from "@/components/ui/Container";

type Crumb = { label: string; href?: string };

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  children?: React.ReactNode;
};

/**
 * Faixa escura no topo das páginas internas (sempre escura: data-surface="inverse").
 * Brilho estático (sem animação): páginas internas são de leitura.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section
      data-surface="inverse"
      className="relative overflow-hidden border-b border-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.35),transparent)]"
      />

      <Container className="relative py-14 md:py-20">
        <div className="max-w-3xl">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Você está em" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-text-muted">
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;

                  return (
                    <li key={crumb.label} className="flex items-center gap-2">
                      {crumb.href && !isLast ? (
                        <Link
                          href={crumb.href}
                          className="transition-colors hover:text-text-primary"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span aria-current={isLast ? "page" : undefined}>
                          {crumb.label}
                        </span>
                      )}
                      {!isLast && <span aria-hidden="true">/</span>}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {eyebrow && (
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
              <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
              {eyebrow}
            </p>
          )}

          <h1 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl">
            {title}
          </h1>

          {description && (
            <p className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg">
              {description}
            </p>
          )}

          {children}
        </div>
      </Container>
    </section>
  );
}
