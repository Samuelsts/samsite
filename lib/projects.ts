/**
 * Projetos do portfólio. Fonte ÚNICA para a home (prévia), /projetos e
 * /projetos/[slug]. Só entra aqui o que é verdadeiro e você pode sustentar:
 * não invente clientes, números nem resultados.
 *
/*
 * ───── TAMANHO IDEAL DAS IMAGENS DOS PROJETOS (pasta public/projects) ─────
 * Os cartões recortam a imagem (object-cover). Para nada importante ser cortado,
 * exporte cada print neste tamanho (já em 2x, para telas nítidas):
 *
 *   1º projeto (cartão grande, tela larga) ..... 1600 x 880 px  (aprox. 16:9)  exibido ~760 x 416
 *   2º projeto (cartão vertical, ex.: celular) . 1100 x 1250 px (aprox. 7:8)   exibido ~368 x 416
 *   3º, 4º e 5º (cartões pequenos) ............. 1300 x 900 px  (aprox. 3:2)   exibido ~368 x 256
 *   (a ordem se repete a cada 5 projetos)
 *
 * Dicas: assunto principal no CENTRO e ~10% de margem nas bordas (podem ser cortadas);
 * formato .webp, qualidade 80-85, até ~200 KB; sempre com dados fictícios.
 * Se o recorte pegar a parte errada, use `imagePosition` (ex.: "top", "left center").
 */
export type Project = {
  slug: string;
  number: string;
  title: string;
  /** Título da aba/Google (o sufixo " | SAM Soluções Digitais" é automático). */
  metaTitle: string;
  category: string;
  /** Resumo curto (cartões e descrição da página). */
  summary: string;
  image: string;
  imageAlt: string;
  /** object-position do recorte da imagem (ex.: "top"). Padrão: centro. */
  imagePosition?: string;
  origin: string;
  /** Opcional: só preencha se for um fato (ex.: "Finalizado", "No ar"). */
  status?: string;
  sections: { title: string; body: string }[];
  features: string[];
  tech: string[];
  links?: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "auto-value",
    number: "01",
    title: "Auto Value",
    metaTitle: "Auto Value: controle de custo-benefício de um veículo",
    category: "Sistema sob demanda",
    summary:
      "Sistema de gestão veicular que centraliza custos, receitas, quilometragem e manutenção para avaliar a rentabilidade real do veículo.",
    image: "/projects/autovalue.webp",
    imageAlt: "Tela do sistema Auto Value",
    origin: "Projeto próprio · uso interno",
    status: "Finalizado e em uso",
    sections: [
      {
        title: "O problema",
        body: "Eu queria saber se a minha moto estava se pagando. Combustível, peças e manutenção são gastos que se espalham, e os ganhos que o veículo gera, como a renda extra, ficam em outro lugar. Sem juntar tudo, não dá para enxergar o custo-benefício real.",
      },
      {
        title: "A solução",
        body: "O Auto Value reúne, em um só sistema, os custos e os ganhos ligados ao veículo. Eu lanço ali o combustível, as peças e a manutenção, e também os ganhos e a renda extra, e o sistema mostra se o veículo está se pagando.",
      },
    ],
    features: [
      "Lançar combustível, peças e manutenção",
      "Registrar ganhos e renda extra do veículo",
      "Acompanhar a quilometragem",
      "Avaliar a rentabilidade real do veículo",
    ],
    tech: ["Next.js"],
    links: [
      {
        label: "Ver o código no GitHub",
        href: "https://github.com/Samuelsts/autovalue",
      },
    ],
  },
  {
    slug: "painel-de-gastos",
    number: "02",
    title: "Painel de Gastos",
    metaTitle: "Painel de Gastos: relatório mensal automatizado",
    category: "Automação e relatórios",
    summary:
      "Controle automatizado para registrar deslocamentos, calcular saldo e organizar a prestação de contas mensal.",
    image: "/projects/appscript.webp",
    imageAlt: "Tela do Painel de Gastos",
    origin: "Projeto próprio · ferramenta pessoal",
    status: "Finalizado",
    sections: [
      {
        title: "O problema",
        body: "Todo mês eu precisava preparar e enviar uma planilha de gastos de transporte, para prestação de contas. O processo era manual: registrar os deslocamentos, calcular o saldo e montar a planilha antes de enviar.",
      },
      {
        title: "A solução",
        body: "Transformei o processo em um pequeno programa. Ele alimenta a planilha e faz o envio, então o relatório mensal deixa de ser uma tarefa manual. É um exemplo direto do tipo de trabalho que faço: pegar uma tarefa repetitiva e entregar uma ferramenta que a resolve.",
      },
    ],
    features: [
      "Registrar deslocamentos",
      "Calcular o saldo automaticamente",
      "Alimentar a planilha de prestação de contas",
      "Enviar a planilha",
    ],
    tech: ["Google Sheets", "Apps Script"],
  },
  {
    slug: "portal-de-tutoriais",
    number: "03",
    title: "Portal de Tutoriais",
    metaTitle: "Portal de Tutoriais: biblioteca em vídeo e texto",
    category: "Tutoriais",
    summary:
      "Biblioteca independente de tutoriais em vídeo, com passo a passo escrito, para o sistema Clinic All.",
    image: "/projects/tutorial.webp",
    imageAlt: "Tela do Portal de Tutoriais",
    origin: "Projeto próprio · site independente",
    status: "No ar",
    sections: [
      {
        title: "O que é",
        body: "Uma biblioteca independente de tutoriais em vídeo, com passo a passo escrito, para o sistema Clinic All, nas versões Web e Desktop. Não é um canal oficial e não é mantida pelo fabricante do sistema.",
      },
      {
        title: "Como funciona",
        body: "Cada tutorial trata de um assunto, com vídeo, passo a passo, dicas e perguntas frequentes. Os vídeos só carregam quando você clica em reproduzir, o que evita contato com serviços externos antes da sua escolha.",
      },
    ],
    features: [
      "Tutoriais curtos, um assunto por vez",
      "Passo a passo escrito junto de cada vídeo",
      "Dicas e perguntas frequentes em cada tutorial",
      "Organização por versão (Web e Desktop) e por área",
    ],
    tech: ["Next.js", "Tailwind CSS"],
    links: [
      { label: "Acessar o portal", href: "https://help.samlabs.com.br" },
      { label: "Ver os tutoriais por área", href: "/tutoriais" },
    ],
  },

  {
    slug: "bot-de-promocoes",
    number: "04",
    title: "Bot de Promoções",
    metaTitle:
      "Bot de Promoções no Telegram: monitoramento inteligente de ofertas",
    category: "Automação e bots",
    summary:
      "Bot de monitoramento de promoções no Telegram que identifica produtos de interesse, analisa preços e links e envia alertas personalizados com base em critérios definidos.",
    image: "/projects/bot-telegram.webp",
    imageAlt: "Ilustração de um bot do Telegram enviando alertas de promoções",
    origin: "Projeto próprio · uso pessoal",
    status: "Finalizado e em uso",
    sections: [
      {
        title: "O problema",
        body: "Eu participava de vários grupos e canais de promoções no Telegram, mas acabava perdendo boas ofertas em meio ao grande volume de mensagens. Muitas vezes, quando encontrava um produto interessante, a promoção já havia terminado. Acompanhar manualmente todos esses grupos também consumia tempo e dificultava encontrar ofertas específicas.",
      },
      {
        title: "A solução",
        body: "Criei um bot que monitora automaticamente os grupos e canais de promoções dos quais participo. Configurei uma lista de produtos de interesse e faixas de preço para cada busca. O sistema identifica produtos mesmo com variações nos nomes, extrai os preços das mensagens e também analisa os links das ofertas. Quando encontra uma promoção que corresponde aos critérios definidos, envia um alerta diretamente para mim, permitindo acompanhar apenas as oportunidades relevantes.",
      },
    ],
    features: [
      "Monitorar automaticamente grupos e canais do Telegram",
      "Identificar produtos por nomes e variações",
      "Extrair preços automaticamente das mensagens",
      "Analisar links de produtos e ofertas",
      "Definir produtos de interesse e faixas de preço",
      "Receber alertas personalizados diretamente no Telegram",
    ],
    tech: ["Python", "Telegram"],
    links: [
      {
        label: "Ver o código no GitHub",
        href: "https://github.com/Samuelsts/telegram-offer-bot",
      },
    ],
  },
  {
    slug: "projetos-no-notion",
    number: "05",
    title: "Projetos no Notion",
    metaTitle: "Projetos no Notion: ferramentas de organização e produtividade",
    category: "Organização e produtividade",
    summary:
      "Coleção de ferramentas e sistemas de produtividade desenvolvidos no Notion para organizar estudos, planejar compras, definir prioridades e facilitar tarefas do dia a dia.",
    image: "/projects/notion.webp",
    imageAlt: "Ilustração de páginas e bancos de dados organizados no Notion",
    origin: "Projetos próprios",
    sections: [
      {
        title: "A proposta",
        body: "Ao utilizar o Notion no dia a dia, comecei a desenvolver ferramentas para resolver necessidades práticas de organização e produtividade. Em vez de utilizar a plataforma apenas para anotações, explorei seus bancos de dados, relações, fórmulas e visualizações para criar sistemas que facilitam diferentes atividades, desde a organização dos estudos até o planejamento de compras.",
      },
      {
        title: "As soluções",
        body: "Os projetos possuem finalidades diferentes, mas compartilham o mesmo objetivo: transformar informações e tarefas em sistemas simples de organizar e acompanhar. Entre eles estão ferramentas para ajudar estudantes a montar cronogramas de estudo e acompanhar seu planejamento, além do Buylog – Seu Diário de Compras Prioritárias, um sistema de planejamento de compras que permite organizar produtos por prioridade, acompanhar necessidades e tomar decisões de compra com mais consciência.",
      },
    ],
    features: [
      "Organizar cronogramas e calendários de estudo",
      "Planejar e acompanhar prioridades de compra",
      "Criar listas e sistemas personalizados de organização",
      "Estruturar informações utilizando bancos de dados",
      "Automatizar cálculos e acompanhamentos com fórmulas",
    ],
    tech: ["Notion"],
    links: [
      {
        label: "Conhecer o Buylog no Notion",
        href: "https://app.notion.com/profile/templates/form/published/e01be0f6-db72-4a0c-ad0d-9245a27b9ffc",
      },
    ],
  },
];

export function getProject(slug: string): Project {
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    throw new Error(`Projeto não encontrado: ${slug}`);
  }

  return project;
}
