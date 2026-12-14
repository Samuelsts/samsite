import { ScrollStory } from "@/components/sections/ScrollStory";

/*
  [A CONFIRMAR] Frases do que você faz, derivadas das duas áreas do briefing:
  - Diagnóstico e simplificação de processos (tarefas repetitivas, processos e
    documentos, planilhas e ferramentas, oportunidades de automação)
  - Ferramentas e soluções digitais personalizadas (sistemas, automação,
    planilhas inteligentes, relatórios, portais)
  Mantenha frases curtas e que você sustenta. Use 4.
*/
const WHAT_I_DO = [
  "Mapear tarefas repetitivas.",
  "Organizar processos e documentos.",
  "Automatizar o que é manual.",
  "Criar ferramentas sob medida.",
];

/** Cena logo abaixo do hero da home (h2: o h1 é o do hero). */
export function HomeStory() {
  return (
    <ScrollStory
      id="o-que-eu-faco"
      eyebrow="O que eu faço"
      items={WHAT_I_DO}
      listLabel="O que eu faço"
      length="440vh"
      finale={
        <>
          É isso que a <span className="sam-story__accent">SAM</span> faz.
        </>
      }
    />
  );
}
