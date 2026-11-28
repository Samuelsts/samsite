import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type PageContentProps = {
  children: React.ReactNode;
  /** Largura de leitura (padrão) ou larga, para grades e listas. */
  wide?: boolean;
  className?: string;
};

/** Área de leitura clara (segue o tema; hoje travado em claro). */
export function PageContent({ children, wide = false, className }: PageContentProps) {
  return (
    <div className="bg-surface py-12 md:py-16">
      <Container className={cn(wide ? "max-w-6xl" : "max-w-3xl", className)}>
        {children}
      </Container>
    </div>
  );
}
