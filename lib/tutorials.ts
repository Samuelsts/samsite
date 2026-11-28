/**
 * Lista curada dos tutoriais do help.samlabs.com.br exibida em /tutoriais.
 * Dados (título, duração, nível) copiados da biblioteca em 27/11/2026.
 * MANUTENÇÃO: ao publicar um tutorial novo no help., acrescente uma linha aqui
 * e atualize HUB_UPDATED. Não escreva a quantidade total em lugar nenhum do site.
 */
export const HELP_URL = "https://help.samlabs.com.br";
export const HUB_UPDATED = "novembro de 2026";

export type Level = "Básico" | "Intermediário" | "Avançado";

export type Tutorial = {
  title: string;
  slug: string;
  minutes: number;
  level: Level;
};

export const tutorialUrl = (slug: string) => `${HELP_URL}/tutorial/${slug}`;

// [A CONFIRMAR] ordem sugerida para configurar o sistema do zero.
export const START_PATH: Tutorial[] = [
  { title: "Como acessar o sistema", slug: "como-acessar-o-sistema-web", minutes: 2, level: "Básico" },
  { title: "Como cadastrar usuários", slug: "como-cadastrar-usuarios-web", minutes: 3, level: "Básico" },
  { title: "Como cadastrar médicos e profissionais", slug: "como-cadastrar-medicos-e-profissionais-web", minutes: 3, level: "Básico" },
  { title: "Como cadastrar procedimento", slug: "como-cadastrar-procedimento-web", minutes: 2, level: "Intermediário" },
  { title: "Abertura de agenda dos profissionais", slug: "abertura-de-agenda-dos-profissionais-web", minutes: 4, level: "Intermediário" },
  { title: "Como cadastrar um paciente", slug: "como-cadastrar-um-paciente-web", minutes: 4, level: "Básico" },
];

export const DAILY: Tutorial[] = [
  { title: "Como registrar atendimentos no particular", slug: "como-registrar-atendimento-no-particular-web", minutes: 5, level: "Intermediário" },
  { title: "Como registrar atendimentos dos convênios", slug: "como-registrar-atendimento-dos-convenios-web", minutes: 6, level: "Intermediário" },
  { title: "Como consultar agenda e marcações", slug: "como-consultar-agenda-e-marcacoes-web", minutes: 8, level: "Intermediário" },
  { title: "Evoluções e agenda profissional", slug: "evolucoes-e-agenda-profissional-web", minutes: 7, level: "Básico" },
];

export const MANAGEMENT: Tutorial[] = [
  { title: "Perfil, permissões e restrições", slug: "perfil-permissoes-acesso-restricoes-bloqueio-web", minutes: 3, level: "Intermediário" },
  { title: "Como alterar o valor de um procedimento", slug: "como-alterar-valor-procedimento-web", minutes: 2, level: "Intermediário" },
  { title: "Honorários (participação/repasse) dos profissionais", slug: "como-cadastrar-e-configurar-participacao-honorarios-dos-profissionais-web", minutes: 4, level: "Intermediário" },
  { title: "Como gerar e consultar relatórios de atendimento", slug: "como-gerar-e-consultar-relatorios-de-atendimento-web", minutes: 4, level: "Básico" },
  { title: "Como realizar o faturamento dos convênios (geração de XML)", slug: "como-realizar-o-faturamento-de-convenios-web", minutes: 8, level: "Intermediário" },
  { title: "Módulo Financeiro", slug: "modulo-financeiro-web", minutes: 17, level: "Avançado" },
];

export const DESKTOP: Tutorial[] = [
  { title: "Como cadastrar paciente", slug: "como-cadastrar-paciente", minutes: 1, level: "Básico" },
  { title: "Como cadastrar usuário", slug: "como-cadastrar-usuario", minutes: 5, level: "Básico" },
  { title: "Como cadastrar procedimento", slug: "como-cadastrar-procedimento", minutes: 1, level: "Intermediário" },
];
