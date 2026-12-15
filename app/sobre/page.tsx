import type { Metadata } from "next";

import { PageShell } from "@/components/layout/PageShell";
import { AboutStory } from "@/components/sections/AboutStory";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a SAM Soluções Digitais: experiência em suporte técnico, sistemas ERP, atendimento a clientes e desenvolvimento de soluções digitais, aplicada a pequenos negócios.",
  alternates: { canonical: "/sobre" },
};

// Textos já publicados no site (seção Sobre atual) e áreas de atuação do briefing.
const PRINCIPLES = [
  "Experiência prática com suporte técnico, ERP e atendimento a negócios reais.",
  "Foco em soluções simples, úteis e sem complexidade desnecessária.",
  "Visão técnica e operacional para transformar processos manuais em sistemas mais organizados.",
];

const AREAS = [
  {
    title: "Diagnóstico e simplificação de processos",
    items: [
      "Identificação de tarefas repetitivas",
      "Organização de processos e documentos",
      "Melhorias em planilhas e ferramentas",
      "Identificação de oportunidades de automação",
    ],
  },
  {
    title: "Ferramentas e soluções digitais personalizadas",
    items: [
      "Pequenas aplicações e sistemas",
      "Automação de tarefas",
      "Planilhas inteligentes",
      "Geradores de relatórios",
      "Portais, manuais e ambientes de treinamento",
    ],
  },
];

const h2Class =
  "font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl";

export default function SobrePage() {
  return (
    <PageShell>
      <AboutStory />

      <section className="bg-surface py-16 md:py-24">
        <Container className="max-w-3xl">
          <h2 className={h2Class}>
            Tecnologia sem complicação, pensada para negócios reais.
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-text-secondary md:text-lg">
            <p>
              A SAM nasceu para ajudar pequenos negócios a organizarem
              processos, reduzirem retrabalho e usarem tecnologia de forma mais
              prática, clara e acessível.
            </p>
            <p>
              Sou <strong className="font-semibold text-text-primary">Samuel Santos</strong>,
              profissional de tecnologia com experiência em suporte técnico,
              sistemas ERP, atendimento a clientes e desenvolvimento de soluções
              digitais. Meu foco é construir ferramentas que resolvem problemas
              operacionais sem transformar o simples em complicado.
            </p>
            <p>
              A SAM Soluções Digitais é o nome sob o qual eu atuo, como
              profissional autônomo.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-surface-alt py-16 md:py-24">
        <Container>
          <h2 className={h2Class}>Como eu encaro o trabalho</h2>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map((text, index) => (
              <li
                key={text}
                className="rounded-card border border-border bg-surface p-6 md:p-8"
              >
                <span className="text-sm font-semibold tracking-[0.18em] text-accent-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-base leading-relaxed text-text-secondary">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <Container>
          <h2 className={h2Class}>O que eu faço</h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {AREAS.map((area) => (
              <div
                key={area.title}
                className="rounded-card border border-border p-6 md:p-8"
              >
                <h3 className="text-xl font-semibold text-text-primary">
                  {area.title}
                </h3>
                <ul className="mt-4 space-y-3 text-base text-text-secondary">
                  {area.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <ButtonLink href="/contato" variant="primary" size="lg">
              Falar sobre o seu caso
            </ButtonLink>
            <ButtonLink href="/projetos" variant="ghost" size="lg">
              Ver projetos
            </ButtonLink>
          </div>
        </Container>
      </section>

      <ToolsMarquee />
    </PageShell>
  );
}
