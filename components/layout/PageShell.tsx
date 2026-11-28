import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

/**
 * Estrutura comum das páginas internas: link "pular para o conteúdo",
 * cabeçalho, <main id="conteudo"> e rodapé.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-btn focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-text-primary"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">{children}</main>

      <Footer />
    </>
  );
}
