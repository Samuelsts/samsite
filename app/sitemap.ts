import { MetadataRoute } from "next";

// Obrigatório com output: "export" (a rota é resolvida em build time).
export const dynamic = "force-static";

const BASE = "https://www.samlabs.com.br";

/**
 * lastModified FIXO por página (não usar new Date(): mudaria a cada build e
 * passaria uma "atualização" que não existiu). Ao alterar o conteúdo de uma
 * página, atualize a data dela aqui. Ao criar página nova, acrescente a linha.
 */
const PAGES: { path: string; lastModified: string; priority: number }[] = [
  { path: "", lastModified: "2026-11-27", priority: 1 },
  { path: "/servicos", lastModified: "2026-12-12", priority: 0.9 },
  { path: "/projetos", lastModified: "2026-11-27", priority: 0.8 },
  { path: "/projetos/auto-value", lastModified: "2026-11-27", priority: 0.7 },
  { path: "/projetos/painel-de-gastos", lastModified: "2026-11-27", priority: 0.7 },
  { path: "/projetos/portal-de-tutoriais", lastModified: "2026-11-27", priority: 0.7 },
  { path: "/tutoriais", lastModified: "2026-11-27", priority: 0.8 },
  { path: "/sobre", lastModified: "2026-12-01", priority: 0.7 },
  { path: "/contato", lastModified: "2026-11-27", priority: 0.6 },
  { path: "/privacidade", lastModified: "2026-10-20", priority: 0.3 },
  { path: "/politica-de-cookies", lastModified: "2026-10-20", priority: 0.3 }, // [CONFIRMAR] data real
  { path: "/termos-de-uso", lastModified: "2026-10-20", priority: 0.3 }, // [CONFIRMAR] data real
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: `${BASE}${page.path}`,
    lastModified: page.lastModified,
    priority: page.priority,
  }));
}
