import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { PageContent } from "@/components/layout/PageContent";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { buttonClasses } from "@/components/ui/Button";
import {
  DAILY,
  DESKTOP,
  HELP_URL,
  HUB_UPDATED,
  MANAGEMENT,
  START_PATH,
  tutorialUrl,
  type Tutorial,
} from "@/lib/tutorials";

export const metadata: Metadata = {
  title: "Tutoriais do Clinic All em vídeo e texto",
  description:
    "Guias independentes, em vídeo e com passo a passo, para usar o Clinic All: cadastros, agenda, atendimento, financeiro, faturamento e relatórios.",
  alternates: { canonical: "/tutoriais" },
};

function TutorialList({
  items,
  numbered = false,
}: {
  items: Tutorial[];
  numbered?: boolean;
}) {
  const ListTag = numbered ? "ol" : "ul";

  return (
    <ListTag className="mt-6 grid gap-3 md:grid-cols-2">
      {items.map((tutorial, index) => (
        <li key={tutorial.slug}>
          <a
            href={tutorialUrl(tutorial.slug)}
            className="group flex h-full items-center gap-4 rounded-card border border-border bg-surface-alt p-4 transition-colors hover:border-border-strong"
          >
            {numbered && (
              <span className="text-sm font-semibold tracking-[0.18em] text-accent-text">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}

            <span className="min-w-0 flex-1">
              <span className="block font-medium text-text-primary">
                {tutorial.title}
              </span>
              <span className="mt-1 block text-sm text-text-muted">
                {tutorial.minutes} min · {tutorial.level}
              </span>
            </span>

            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-primary"
            />
          </a>
        </li>
      ))}
    </ListTag>
  );
}

const h2Class =
  "font-heading text-2xl font-semibold tracking-tight text-text-primary md:text-3xl";

export default function TutoriaisPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Biblioteca"
        title="Tutoriais"
        description="Guias em vídeo, com texto de apoio, para quem usa sistemas de gestão no dia a dia. Hoje a biblioteca cobre o Clinic All, nas versões Web e Desktop."
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Tutoriais" }]}
      />

      <PageContent wide>
        {/* Aviso de independência: manter em toda menção ao help. */}
        <div className="rounded-card border border-border bg-surface-alt p-5 text-sm leading-relaxed text-text-secondary">
          <strong className="font-semibold text-text-primary">
            Conteúdo independente e não oficial.
          </strong>{" "}
          Esta biblioteca não é mantida pelo fabricante do sistema e serve apenas
          como apoio. Para suporte técnico, use os canais oficiais do fabricante.
        </div>

        <section className="mt-12" aria-labelledby="clinic-all">
          <h2 id="clinic-all" className={h2Class}>
            Clinic All
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary">
            O Clinic All é um sistema de gestão para clínicas. Os guias abaixo
            são curtos e cada um trata de um assunto. Se você está começando a
            configurar o sistema, siga a ordem sugerida. Se já usa o sistema e
            procura algo específico, vá direto ao grupo da sua rotina. Os vídeos
            ficam na biblioteca completa, em{" "}
            <a
              href={HELP_URL}
              className="font-medium text-accent-text underline underline-offset-4"
            >
              help.samlabs.com.br
            </a>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="comecar">
          <h3 id="comecar" className="text-xl font-semibold text-text-primary">
            Por onde começar
          </h3>
          <p className="mt-2 max-w-3xl text-base text-text-secondary">
            Ordem sugerida para configurar o sistema do zero: acessar, criar os
            usuários, cadastrar profissionais e procedimentos, abrir as agendas
            e só então cadastrar os pacientes.
          </p>
          <TutorialList items={START_PATH} numbered />
        </section>

        <section className="mt-12" aria-labelledby="dia-a-dia">
          <h3 id="dia-a-dia" className="text-xl font-semibold text-text-primary">
            Atendimento e agenda no dia a dia
          </h3>
          <TutorialList items={DAILY} />
        </section>

        <section className="mt-12" aria-labelledby="gestao">
          <h3 id="gestao" className="text-xl font-semibold text-text-primary">
            Gestão da clínica
          </h3>
          <p className="mt-2 max-w-3xl text-base text-text-secondary">
            Acessos, valores, repasses, relatórios, faturamento e financeiro.
          </p>
          <TutorialList items={MANAGEMENT} />
        </section>

        <section className="mt-12" aria-labelledby="desktop">
          <h3 id="desktop" className="text-xl font-semibold text-text-primary">
            Versão Desktop
          </h3>
          <p className="mt-2 max-w-3xl text-base text-text-secondary">
            Para quem usa a versão instalada no computador.
          </p>
          <TutorialList items={DESKTOP} />
        </section>

        <div className="mt-14 flex flex-col items-start gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-text-muted">
            Lista atualizada em {HUB_UPDATED}.
          </p>

          <a href={HELP_URL} className={buttonClasses({ variant: "primary" })}>
            Ver a biblioteca completa
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </PageContent>
    </PageShell>
  );
}
