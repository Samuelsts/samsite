import { PageContent } from "@/components/layout/PageContent";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";

type LegalPageProps = {
  title: string;
  /** Ex.: "20 de outubro de 2026". Atualizar sempre que o texto mudar. */
  updated: string;
  sections: { title: string; body: string }[];
};

/** Gabarito das páginas legais (privacidade, cookies, termos). */
export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <PageShell>
      <PageHeader
        eyebrow="SAM Soluções Digitais"
        title={title}
        description={`Última atualização: ${updated}`}
        breadcrumbs={[{ label: "Início", href: "/" }, { label: title }]}
      />

      <PageContent>
        <div className="space-y-10 text-base leading-relaxed text-text-secondary">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-heading text-xl font-semibold text-text-primary">
                {section.title}
              </h2>
              <p className="mt-3">{section.body}</p>
            </section>
          ))}
        </div>
      </PageContent>
    </PageShell>
  );
}
