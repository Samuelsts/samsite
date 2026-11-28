import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import Link from "next/link";

import { PageContent } from "@/components/layout/PageContent";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { SITE, SOCIAL_LINKS, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a SAM pelo WhatsApp ou por e-mail para conversar sobre automação de processos e ferramentas sob medida.",
  alternates: { canonical: "/contato" },
};

// O que enviar para agilizar o diagnóstico.
const TO_SEND = [
  "O que você faz hoje e quem faz (de forma resumida).",
  "Onde você perde mais tempo: tarefas repetidas, conferências, digitação duplicada.",
  "Quais ferramentas já usa: planilhas, sistema, e-mail, WhatsApp.",
  "Se possível, um exemplo do processo atual, como uma planilha ou relatório, sem dados pessoais ou sigilosos.",
];

export default function ContatoPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Contato"
        title="Vamos conversar sobre o seu caso?"
        description="Me conte o que você precisa organizar, automatizar ou melhorar. A conversa inicial é simples, direta e sem compromisso."
        breadcrumbs={[{ label: "Início", href: "/" }, { label: "Contato" }]}
      />

      <PageContent wide>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <section aria-labelledby="canais">
            <h2
              id="canais"
              className="font-heading text-2xl font-semibold tracking-tight text-text-primary"
            >
              Fale comigo
            </h2>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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

            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary">
              Eu analiso o que você enviar e respondo dizendo se faz sentido
              trabalharmos juntos e qual seria o primeiro passo.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted">
              Não envie dados pessoais ou sigilosos de clientes ou pacientes. Veja
              como tratamos as informações na{" "}
              <Link
                href="/privacidade"
                className="font-medium text-accent-text underline underline-offset-4"
              >
                Política de Privacidade
              </Link>
              .
            </p>

            <h3 className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">
              Redes
            </h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <aside
            aria-labelledby="enviar"
            className="rounded-card border border-border bg-surface-alt p-6 md:p-8"
          >
            <h2
              id="enviar"
              className="font-heading text-xl font-semibold text-text-primary"
            >
              O que enviar para agilizar
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Quanto mais claro o contexto, mais rápido o diagnóstico.
            </p>

            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-text-secondary">
              {TO_SEND.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </PageContent>
    </PageShell>
  );
}
