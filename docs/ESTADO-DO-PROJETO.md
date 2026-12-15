# Estado do projeto e guia de continuidade (samlabs.com.br)

Documento para quem for **continuar o trabalho** (uma pessoa ou outra IA): onde paramos, o que foi decidido e por quê, o que falta e o que não pode ser quebrado. Para o "como fazer", veja o [README](../README.md). Para cores e tema, veja o [DESIGN-TOKENS](DESIGN-TOKENS.md).

> **Mantenha este arquivo atualizado.** Ao fim de cada sessão de trabalho, atualize "Onde paramos" e acrescente uma linha ao "Histórico". Não coloque dados pessoais (CPF, endereço, telefone, contas bancárias) nem segredos aqui.

Última atualização: 15/12/2026

## 1. Resumo

- `www.samlabs.com.br` é o site de serviços do mantenedor (Samuel J. Santos, sob o nome SAM Soluções Digitais). Desde o redesign v2 é um site de **várias páginas**: home, serviços, projetos (uma página por projeto), tutoriais, sobre, contato e textos legais. São 14 páginas no sitemap.
- É o **domínio raiz** que o Google AdSense avalia. O site **não exibe anúncios**; quem exibirá é o `help.samlabs.com.br` (outro repositório). Este site serve à verificação do AdSense (`public/ads.txt` e meta tag).
- É um site estático (`output: 'export'`) na Cloudflare Pages, com headers de segurança em `public/_headers`.
- **Por que o redesign:** em 12/11/2026 o painel do AdSense marcou `samlabs.com.br` como "Requer atenção", com o motivo **"Conteúdo de baixo valor"**. O site era uma página única, com cartões genéricos. O redesign v2 trocou isso por páginas com texto próprio e específico, navegação clara e projetos documentados. O que falta é o Google reindexar o site novo e o mantenedor reenviar o pedido (veja a seção 3).

## 2. Onde paramos

| Item                                                                                                 | Situação                                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Redesign v2 (12 páginas novas, tokens de cor, hero e cenas de rolagem animadas)                      | Feito: PR #1 incorporado à `main` em 15/12/2026; produção conferida (14 páginas respondem 200)                                                                                     |
| Remoção dos componentes do site antigo sem uso (`Services`, `About`, `Projects`, `ProjectCard` etc.) | Feito                                                                                                                                                                              |
| Páginas `bot-de-promocoes` e `projetos-no-notion` completas, indexáveis e no sitemap                 | Feito                                                                                                                                                                              |
| Sitemap com 14 URLs e data fixa por página                                                           | Feito                                                                                                                                                                              |
| Export estático na Cloudflare Pages, headers em `public/_headers`                                    | Feito                                                                                                                                                                              |
| Banner de consentimento: Google Analytics só carrega após aceite, Recusar e Aceitar com o mesmo peso | Feito                                                                                                                                                                              |
| Link "Preferências de cookies" no rodapé                                                             | Feito                                                                                                                                                                              |
| Verificação do AdSense: `public/ads.txt` e meta tag `google-adsense-account`                         | Feito. `ads.txt` responde 200 no `www`; o domínio raiz redireciona preservando o caminho. O painel (12/11) ainda mostrava "Não encontrado": aguardar o novo rastreamento do Google |
| Regra de redirecionamento do raiz (`apex-para-www`)                                                  | Feito: usa 301 e preserva o caminho                                                                                                                                                |
| Cloudflare Web Analytics                                                                             | Desligado (deve continuar assim)                                                                                                                                                   |
| Imagens dos projetos trocadas mantendo o nome (cache)                                                | Conferido em 15/12/2026: as imagens novas aparecem em produção                                                                                                                     |
| Registros TXT `_vercel` do DNS                                                                       | Apagados (o projeto `samsite` já saiu da Vercel)                                                                                                                                   |
| Textos de `/servicos`, `HowIWork`, `HomeStory`, `lib/projects.ts` e `lib/tutorials.ts`               | Marcadores de pendência removidos, mas **sem revisão final do mantenedor** (pendente)                                                                                              |
| Search Console: propriedade de domínio `samlabs.com.br`                                              | Feito: verificada em 15/12/2026 por registro TXT no DNS (**não apagar**)                                                                                                           |
| Search Console: enviar o sitemap e pedir indexação da home, `/servicos`, `/sobre` e `/projetos`      | **Em andamento**                                                                                                                                                                   |
| Novo pedido de análise ao AdSense                                                                    | **Pendente**, depois da reindexação                                                                                                                                                |
| Cadastro de pagamento e vínculo do site no AdSense (aviso amarelo do painel)                         | **Pendente**. É cadastro de recebimento, não motivo da reprovação                                                                                                                  |
| Fase do `help.samlabs.com.br` (conteúdo, banner, código do AdSense)                                  | **Pendente**                                                                                                                                                                       |
| Dívidas técnicas (seção 3.3)                                                                         | **Pendente**, baixa prioridade                                                                                                                                                     |

## 3. Próximos passos

### 3.1 Ordem sugerida

1. **Search Console** (a propriedade de domínio já está verificada): em Sitemaps, enviar `https://www.samlabs.com.br/sitemap.xml`; em Inspeção de URL, pedir a indexação de `https://www.samlabs.com.br/`, `/servicos`, `/sobre` e `/projetos` (sempre com `www`); e acompanhar em Indexação, Páginas.
2. **Revisar o texto final** de `/servicos`, `/sobre`, `HowIWork`, `HomeStory`, `lib/projects.ts` e `lib/tutorials.ts`. É o conteúdo que o AdSense avalia e deve descrever apenas o que o mantenedor realmente faz.
3. **Aguardar a indexação** (o AdSense pode levar dias para refletir mudanças, e mais em sites com pouco tráfego) e então pedir nova análise em AdSense, Sites. Se vier "Requer atenção", copie o motivo exato de "Detalhes do status" e corrija só o que ele aponta.
4. **Fase do `help.`:** revisar se as páginas de tutorial têm texto próprio suficiente (e não só vídeo), conferir banner de consentimento, `ads.txt` e código do AdSense, e atualizar o `docs/ESTADO-DO-PROJETO.md` daquele repositório.

### 3.2 Depois da aprovação do AdSense

Nada muda aqui: `ads.txt` e meta tag continuam, e os anúncios ficam só no `help.`.

### 3.3 Dívidas técnicas conhecidas

- `components/legal/CookieBanner.tsx` e `app/not-found.tsx` usam cor direta (`slate-*`, `bg-white`). Migrar para tokens quando ligar o tema escuro.
- `app/globals.css` tem um `TODO`: alinhar `--surface` do escopo escuro ao fundo exato do hero.
- Metadados sociais (`og:title`, `og:description`, `og:image`) das páginas de projeto repetem os da home; o `title` e a `description` já são específicos.
- Aviso do Next em desenvolvimento: `/projects/appscript.webp` é detectada como LCP em `/projetos/painel-de-gastos` e deveria carregar com `loading="eager"` (confirme o equivalente no guia do Next 16 em `node_modules/next/dist/docs/`).
- E-mail de contato provisório (Gmail): ao criar e-mail profissional, atualize `lib/site.ts`, os textos legais e os registros de e-mail do DNS (seção 7).
- Controlador na Política de Privacidade: se houver CNPJ ou MEI, trocar para a empresa.
- Alinhar versões: `@next/third-parties` em `^16.3.4` com `next` em `16.2.6` (baixo risco; a confirmar se ainda é assim).
- Contraste do botão de destaque: `#E11D48` com texto branco dá 4,7:1 (passa por pouco).

## 4. Decisões tomadas e por quê

1. **Export estático e headers em `public/_headers`.** `headers()` do `next.config.ts` é ignorado em `output: 'export'`, e a Cloudflare Pages aplica o `_headers`. `images.unoptimized` porque o otimizador do `next/image` exige servidor (os assets já são `.webp` e `.svg` locais).
2. **Cloudflare Pages em vez da Vercel Hobby.** A Vercel Hobby é para uso não comercial; este site promove serviços, o que conta como comercial.
3. **Google Analytics só após o aceite.** Antes estava carregando sempre. Consentimento livre, com Recusar e Aceitar visualmente iguais e sem bloquear o conteúdo por recusa.
4. **Sem anúncios neste site.** O raiz serve ao AdSense apenas como domínio verificado. Anúncios ficam no `help.` (decisão do mantenedor).
5. **`ads.txt` e meta tag no raiz.** O formulário do AdSense só aceita o domínio raiz, e os subdomínios entram junto. A verificação por meta tag e `ads.txt` não depende do consentimento (não são anúncios).
6. **Canonical em `www`.** `metadataBase` aponta para `https://www.samlabs.com.br` e o domínio sem `www` redireciona. O canonical é definido **por página** (`alternates.canonical`); o layout raiz não define canonical nem `og:url`.
7. **Cloudflare Web Analytics desativado.** Ficou apenas o Google Analytics, com consentimento. Os textos legais descrevem só isso.
8. **Site de várias páginas com conteúdo próprio** (redesign v2), para responder ao "conteúdo de baixo valor". Identidade preservada: logo, paleta e tipografia (só Inter).
9. **Páginas curtas ficam fora do índice** (`robots: { index: false }`) e fora do sitemap até terem conteúdo de verdade.
10. **Tokens de cor semânticos.** Componentes não usam cor direta; o tema escuro está preparado, mas desligado (detalhes em `DESIGN-TOKENS.md`).
11. **Animações de rolagem em CSS puro** (`animation-timeline: view()`), com degradação: sem suporte do navegador, ou com "reduzir movimento", tudo aparece estático e legível. Todo o texto está no HTML. O título do hero **não anima opacidade** (protege o LCP).
12. **Sitemap com `lastModified` fixo por página**, para não sinalizar atualizações que não existiram.
13. **Domínio raiz só redireciona para o `www`** (regra `apex-para-www` na Cloudflare, com o registro A do raiz apontando para um endereço de documentação, só com proxy). A regra preserva o caminho e a string de consulta.

## 5. Regras que não podem ser quebradas

- Nenhum script de terceiros (analytics, pixels, widgets) carrega **antes** do consentimento.
- Recusar e Aceitar sempre com o mesmo peso. Nunca bloquear conteúdo por recusa.
- Mudou o comportamento do site (ferramenta, cookie, formulário, e-mail)? **Atualize os textos legais**, a prop `updated` da página e a data dela no `app/sitemap.ts`.
- Não remover `public/ads.txt` nem a meta tag `google-adsense-account` enquanto a conta do AdSense existir.
- Script, fonte ou imagem de domínio externo novo exige ajuste da CSP em `public/_headers`.
- Não deixar `href="#"` em botões. Link quebrado ou vazio prejudica a avaliação do site.
- Não afirmar no site serviços, clientes, processos ou resultados que não existem. Todo texto que descreve o trabalho deve ser algo que o mantenedor sustenta.
- Não usar cor direta nos componentes: só tokens.
- Não animar a opacidade do título ou subtítulo do hero.
- Página curta ou sem conteúdo: `noindex` e fora do sitemap.
- Não usar `new Date()` no sitemap.
- Não usar a Vercel Hobby para este site.
- Cloudflare Web Analytics deve permanecer desligado.
- **Não apagar o registro TXT `google-site-verification` do DNS.** Ele mantém a verificação da propriedade no Search Console e parece uma "sobra", mas não é.

## 6. Mapa de arquivos importantes

| Arquivo                             | Para que serve                                                                                                                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/layout.tsx`                    | Metadados padrão, fonte, meta tag do AdSense, banner de consentimento                                                                                                                                                  |
| `app/sitemap.ts`, `app/robots.ts`   | SEO (sitemap com data fixa por página)                                                                                                                                                                                 |
| `app/<rota>/page.tsx`               | Cada página; o `metadata` dela define título, descrição e canonical                                                                                                                                                    |
| `lib/site.ts`                       | Nome, WhatsApp, e-mail, menu, links legais e redes                                                                                                                                                                     |
| `lib/projects.ts`                   | Projetos (fonte única da home, de `/projetos` e de `/projetos/<slug>`)                                                                                                                                                 |
| `lib/tutorials.ts`                  | Tutoriais do `help.` exibidos em `/tutoriais`                                                                                                                                                                          |
| `components/sections/*.tsx`         | Seções da home e das páginas internas                                                                                                                                                                                  |
| `components/layout/*.tsx`           | Header, Footer, gabaritos de página (`PageShell`, `PageHeader`, `PageContent`, `LegalPage`)                                                                                                                            |
| `components/legal/CookieBanner.tsx` | Banner de consentimento e carregamento do Google Analytics                                                                                                                                                             |
| `lib/consent.ts`                    | Leitura e gravação da escolha (`sam_consent`)                                                                                                                                                                          |
| `components/ui/Button.tsx`          | Botões (variantes `primary`, `ghost`, `whatsapp`, `inverse`)                                                                                                                                                           |
| `app/globals.css`                   | Tokens de cor, escopos de superfície, animações do hero                                                                                                                                                                |
| `public/_headers`                   | CSP, HSTS e demais headers                                                                                                                                                                                             |
| `public/ads.txt`                    | Verificação do AdSense                                                                                                                                                                                                 |
| `AGENTS.md`                         | Regra do template do Next 16: esta versão tem mudanças de APIs e convenções, e o assistente deve **ler o guia relevante em `node_modules/next/dist/docs/` antes de escrever código** e respeitar avisos de depreciação |
| `CLAUDE.md`                         | Só importa o `AGENTS.md` (`@AGENTS.md`)                                                                                                                                                                                |

## 7. Infraestrutura (Cloudflare)

**Cloudflare Pages, projeto `samsite`** (repositório `Samuelsts/samsite`)

- Branch de produção: `main`. Implantações automáticas habilitadas.
- Branches que não são de produção geram **deploy de preview** (todas). Fluxo recomendado: branch, preview, Pull Request, merge.
- Build: `npm run build`, saída `out`, versão 3 do sistema de build.
- **Rollback:** aba Implantações, voltar a produção para um deploy anterior. O site anterior ao redesign v2 está na tag `v1-antigo` do git.

**DNS de `samlabs.com.br`**

| Nome             | Tipo  | Para onde                           | Observação                                                                                              |
| ---------------- | ----- | ----------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `samlabs.com.br` | A     | endereço de documentação, com proxy | Só existe para a regra de redirecionamento para o `www`                                                 |
| `www`            | CNAME | `samsite-5rx.pages.dev`             | Este site                                                                                               |
| `help`           | CNAME | `helpsam.pages.dev`                 | Site de tutoriais                                                                                       |
| `samlabs.com.br` | MX    | `.` (null MX)                       | O domínio **não recebe e-mail**                                                                         |
| `samlabs.com.br` | TXT   | SPF `v=spf1 -all`                   | O domínio **não envia e-mail**                                                                          |
| `_dmarc`         | TXT   | `p=reject`                          | Idem                                                                                                    |
| `samlabs.com.br` | TXT   | `google-site-verification=...`      | **Não apagar:** mantém a verificação da propriedade de domínio no Search Console (criado em 15/12/2026) |

Ao criar um e-mail profissional em `@samlabs.com.br`, **MX, SPF e DMARC precisam ser alterados**, e a Política de Privacidade atualizada.

**Regra de redirecionamento `apex-para-www`:** padrão `https://samlabs.com.br/*`, destino `https://www.samlabs.com.br/${1}`, preservando a string de consulta. Usa o código 301.

## 8. Armadilhas conhecidas

- **"Retry deployment" na Cloudflare reconstrói aquele commit antigo**, não o mais recente. Para um deploy novo: `git commit --allow-empty -m "chore: redeploy"` e `git push`.
- `package-lock.json` costuma aparecer modificado sem motivo: `git restore package-lock.json` antes do commit.
- Erros "Cannot find module '@/...'" no VS Code geralmente são cache: "TypeScript: Restart TS Server".
- O `git push` pelo terminal do VS Code (snap) pode falhar com `askpass.sh`: usar `gh auth login` e um terminal novo.
- O caminho local do projeto mudou: confirme com `pwd` antes de rodar comandos.
- Saída do git presa em `(END)`: digite `q` ou use `export GIT_PAGER=cat`.
- **Nunca cole código no terminal:** o bash tenta executá-lo. Grave arquivos com `cat > arquivo <<'EOF' ... EOF` ou pelo editor.
- A busca por `slate-` pega `translate-`. Para achar cor direta de verdade: `grep -rnE "\b(slate|zinc|gray)-[0-9]|bg-white|text-white|text-\[#|bg-\[#" components app`.
- Imagem de projeto trocada **com o mesmo nome** pode continuar antiga por causa do cache. Use nome novo.
- `@next/third-parties` em `^16.3.4` e o Next em `16.2.6`. Funciona, mas vale alinhar as versões.

## 9. Projeto irmão: help.samlabs.com.br

- Site de tutoriais em vídeo do sistema Clinic All, em outro repositório (`Samuelsts/helpsam`), na Cloudflare Pages. **É onde os anúncios do AdSense serão exibidos**, após o aceite no banner de lá.
- O Portal de Tutoriais aparece na lista de projetos deste site (`lib/projects.ts`) e deve apontar para `https://help.samlabs.com.br`. A página `/tutoriais` deste site faz a curadoria dos tutoriais, com aviso de independência.
- Por transparência, o mantenedor deve avisar a empresa dona do sistema de que o `help.` tem um link para este site de serviços.
- O estado detalhado do `help.` está no `docs/ESTADO-DO-PROJETO.md` daquele repositório.

## 10. Comandos úteis de verificação

```bash
# Build e lint
npm run build && npm run lint
grep -c "<loc>" out/sitemap.xml                       # esperado: 14
grep -rl "noindex" out/                               # esperado: só a página 404

# Marcadores de pendência esquecidos (esperado: nada)
grep -rnE "\[[A-ZÇÃ ]{4,}\]|A CONFIRMAR|FIXME" app components lib public

# No ar
curl -sI "https://www.samlabs.com.br/?v=$(date +%s)" | grep -iE "content-security|strict-transport|x-frame"
curl -s https://www.samlabs.com.br/ads.txt
curl -sIL https://samlabs.com.br/ads.txt | grep -iE "^HTTP|location"
curl -s https://www.samlabs.com.br | grep -o 'google-adsense-account[^>]*' | head -1
curl -s https://www.samlabs.com.br/ | grep -c cloudflareinsights        # esperado: 0
curl -s https://www.samlabs.com.br/projetos/bot-de-promocoes | grep -o noindex | head -1   # esperado: nada

# DNS: a verificação do Search Console precisa continuar presente
dig +short TXT samlabs.com.br      # deve listar google-site-verification=... e o SPF
```

Teste do banner em janela anônima: Network com filtro `collect` **vazio** antes da escolha; sem cookies `_ga` antes do aceite; depois de Aceitar aparecem a requisição `collect` e os cookies; depois de Recusar pelo rodapé, a página recarrega e os `_ga` somem.

## 11. Histórico resumido

- Primeira versão do site (Next.js), com metadados, SEO e imagem de compartilhamento.
- Ajustes na política de segurança e no OpenGraph.
- Google Analytics adicionado.
- Auditoria: Analytics carregava sem consentimento. Banner novo (Recusar e Aceitar), políticas reescritas.
- `ads.txt` e meta tag do AdSense publicados.
- Normalização de fim de linha (`.gitattributes`).
- Migração para export estático e `public/_headers` na Cloudflare Pages.
- Referência ao Cloudflare Web Analytics removida da Política de Privacidade.
- 12/11/2026: AdSense retorna "Conteúdo de baixo valor" para o domínio raiz.
- Dez/2026: redesign v2 em branch (12 páginas novas, tokens de cor, hero e cenas animadas, páginas de projeto); componentes antigos removidos; sitemap com 14 URLs; documentação atualizada.
- 15/12/2026: merge do PR #1 na `main` e deploy de produção na Cloudflare Pages conferido (14 páginas respondem 200, `ads.txt` correto, domínio raiz redirecionando em 301); projeto `samsite` removido da Vercel.
- 15/12/2026: propriedade de domínio verificada no Search Console (registro TXT no DNS); imagens novas conferidas em produção; registros TXT `_vercel` apagados do DNS.

## 12. Prompt para retomar o trabalho com uma IA

Copie, cole na nova conversa e anexe o README e este arquivo:

```text
Vou continuar um projeto já em andamento (site institucional em Next.js, estático, na Cloudflare Pages). Leia com atenção o README.md e docs/ESTADO-DO-PROJETO.md (anexados) antes de responder.

Regras: siga o AGENTS.md do repositório (esta versão do Next tem mudanças em relação ao que você conhece: consulte o guia relevante em node_modules/next/dist/docs/ antes de escrever código do Next e me peça a saída de `ls node_modules/next/dist/docs` se precisar); respeite a seção "Regras que não podem ser quebradas"; não refaça decisões da seção "Decisões tomadas" sem me explicar o motivo; peça para eu colar a saída de comandos em vez de presumir resultados; ao mexer em scripts de terceiros, atualize também a CSP em public/_headers e os textos legais; entregue arquivos para eu gravar, nunca comandos para colar com código dentro do terminal sem um heredoc.

Resuma em poucas linhas o estado do projeto e o que falta, e depois me pergunte qual é o status atual da análise do AdSense, se o merge do redesign já foi feito e quais itens da seção 3 já foram resolvidos.

Tom: colega sênior, direto e técnico, sem explicar o básico de redes e Linux. Responda em português do Brasil.
```
