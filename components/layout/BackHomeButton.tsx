import { ArrowLeft } from "lucide-react";
import Link from "next/link";

/** Botão fixo (canto inferior esquerdo) das páginas internas: volta para a home. */
export function BackHomeButton() {
  return (
    <Link
      href="/"
      data-surface="inverse"
      aria-label="Voltar para a página inicial"
      className="group fixed bottom-5 left-5 z-50 inline-flex h-11 items-center gap-2 rounded-full border border-border-strong px-4 text-sm font-semibold text-text-primary shadow-lg transition-all duration-300 hover:border-brand-blue hover:text-accent-text"
    >
      <ArrowLeft
        size={16}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-x-0.5"
      />
      <span className="hidden sm:inline">Voltar para a home</span>
      <span className="sm:hidden">Home</span>
    </Link>
  );
}
