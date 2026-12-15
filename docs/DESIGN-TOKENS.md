# Tokens de cor e tema claro/escuro

Decisão: o site tem hero e rodapé sempre escuros e páginas internas claras. O tema automático (segue o navegador) está **preparado, mas desligado** (`ThemeProvider` com `forcedTheme="light"`). Ligar depois não exige mexer nos componentes, desde que eles sigam as regras abaixo.

Os tokens ficam em `app/globals.css`: em `:root` (claro), em `.dark` e nos escopos `[data-surface="inverse"]` (sempre escuro) e `[data-surface="light"]` (sempre claro).

## Regras

1. Componentes **nunca** usam cor direta (`bg-white`, `text-slate-950`, `#hex`). Só tokens: `bg-surface`, `bg-surface-alt`, `border-border`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `text-accent-text`.
2. Botões e fundos azuis usam `brand-blue`. **Texto azul** usa `accent-text` (#2563EB no claro; #60A5FA no escuro, porque #2563EB sobre fundo escuro dá cerca de 3,7:1).
3. Verde (`brand-rose`) só como indicador, nunca texto sobre branco (cerca de 2,5:1).
4. Seção sempre escura: `data-surface="inverse"` no elemento. Seção sempre clara: `data-surface="light"`.
5. Logo: componente `Logo` (letras em `currentColor`, "A" fixo em #2563EB).
6. Capturas de projetos ficam em moldura com `border-border`.

## Exceção documentada

O botão de destaque (variante `whatsapp` em `components/ui/Button.tsx`, nome herdado) usa `#E11D48` com hover `#BE123C`, e a sombra vem da variável `--shadow-btn-whatsapp`. É decisão do mantenedor e não faz parte do manual de marca. Contraste do texto: branco sobre `#E11D48` dá 4,7:1 (passa por pouco); texto grafite dá 3,5:1 (não passa). Se mudar a cor, confira de novo (mínimo 4,5:1).

## Como ligar o tema automático

1. Em `components/providers/ThemeProvider.tsx`, remover `forcedTheme`.
2. Migrar as pendências da seção abaixo.
3. Atualizar a Política de Cookies e a de Privacidade, mencionando a preferência de tema guardada em `localStorage`, e a data de "Última atualização" de cada uma (e a data delas em `app/sitemap.ts`).

## Como achar cor direta

O padrão simples `slate-` também casa com `translate-` e gera falso positivo. Use:

```bash
grep -rnE "\b(slate|zinc|gray)-[0-9]|bg-white|text-white|text-\[#|bg-\[#" components app
```

Ocorrências esperadas hoje, todas conhecidas:

- `components/legal/CookieBanner.tsx` (`slate-900`, `bg-white/95`, contorno `blue-600`);
- `app/not-found.tsx` (página 404 toda em `slate` e `white`);
- `components/ui/Button.tsx` (a exceção do botão de destaque, acima);
- o comentário de regra no topo de `app/globals.css`.

## Pendências

- Migrar `CookieBanner.tsx` e `not-found.tsx` para tokens (a 404 pode usar `data-surface="inverse"`).
- Alinhar `--surface` do escopo escuro ao fundo exato do hero (há um `TODO` em `app/globals.css`).
- Metadados sociais por página (`og:title`, `og:description`, `og:image`) nas páginas de projeto, que hoje repetem os da home.
