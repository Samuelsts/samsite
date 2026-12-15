import { Code, Sparkles, type LucideIcon } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { ICON_PATHS, type IconKey } from "@/lib/tool-icons";

import "./tools-marquee.css";

/*
  Só entram ferramentas que você realmente usa. Para acrescentar uma:
  - com ícone de marca: adicione a chave em lib/tool-icons.ts e use { name, brand }
  - sem ícone de marca: use um ícone genérico do lucide-react ({ name, Icon })
*/
type Tool = { name: string } & ({ brand: IconKey } | { Icon: LucideIcon });

const TOOLS: Tool[] = [
  { name: "Google Sheets", brand: "googlesheets" },
  { name: "Apps Script", brand: "googleappsscript" },
  { name: "Next.js", brand: "nextdotjs" },
  { name: "React", brand: "react" },
  { name: "TypeScript", brand: "typescript" },
  { name: "Tailwind CSS", brand: "tailwindcss" },
  { name: "Node.js", brand: "nodedotjs" },
  { name: "Cloudflare", brand: "cloudflare" },
  { name: "Git", brand: "git" },
  { name: "GitHub", brand: "github" },
  { name: "VS Code", Icon: Code },
  { name: "Notion", brand: "notion" },
  { name: "Linux", brand: "linux" },
  { name: "Windows", brand: "windows" },
  { name: "IA", Icon: Sparkles },
];

function ToolItem({ tool }: { tool: Tool }) {
  return (
    <li className="sam-tool">
      {"brand" in tool ? (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={ICON_PATHS[tool.brand]} />
        </svg>
      ) : (
        <tool.Icon aria-hidden="true" strokeWidth={1.75} />
      )}
      {tool.name}
    </li>
  );
}

/** Faixa de ferramentas (sempre escura). Usada na home e em /sobre. */
export function ToolsMarquee() {
  return (
    <section
      aria-label="Ferramentas com que trabalho"
      data-surface="inverse"
      className="border-t border-border py-8"
    >
      <Container>
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
          Ferramentas com que trabalho
        </p>
      </Container>

      <div className="sam-marquee">
        <ul className="sam-marquee__track">
          {TOOLS.map((tool) => (
            <ToolItem key={tool.name} tool={tool} />
          ))}
        </ul>
        {/* Cópia para o loop contínuo (escondida de leitores de tela) */}
        <ul className="sam-marquee__track" aria-hidden="true">
          {TOOLS.map((tool) => (
            <ToolItem key={tool.name} tool={tool} />
          ))}
        </ul>
      </div>
    </section>
  );
}
