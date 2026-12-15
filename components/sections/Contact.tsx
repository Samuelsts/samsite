import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SITE, SOCIAL_LINKS, whatsappUrl } from "@/lib/site";

/** Fecho da home. Contatos e redes vêm de lib/site.ts (um lugar só). */
export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="scroll-mt-16 border-t border-border bg-surface py-20 md:py-28"
    >
      <Container>
        <div className="grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
          <div>
            {/* Dois tons, como nas outras seções */}
            <h2
              id="contato-titulo"
              className="font-heading text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-5xl"
            >
              <span className="inline">Vamos transformar uma ideia</span>
              <span className="text-text-muted"> em solução prática?</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
              Me conte o que você precisa organizar, automatizar ou melhorar no
              seu negócio. A conversa inicial é simples, direta e sem
              compromisso.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappUrl()} variant="primary" size="lg">
                <MessageCircle size={18} aria-hidden="true" />
                Chamar no WhatsApp
              </ButtonLink>

              {/* Só aparece quando SITE.email tiver um endereço real */}
              {SITE.email && (
                <ButtonLink
                  href={`mailto:${SITE.email}`}
                  variant="ghost"
                  size="lg"
                >
                  <Mail size={18} aria-hidden="true" />
                  Enviar e-mail
                </ButtonLink>
              )}
            </div>

            <p className="mt-8 max-w-xl text-sm leading-relaxed text-text-muted">
              Se puder, envie o contexto do seu problema e um exemplo do
              processo atual. Isso acelera o diagnóstico.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">
              Redes
            </p>

            <ul className="mt-4 divide-y divide-border border-y border-border">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-base font-medium text-text-primary transition-colors hover:text-accent-text"
                  >
                    <span className="flex items-center gap-3">
                      <Image
                        src={social.icon}
                        alt=""
                        aria-hidden="true"
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px] opacity-70 transition-opacity group-hover:opacity-100"
                      />
                      {social.label}
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="text-text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
