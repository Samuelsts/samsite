import type { Metadata } from "next";

import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Política de Cookies | SAM Soluções Digitais",
  description:
    "Saiba quais cookies o site da SAM Soluções Digitais usa, para que servem e como controlá-los.",
  alternates: { canonical: "/politica-de-cookies" },
};

const sections = [
  {
    title: "O que são cookies",
    body: "Cookies são pequenos arquivos que o site grava no seu navegador. Eles podem lembrar preferências ou ajudar a medir como o site é usado.",
  },
  {
    title: "Quais usamos",
    body: "O site não cria cookies próprios para funcionar. Os únicos cookies são os do Google Analytics, que só são criados se você aceitar no banner:\n\n• _ga: identifica um visitante de forma anônima, para contar visitas e páginas vistas.\n\n• _ga_*: mantém o estado da sessão de medição do Google Analytics.\n\nA duração desses cookies é definida pelo Google. Sua escolha sobre cookies fica registrada no armazenamento local do navegador (localStorage), que não é enviado a nenhum servidor.",
  },
  {
    title: "Como controlar",
    body: "Mude sua escolha a qualquer momento em Preferências de cookies, no rodapé do site. Ao recusar, apagamos os cookies do Google Analytics que o site consegue remover.\n\n• Bloqueie ou apague cookies nas configurações do seu navegador.\n\n• Se preferir, use o complemento de desativação do Google Analytics, disponível em tools.google.com/dlpage/gaoptout.",
  },
  {
    title: "Mais informações",
    body: "Mais informações sobre o tratamento de dados estão na Política de Privacidade (/privacidade).",
  },
];

export default function PoliticaCookies() {
  return (
    <LegalPage
      title="Política de Cookies"
      updated="17 de outubro de 2026"
      sections={sections}
    />
  );
}
