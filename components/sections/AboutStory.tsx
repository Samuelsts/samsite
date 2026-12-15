import { ScrollStory } from "@/components/sections/ScrollStory";

// As 4 áreas da sua experiência (as mesmas do texto "Sobre" já publicado).
const EXPERIENCE = [
  "Suporte técnico.",
  "Sistemas ERP.",
  "Atendimento a clientes.",
  "Desenvolvimento de soluções digitais.",
];

/** Abertura da página /sobre (é o h1 da página). */
export function AboutStory() {
  return (
    <ScrollStory
      id="sobre-titulo"
      as="h1"
      eyebrow="Sobre a SAM Soluções Digitais"
      items={EXPERIENCE}
      listLabel="Minha experiência"
      finale={
        <>
          Foi dessa experiência que nasceu a{" "}
          <span className="sam-story__accent">SAM</span>.
        </>
      }
    />
  );
}
