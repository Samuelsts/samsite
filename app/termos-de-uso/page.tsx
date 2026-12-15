import type { Metadata } from "next";

import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Termos de Uso | SAM Soluções Digitais",
  description:
    "Termos de Uso da SAM Soluções Digitais para acesso e utilização do site.",
  alternates: { canonical: "/termos-de-uso" },
};

const sections = [
  {
    title: "1. Aceitação dos termos",
    body: "Ao acessar este site, você concorda com estes Termos de Uso. Se não concordar com alguma condição, recomendamos que não utilize o site.",
  },
  {
    title: "2. Uso do site",
    body: "O conteúdo deste site tem finalidade informativa e comercial. Você se compromete a utilizá-lo de forma lícita, sem tentar comprometer sua segurança, disponibilidade ou funcionamento.",
  },
  {
    title: "3. Propriedade intelectual",
    body: "Textos, marcas, elementos visuais, estrutura e demais conteúdos do site pertencem à SAM Soluções Digitais ou são utilizados com autorização. A reprodução sem autorização prévia não é permitida.",
  },
  {
    title: "4. Serviços e propostas",
    body: "Informações sobre serviços, projetos e soluções não constituem obrigação de contratação. Condições comerciais, prazos e entregas serão definidos em proposta específica, quando aplicável.",
  },
  {
    title: "5. Links externos",
    body: "O site pode conter links para plataformas externas, como redes sociais ou canais de atendimento. Não nos responsabilizamos por conteúdos, políticas ou práticas de terceiros.",
  },
  {
    title: "6. Alterações dos termos",
    body: "Estes Termos de Uso podem ser atualizados a qualquer momento. A versão vigente será publicada nesta página.",
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      updated="18 de junho de 2026"
      sections={sections}
    />
  );
}
