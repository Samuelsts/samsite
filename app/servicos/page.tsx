import type { Metadata } from "next";
import { Plus } from "lucide-react";

import { PageContent } from "@/components/layout/PageContent";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Diagnóstico e simplificação de processos e ferramentas digitais sob medida (automações, planilhas inteligentes, relatórios e pequenos sistemas) para pequenas empresas e profissionais.",
  alternates: { canonical: "/servicos" },
};

const SERVICES = [
  {
    number: "01",
    title: "Diagnóstico e simplificação de processos",
    text: "Analiso como sua empresa trabalha para identificar tarefas desnecessárias, processos manuais e ferramentas que não entregam o valor esperado. Também avalio os sistemas e aplicativos que você já utiliza, identificando oportunidades de substituí-los por alternativas mais simples, gratuitas ou econômicas. O objetivo é reduzir custos, eliminar complicações e aproveitar melhor os recursos disponíveis.",
    includesLabel: "O que inclui",
    includes: [
      "Identificação de tarefas repetitivas e gargalos operacionais",
      "Organização de processos, documentos e informações",
      "Análise de planilhas, sistemas e ferramentas utilizadas",
      "Identificação de ferramentas pagas subutilizadas",
      "Recomendação de alternativas gratuitas ou mais econômicas",
      "Identificação de oportunidades de automação e simplificação",
    ],
    whenLabel: "Quando faz sentido",
    when: [
      "Você perde tempo com tarefas manuais que poderiam ser simplificadas.",
      "Utiliza vários aplicativos, mas ainda enfrenta dificuldades para organizar o trabalho.",
      "Paga por ferramentas que utiliza pouco ou que oferecem mais recursos do que realmente precisa.",
      "Seus processos dependem de planilhas, controles manuais ou informações espalhadas.",
    ],
  },
  {
    number: "02",
    title: "Ferramentas e soluções digitais personalizadas",
    text: "Transformo necessidades do dia a dia em ferramentas práticas que facilitam o trabalho e reduzem tarefas manuais. Desenvolvo soluções sob medida, desde planilhas inteligentes até pequenos sistemas e aplicações, sempre considerando a realidade, o orçamento e a rotina de quem vai utilizá-las. A ideia não é criar sistemas complexos, mas entregar ferramentas úteis, simples de usar e que resolvam problemas reais.",
    includesLabel: "O que posso construir",
    includes: [
      "Pequenas aplicações e sistemas personalizados",
      "Automação de tarefas e processos",
      "Planilhas inteligentes e controles automatizados",
      "Geradores de relatórios e documentos",
      "Portais, manuais e ambientes de treinamento interno",
      "Ferramentas para substituir controles manuais e processos repetitivos",
    ],
    examples: [
      {
        label: "Painel de Gastos: relatório mensal automatizado",
        href: "/projetos/painel-de-gastos",
      },
      {
        label: "Portal de Tutoriais: biblioteca em vídeo e texto",
        href: "/projetos/portal-de-tutoriais",
      },
    ],
  },
];

const FAQ = [
  {
    q: "Para quem são os serviços?",
    a: "Para pequenas e médias empresas e para pessoas físicas que querem organizar processos e reduzir tarefas repetitivas.",
  },
  {
    q: "Preciso entender de tecnologia?",
    a: "Não. Você me explica como o trabalho é feito hoje, em linguagem do dia a dia, e eu cuido da parte técnica.",
  },
  {
    q: "Como funciona o primeiro contato?",
    a: "Pelo WhatsApp ou por e-mail. A conversa inicial é simples, direta e sem compromisso.",
  },
];

const labelClass =
  "text-xs font-semibold uppercase tracking-[0.18em] text-text-muted";

const DIAGNOSIS_MESSAGE =
  "Olá! Gostaria de conversar sobre um processo do meu negócio.";

export default function ServicosPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Serviços"
        title="Serviços"
        description="Duas frentes de trabalho para pequenos negócios e profissionais: entender o processo e construir a ferramenta certa para ele."
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Serviços" }]}
      />

      <PageContent wide>
        <ol>
          {SERVICES.map((service) => (
            <li
              key={service.number}
              className="border-t border-border py-10 first:border-t-0 first:pt-0 md:py-14"
            >
              <div className="grid gap-8 md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10">
                <span className="text-xs font-semibold tracking-[0.18em] text-accent-text md:pt-2">
                  {service.number}
                </span>

                <div>
                  <h2 className="font-heading text-2xl font-medium leading-tight tracking-tight text-text-primary md:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
                    {service.text}
                  </p>

                  {service.when && (
                    <>
                      <p className={`mt-8 ${labelClass}`}>
                        {service.whenLabel}
                      </p>
                      <ul className="mt-3 space-y-2 text-base text-text-secondary">
                        {service.when.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {service.examples && (
                    <>
                      <p className={`mt-8 ${labelClass}`}>Exemplos reais</p>
                      <ul className="mt-3 space-y-2">
                        {service.examples.map((example) => (
                          <li key={example.href}>
                            <a
                              href={example.href}
                              className="font-medium text-accent-text underline underline-offset-4"
                            >
                              {example.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                <div>
                  <p className={labelClass}>{service.includesLabel}</p>
                  <ul className="mt-4 divide-y divide-border border-y border-border">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="py-3 text-base text-text-primary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <section aria-labelledby="faq" className="mt-6 md:mt-10">
          <h2
            id="faq"
            className="font-heading text-2xl font-semibold tracking-tight text-text-primary md:text-3xl"
          >
            Perguntas frequentes
          </h2>

          <div className="mt-6 border-b border-border">
            {FAQ.map((item) => (
              <details key={item.q} className="group border-t border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium text-text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-text-muted transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-5 text-base leading-relaxed text-text-secondary">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
              Vamos conversar sobre o seu processo?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              Me conte como o trabalho é feito hoje e eu te digo se faz sentido
              e qual seria o primeiro passo.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <ButtonLink
              href={whatsappUrl(DIAGNOSIS_MESSAGE)}
              variant="whatsapp"
              size="lg"
              className="bg-brand-blue text-white hover:bg-blue-500"
            >
              Falar no WhatsApp
            </ButtonLink>
            <ButtonLink href="/contato" variant="ghost" size="lg">
              Ver contatos
            </ButtonLink>
          </div>
        </div>
      </PageContent>
    </PageShell>
  );
}
