import type { ComponentType } from "react";
import { ArrowRight } from "lucide-react";

import {
  DiagnosisIcon,
  SolutionIcon,
  TuneIcon,
} from "@/components/sections/HowIWorkIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { whatsappUrl } from "@/lib/site";

import "./how-i-work.css";

/*
  Seção única: "Como eu trabalho" + as duas áreas de atuação + convite ao diagnóstico.
  [A CONFIRMAR] Os textos dos passos descrevem o PROCESSO e foram propostos pelo
  consultor: ajuste para refletir como você realmente trabalha (ex.: o
  "acompanhamento" do passo 3). As listas vêm das duas áreas do seu briefing.
*/
type Step = {
  number: string;
  title: string;
  text: string;
  items?: string[];
  Visual: ComponentType;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Conversa e diagnóstico",
    text: "Você me conta como trabalha hoje. Analiso seus processos, identifico tarefas repetitivas, retrabalho e ferramentas pagas que podem ser substituídas por alternativas mais econômicas.",
    items: [
      "Tarefas repetitivas e processos manuais",
      "Processos, documentos e planilhas",
      "Ferramentas pagas e alternativas mais baratas",
      "Oportunidades de simplificação e automação",
    ],
    Visual: DiagnosisIcon,
  },
  {
    number: "02",
    title: "Desenho e entrega da solução",
    text: "Defino a solução mais simples que resolve o problema e entrego pronta para usar.",
    items: [
      "Planilhas inteligentes",
      "Automação de tarefas",
      "Geradores de relatórios",
      "Pequenos sistemas e aplicações",
      "Portais, manuais e ambientes de treinamento",
    ],
    Visual: SolutionIcon,
  },
  {
    number: "03",
    title: "Ajustes e acompanhamento",
    text: "Depois da entrega, ajusto o que for preciso para a ferramenta se encaixar de verdade na sua rotina.",
    Visual: TuneIcon,
  },
];

const DIAGNOSIS_MESSAGE =
  "Olá! Gostaria de solicitar um diagnóstico de um processo do meu negócio.";

export function HowIWork() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-titulo"
      className="scroll-mt-16 border-t border-border bg-surface py-20 md:py-28"
    >
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
          Como eu trabalho
        </p>

        {/* Dois tons, como na referência: a 2ª frase em cinza */}
        <h2
          id="como-titulo"
          className="mx-auto mt-5 max-w-3xl text-center font-heading text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl"
        >
          <span className="block">Do problema à ferramenta,</span>
          <span className="block text-text-muted">em três passos.</span>
        </h2>

        <ol className="mt-14 md:mt-20">
          {STEPS.map(({ number, title, text, items, Visual }) => (
            <li
              key={number}
              className="sam-step group relative border-t border-border py-10 md:py-12"
            >
              {/* Celular: número e ícone na 1ª linha, texto embaixo (largura toda).
                  Desktop: número | texto | ícone. */}
              <div className="sam-step__inner grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-5 md:grid-cols-[3.5rem_minmax(0,1fr)_7rem] md:gap-x-8">
                <span className="col-start-1 row-start-1 pt-1 text-xs font-semibold tracking-[0.18em] text-accent-text md:pt-2">
                  {number}
                </span>

                {/* Ícone animado do contexto (decorativo) */}
                <div
                  aria-hidden="true"
                  className="col-start-2 row-start-1 h-16 w-16 text-text-primary transition-transform duration-500 group-hover:scale-105 md:col-start-3 md:h-28 md:w-28"
                >
                  <Visual />
                </div>

                <div className="col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1">
                  <h3 className="font-heading text-2xl font-medium leading-tight tracking-tight text-text-primary md:text-4xl">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
                    {text}
                  </p>

                  {items && (
                    <ul className="mt-5 flex max-w-xl flex-col gap-1.5 text-sm text-text-muted">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="before:mr-2 before:text-accent-text before:content-['–']"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-center md:justify-between md:gap-16">
          <div className="max-w-2xl">
            <h3 className="font-heading text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
              Não sabe por onde começar?
            </h3>
            <p className="mt-3 text-base leading-relaxed text-text-secondary md:text-lg">
              Podemos mapear um processo simples do seu negócio e encontrar uma
              solução prática para reduzir retrabalho, organizar dados ou
              melhorar seu atendimento.
            </p>
          </div>

          <ButtonLink
            href={whatsappUrl(DIAGNOSIS_MESSAGE)}
            variant="primary"
            size="lg"
            className="group/cta shrink-0"
          >
            Solicitar diagnóstico
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover/cta:translate-x-1"
            />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
