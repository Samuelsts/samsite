# SAM Labs (samlabs.com.br)

Site institucional e de serviços de Samuel J. Santos (SAM Soluções Digitais): automação de processos, planilhas inteligentes, pequenos sistemas e ferramentas sob medida. É um site de várias páginas: home, serviços, projetos (com página própria), tutoriais, sobre, contato e textos legais.

- Produção: https://www.samlabs.com.br (o domínio sem `www` redireciona para ele)
- Repositório: `Samuelsts/samsite` (deploy automático a cada push na `main`)
- Projeto irmão: [`help.samlabs.com.br`](https://help.samlabs.com.br), site de tutoriais em outro repositório (`Samuelsts/helpsam`)

> Estado atual, decisões e pendências: [docs/ESTADO-DO-PROJETO.md](docs/ESTADO-DO-PROJETO.md)
> Tokens de cor e tema claro/escuro: [docs/DESIGN-TOKENS.md](docs/DESIGN-TOKENS.md)
> Orientações para assistentes de IA no repositório: [AGENTS.md](AGENTS.md) e [CLAUDE.md](CLAUDE.md). Esta versão do Next tem mudanças em relação ao que muitas IAs conhecem, e o `AGENTS.md` manda consultar o guia relevante em `node_modules/next/dist/docs/` antes de escrever código.

## Stack

- Next.js 16 (App Router) exportado como **site 100% estático** (`out/`), React 19, TypeScript
- Tailwind CSS 4, next-themes, fonte Inter (única)
- Animações de rolagem em **CSS puro** (`animation-timeline: view()`), com degradação para navegadores sem suporte
- Google Analytics 4 via `@next/third-parties`, carregado **só depois do consentimento**
- Hospedagem: Cloudflare Pages. Sem banco de dados, sem login e sem API

## Rodar localmente

Precisa de Node 20 ou superior (o build na Cloudflare usa a versão do `.node-version`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera a pasta out/
npm run lint
```

## Páginas

| Rota | Arquivo | Observação |
| --- | --- | --- |
| `/` | `app/page.tsx` | Hero, faixa de ferramentas, "O que eu faço", Sobre (curto), Como eu trabalho, Projetos, Contato |
| `/servicos` | `app/servicos/page.tsx` | Frentes de serviço, FAQ (`<details>`, sem JS) e CTA |
| `/sobre` | `app/sobre/page.tsx` | Cena de rolagem, texto e faixa de ferramentas |
| `/projetos` | `app/projetos/page.tsx` | Grade de projetos |
| `/projetos/<slug>` | `app/projetos/<slug>/page.tsx` | Uma página por projeto (5 hoje) |
| `/tutoriais` | `app/tutoriais/page.tsx` | Curadoria dos tutoriais do `help.samlabs.com.br`, com aviso de independência |
| `/contato` | `app/contato/page.tsx` | WhatsApp, e-mail e redes |
| `/privacidade`, `/politica-de-cookies`, `/termos-de-uso` | `app/<rota>/page.tsx` | Textos legais (gabarito `LegalPage`) |
| `sitemap.xml`, `robots.txt` | `app/sitemap.ts`, `app/robots.ts` | SEO |

## Estrutura

```
app/                         rotas (veja a tabela acima), layout.tsx, globals.css, not-found.tsx
components/
  layout/                    Header, Footer, PageShell, PageHeader, PageContent, LegalPage,
                             BackHomeButton, CookiePrefsButton
  sections/                  Hero, ToolsMarquee, ScrollStory, HomeStory, HomeAbout, AboutStory,
                             HowIWork, ProjectsPreview, ProjectsGrid, Contact (+ arquivos .css)
  projects/ProjectPage.tsx   corpo padrão das páginas de projeto
  ui/                        Button, Logo, Reveal (+ reveal.css)
  legal/CookieBanner.tsx     consentimento e carregamento do Google Analytics
  providers/                 tema (ThemeProvider)
lib/
  site.ts                    nome, WhatsApp, e-mail, menu, links legais e redes
  projects.ts                os projetos (cartões, páginas, imagens)
  tutorials.ts               lista curada de tutoriais do help.
  tool-icons.ts              ícones da faixa de ferramentas
  consent.ts                 leitura e gravação da escolha de cookies
public/
  _headers                   headers de segurança aplicados pela Cloudflare Pages
  ads.txt                    verificação do Google AdSense
  projects/                  imagens dos projetos (.webp)
docs/                        ESTADO-DO-PROJETO.md e DESIGN-TOKENS.md
```

## Onde editar o conteúdo

| O que mudar | Arquivo |
| --- | --- |
| Contato (WhatsApp, e-mail), redes, menu, links legais | `lib/site.ts` (`SITE.email = null` esconde o botão de e-mail) |
| Projetos (título, resumo, texto, imagem, tecnologias) | `lib/projects.ts` |
| Tutoriais exibidos em `/tutoriais` | `lib/tutorials.ts` (e `HUB_UPDATED`) |
| Palavras que trocam no título do hero | lista `WORDS` em `components/sections/Hero.tsx` |
| Ferramentas da faixa | lista `TOOLS` em `components/sections/ToolsMarquee.tsx` |
| Frases da cena da home e do Sobre | `HomeStory.tsx` e `AboutStory.tsx` (4 frases cada) |
| Título e descrição padrão do site | `metadata` em `app/layout.tsx` (imagem de compartilhamento: `public/og-image.png`) |
| Título, descrição e canonical de uma página | `metadata` no `page.tsx` dela |
| Páginas e datas do sitemap | `app/sitemap.ts` |

## Receitas de manutenção

**Adicionar um projeto**
1. Salve a imagem em `public/projects/` (`.webp`, até ~200 KB, dados fictícios). Tamanhos: 1º projeto 1600×880, 2º 1100×1250, demais 1300×900 (a ordem se repete a cada 5).
2. Acrescente o item em `lib/projects.ts` com um `href` real, nunca `#`.
3. Crie `app/projetos/<slug>/page.tsx` copiando uma página existente.
4. Acrescente a linha em `app/sitemap.ts`.
5. `npm run build`, commit e push.

**Trocar a imagem de um projeto:** use um **nome de arquivo novo** (por causa do cache), e atualize `image` e `imageAlt` em `lib/projects.ts`.

**Novo tutorial no `help.`:** acrescente uma linha em `lib/tutorials.ts` e atualize `HUB_UPDATED`. Não escreva a quantidade total de tutoriais em lugar nenhum.

**Página nova ou ainda curta:** enquanto o texto não estiver completo, use `robots: { index: false, follow: true }` no `metadata` da página e **não** a coloque no sitemap. Ao completar, apague essa linha e acrescente a página ao `app/sitemap.ts`.

**Sitemap:** cada página tem `lastModified` **fixo** (nunca `new Date()`). Ao mudar o conteúdo de uma página, atualize a data dela. Nas páginas legais, a data do sitemap deve ser igual à da prop `updated` da própria página.

**Cor do botão de destaque:** variante `whatsapp` em `components/ui/Button.tsx` (nome herdado) e variável `--shadow-btn-whatsapp` em `app/globals.css`. Confira o contraste do texto (mínimo 4,5:1).

## Consentimento e Google Analytics

- O Google Analytics **só carrega depois que a pessoa clica em Aceitar** no banner (`components/legal/CookieBanner.tsx`). Antes da escolha, e se ela recusar, nenhum script de medição é executado.
- A escolha fica em `localStorage` na chave `sam_consent` (formato `{ v, analytics, ts }`), com validade de 12 meses ou até `CONSENT_VERSION` mudar (`lib/consent.ts`).
- Ao recusar depois de ter aceitado, os cookies `_ga*` são apagados e a página recarrega.
- O link **Preferências de cookies** no rodapé reabre o banner (evento `open-consent`).
- **Aceitar e Recusar têm o mesmo peso visual.** Não induza a escolha.
- Para testar: janela anônima, DevTools, aba Network com filtro `collect`. Nada deve aparecer antes de clicar em Aceitar. Em Application, Cookies, não pode haver `_ga` antes do aceite.

## Google AdSense (somente verificação)

Este site **não exibe anúncios**. Ele serve apenas para o AdSense verificar o domínio raiz, que é o que o Google avalia e onde o `help.samlabs.com.br` exibirá anúncios:

- `public/ads.txt` com a linha do AdSense (`google.com, pub-..., DIRECT, f08c47fec0942fa0`), terminando com quebra de linha;
- meta tag `google-adsense-account` em `metadata.other` de `app/layout.tsx`.

Não remova nenhum dos dois enquanto a conta do AdSense existir.

## Headers de segurança

Como o site é exportado como estático, `headers()` do `next.config.ts` não vale. Os headers (CSP, HSTS e outros) ficam em **`public/_headers`**, que a Cloudflare Pages aplica. Se acrescentar um script, fonte ou imagem de um domínio externo, **ajuste a CSP em `public/_headers`**, senão o navegador bloqueia.

## Deploy (Cloudflare Pages)

- Projeto `samsite`. Comando de build: `npm run build`. Diretório de saída: `out`.
- **Produção:** branch `main`. Cada push na `main` gera um deploy de produção.
- **Preview:** todas as outras branches geram um deploy de preview automaticamente (endereço `*.samsite-5rx.pages.dev`, visível na aba Implantações). Trabalhe em branch, valide o preview e só então faça o merge na `main` por Pull Request.
- **Rollback:** na aba Implantações, volte a produção para um deploy anterior. O site anterior ao redesign v2 também está marcado no git com a tag `v1-antigo`.
- Para forçar um deploy novo: `git commit --allow-empty -m "chore: redeploy"` e `git push`. Evite "Retry deployment" em implantações antigas: ele reconstrói **aquele commit**, não o mais recente.
- Conferir no ar:
  ```bash
  curl -sI "https://www.samlabs.com.br/?v=$(date +%s)" | grep -iE "content-security|strict-transport|x-frame"
  curl -s https://www.samlabs.com.br/ads.txt
  curl -s https://www.samlabs.com.br/sitemap.xml | grep -c "<loc>"
  ```

## Textos legais

`/privacidade`, `/politica-de-cookies` e `/termos-de-uso` precisam descrever **exatamente** o que o site faz (ferramentas usadas, cookies, hospedagem, e-mail de contato). Mudou o comportamento (nova ferramenta, novo cookie, novo formulário, novo e-mail)? Atualize os textos, a prop `updated` da página e a data dela em `app/sitemap.ts`.

## Problemas comuns

| Sintoma | O que fazer |
| --- | --- |
| Botão de projeto leva ao topo da página | O `href` está como `#`; coloque o link real |
| Script externo bloqueado no navegador | Libere o domínio na CSP em `public/_headers` |
| `Cannot find module '@/...'` no editor | "TypeScript: Restart TS Server"; depois `npx tsc --noEmit` |
| Deploy não pegou meu commit | Veja em Implantações qual commit está ativo; use um commit vazio |
| Imagem de projeto antiga aparecendo | Troque o nome do arquivo (ou limpe o cache da Cloudflare) |
| `package-lock.json` apareceu modificado sem eu mexer | `git restore package-lock.json` antes do commit |
| `git push` pede senha e trava | Autentique com `gh auth login` |
| Saída do git presa em `(END)` | Digite `q`, ou use `export GIT_PAGER=cat` na sessão |
| `grep` por cor direta acusa `translate-` | O padrão `slate-` casa com `translate-`; use `grep -rnE "\b(slate\|zinc\|gray)-[0-9]\|bg-white\|text-white\|text-\[#\|bg-\[#" components app` |
