/*
  Ícones de traço fino, um por passo (viewBox 96). Estáticos por padrão; as animações
  (desenho ao entrar na tela + movimentos contínuos) estão em how-i-work.css.
  Cor: currentColor (herda do texto) e acento azul nos elementos que se movem.
*/
const base = {
  viewBox: "0 0 96 96",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "sam-ico h-full w-full",
};

/** 1 · Diagnóstico: documento varrido por uma barra de leitura; linhas repetidas se destacam. */
export function DiagnosisIcon() {
  return (
    <svg {...base}>
      <path
        className="sam-draw"
        pathLength={1}
        d="M26 10h30l16 16v52a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z"
      />
      <path className="sam-draw" pathLength={1} d="M56 10v16h16" />
      <path className="sam-draw" pathLength={1} d="M30 38h32" />
      <path className="sam-draw sam-hl" style={{ animationDelay: "1s" }} pathLength={1} d="M30 50h24" />
      <path className="sam-draw" pathLength={1} d="M30 62h30" />
      <path className="sam-draw sam-hl" style={{ animationDelay: "2.4s" }} pathLength={1} d="M30 74h18" />
      <rect
        className="sam-scan fill-accent-text"
        x="24"
        y="31"
        width="48"
        height="3"
        rx="1.5"
        stroke="none"
        opacity="0.35"
      />
    </svg>
  );
}

/** 2 · Solução: planilha → engrenagem → relatório (fluxo vertical), com um ponto descendo o caminho. */
export function SolutionIcon() {
  return (
    <svg {...base}>
      <rect className="sam-draw" pathLength={1} x="28" y="4" width="40" height="24" rx="3" />
      <path className="sam-draw" pathLength={1} d="M35 13h22M35 20h12" />
      <g className="sam-spin">
        <circle cx="48" cy="48" r="6" />
        <path d="M57.0 48.0L60.5 48.0M54.4 54.4L56.8 56.8M48.0 57.0L48.0 60.5M41.6 54.4L39.2 56.8M39.0 48.0L35.5 48.0M41.6 41.6L39.2 39.2M48.0 39.0L48.0 35.5M54.4 41.6L56.8 39.2" />
      </g>
      <rect className="sam-draw" pathLength={1} x="28" y="68" width="40" height="24" rx="3" />
      <path className="sam-draw" pathLength={1} d="M37 86v-6M48 86v-12M59 86v-8" />
      <path className="sam-draw" pathLength={1} d="M48 28v7M48 61v7" />
      <circle className="sam-travel fill-accent-text" cx="48" cy="30" r="2.5" stroke="none" />
    </svg>
  );
}

/** 3 · Ajustes: controles que se acertam até aparecer um "ok". */
export function TuneIcon() {
  return (
    <svg {...base}>
      <path className="sam-draw" pathLength={1} d="M12 38h72" />
      <path className="sam-draw" pathLength={1} d="M12 66h72" />
      <circle className="sam-knob-a fill-surface" cx="36" cy="38" r="6" />
      <circle className="sam-knob-b fill-surface" cx="60" cy="66" r="6" />
      <g className="sam-badge stroke-accent-text">
        <circle cx="76" cy="16" r="9" />
        <path d="M71.5 16l3.5 3.5 6-7" />
      </g>
    </svg>
  );
}
