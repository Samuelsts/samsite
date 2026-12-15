import { Logo } from "@/components/ui/Logo";

import "./about-story.css";

type ScrollStoryProps = {
  /** id do título (usado em aria-labelledby). Único na página. */
  id: string;
  /** Texto pequeno no topo da cena. */
  eyebrow: string;
  /** h1 se a cena abre a página; h2 se vier depois de outro título principal. */
  as?: "h1" | "h2";
  /** Frases que surgem uma a uma (use 4). */
  items: string[];
  /** Frase final (pode ter destaque). */
  finale: React.ReactNode;
  /** Texto abaixo do logo, na faixa clara que sobe no fim. */
  tagline?: string;
  /** Rótulo da lista para leitores de tela. */
  listLabel: string;
  /** Altura da cena (rolagem fixa). Menor = sequência mais curta. Padrão: 500vh. */
  length?: string;
};

// Janela (em % da rolagem da cena) em que cada frase aparece.
const range = (start: number) =>
  ({ "--s": `${start}%`, "--e": `${start + 8}%` }) as React.CSSProperties;

/**
 * Cena de rolagem: frases que surgem conforme o usuário rola e uma faixa clara
 * que sobe e vira o fundo da seção seguinte. CSS puro (ver about-story.css).
 * Sem suporte ou com "reduzir movimento", tudo aparece como uma seção escura comum.
 * Todo o texto está no HTML (buscadores e leitores de tela leem normalmente).
 */
export function ScrollStory({
  id,
  eyebrow,
  as: Heading = "h2",
  items,
  finale,
  tagline = "Tecnologia aplicada ao crescimento do seu negócio.",
  listLabel,
  length,
}: ScrollStoryProps) {
  return (
    <section
      data-surface="inverse"
      aria-labelledby={id}
      className="sam-story"
      style={length ? ({ "--story-h": length } as React.CSSProperties) : undefined}
    >
      <div className="sam-story__stage">
        <Heading id={id} className="sam-story__eyebrow">
          {eyebrow}
        </Heading>

        <ol className="sam-story__list" aria-label={listLabel}>
          {items.map((item, index) => (
            <li
              key={item}
              className="sam-story__item"
              style={range(4 + index * 10)}
            >
              {item}
            </li>
          ))}
        </ol>

        <p className="sam-story__finale">{finale}</p>

        {/* Dica de rolagem: some assim que o usuário começa a rolar */}
        <div className="sam-story__hint" aria-hidden="true">
          <span>Role para continuar</span>
          <i />
        </div>

        {/* Faixa clara: decorativa (o conteúdo real vem na seção seguinte) */}
        <div className="sam-story__panel" data-surface="light" aria-hidden="true">
          <div className="sam-story__panel-inner">
            <Logo decorative className="h-8 md:h-12" />
            <p>{tagline}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
