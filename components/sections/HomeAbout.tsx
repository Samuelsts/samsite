import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Sobre (versão curta da home), centralizado. A versão completa fica em /sobre. */
export function HomeAbout() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-home-titulo"
      className="bg-surface py-20 md:py-28"
    >
      <Container className="max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
          Sobre
        </p>

        <h2
          id="sobre-home-titulo"
          className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl"
        >
          Tecnologia sem complicação, pensada para negócios reais.
        </h2>

        <div className="mt-6 space-y-5 text-base leading-relaxed text-text-secondary md:text-lg">
          <p>
            A SAM nasceu para ajudar pequenos negócios a organizarem processos,
            reduzirem retrabalho e usarem tecnologia de forma mais prática,
            clara e acessível.
          </p>
          <p>
            Sou Samuel Santos e atuo como profissional autônomo, sob o nome SAM
            Soluções Digitais.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/sobre" variant="ghost" size="lg">
            Conhecer a SAM
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
