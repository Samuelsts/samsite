import { BackHomeButton } from "@/components/layout/BackHomeButton";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

/**
 * Estrutura comum das páginas internas: cabeçalho, <main id="conteudo">,
 * botão fixo "Voltar para a home" e rodapé.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />

      <main id="conteudo">{children}</main>

      <BackHomeButton />

      <Footer />
    </>
  );
}
