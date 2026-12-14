"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import "./reveal.css";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Atraso em ms (use para escalonar itens que entram juntos). */
  delay?: number;
  as?: "div" | "li";
};

/**
 * Faz o conteúdo aparecer aos poucos quando entra na tela (sobe e surge).
 * Funciona em todos os navegadores (IntersectionObserver). O estado é aplicado
 * direto no elemento (data-reveal), sem re-renderizar o React.
 * - Conteúdo que já está visível ao carregar a página não é escondido.
 * - Sem JavaScript ou com "reduzir movimento": tudo fica visível.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    element.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={cn(className)}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
