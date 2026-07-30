# TASKS — shadcn-govbr

Roadmap de implementação do registry. Ordem segue a `CLAUDE.md`. Marque os itens
conforme avança. Detalhes de cada geração ficam no `CHANGELOG.md`.

> **Contexto rápido:** registry do shadcn/ui que distribui os componentes do
> Design System **gov.br** como código copiável. Projeto **não oficial**.
> Fonte de verdade: `@govbr-ds/core` (tokens) → gov.br/ds (geometria/a11y) →
> código dos webcomponents (comportamento).

---

## Decisões travadas (não reabrir sem motivo)

- **Idioma dos artefatos públicos:** Português Brasileiro.
- **Namespace:** `@shadcn-govbr` (ex.: `shadcn add @shadcn-govbr/button`).
- **Ícones:** Font Awesome 5 Free Solid, **modo SVG via npm**
  (`@fortawesome/react-fontawesome`) como `dependencies` do item — **sem CDN**.
  Ativado só no 1º componente que **embute** ícone; o Button usa
  `.svg-inline--fa` genérico e não bundla FA. Detalhes:
  [`docs/decisoes/icones-font-awesome.md`](docs/decisoes/icones-font-awesome.md).
- **Tipografia:** Rawline via `@font-face` **self-hosted** (OFL permite). Arquivos
  em `public/fonts/rawline/`.
- **Escopo da 1ª leva:** Button → Input → Checkbox.
- **Sem paleta escura / sem classes `dark:`** enquanto o DS não definir.

---

## Tasks

### Tarefa 1 — Entender o template
- [x] Template `registry-template` mapeado (Next 15, `shadcn` 3.0, Tailwind v4).
      Build = `shadcn build` → `public/r/*.json`. Itens em `registry/new-york/`.

### Tarefa 2 — Item de tema
- [x] `@govbr-ds/core` adicionado como devDependency.
- [x] Gerador versionado `scripts/generate-theme.mjs` (core-tokens → `theme.css`
      + upsert em `registry.json`).
- [x] `registry/new-york/theme/theme.css`: 1253 tokens gov.br verbatim + ponte
      semântica curada (só `var()`) + `@theme inline` + 18 `@font-face` Rawline.
- [x] Rawline: `.ttf` → `.woff2` (`scripts/convert-fonts.py`) em
      `public/fonts/rawline/` + `OFL.txt`.
- [x] Build → `public/r/theme.json`.

### Tarefa 3 — Button + prova do ciclo
- [x] `registry/new-york/ui/button.tsx` (estende shadcn; 7 variantes, 4 densidades,
      `block`/`circle`, `loading`, foco tracejado; 100% token).
- [x] Testes de comportamento + a11y (`button.test.tsx`, Vitest + vitest-axe).
- [x] Item `button` no `registry.json` → `public/r/button.json`.
- [x] **Ciclo validado** num Next.js limpo: `shadcn add` → `tsc` → `next build` OK,
      tokens resolvidos no CSS final.

---

### Tarefa 4 — Publicar o build (GitHub Actions + Pages) — **prioridade**
> Enquanto isto não existe, o registry não é instalável de verdade fora daqui.
- [x] Domínio do Pages definido: project page `https://juceza.github.io/shadcn-govbr/`
      (remote real = `juceza`). `juliodiniz` corrigido em todos os artefatos.
- [x] Tema regerado com `RAWLINE_BASE_URL=https://juceza.github.io/shadcn-govbr/fonts/rawline`
      → `@font-face` (19 refs) e `public/r/*.json` apontam para o Pages.
- [x] Workflow `.github/workflows/deploy.yml`: `pnpm install --frozen-lockfile` →
      `theme:build` → `registry:build` → `test` → `upload-pages-artifact(public/)` →
      `deploy-pages`. pnpm fixado via `packageManager` no `package.json`.
- [x] Confirmado: 3 JSONs válidos em `public/r/` + 18 `.woff2` em `public/fonts/rawline/`
      entram no artefato do Pages.
- [ ] **Ação manual do dono:** em Settings → Pages, definir Source = **GitHub Actions**;
      dar push na `main` para disparar o deploy.
- [ ] Após o 1º deploy: testar `shadcn add https://juceza.github.io/shadcn-govbr/r/button.json`
      de fora.

### Tarefa 5 — README ✅
- [x] Aviso de projeto **não oficial** + atribuição ao SERPRO (core/webcomponents MIT;
      Rawline OFL).
- [x] Bloco de instalação via CLI (URL do Pages + namespace `@shadcn-govbr` opcional).
- [x] **Instrução obrigatória:** após `shadcn add .../theme`, adicionar
      `@import "./theme-govbr.css";` no `globals.css` (o `registry:file` não liga
      o import sozinho — lacuna conhecida).
- [x] Lista do que já existe (theme, button) + regra de contribuição.

### Font Awesome (quando 1º componente embutir ícone)
- [x] **Entrega decidida:** Font Awesome Free Solid **v7** em **modo SVG via npm**
      (`@fortawesome/react-fontawesome`), declarado como `dependencies` do item que
      embutir ícone — **sem CDN/webfont**. Casa com o `.svg-inline--fa` que o
      `@govbr-ds/core` já referencia (o core não empacota FA). O pin inicial em FA5
      foi revisto para v7 (v5 deprecada; `.fa-w-*` não é necessária no modo SVG).
      Decisão, evidência e receita: [`docs/decisoes/icones-font-awesome.md`](docs/decisoes/icones-font-awesome.md).
- [x] `components.json` `iconLibrary` **fica `lucide`**: o campo só afeta os
      componentes first-party do shadcn (não consumimos) e não aceita
      `"font-awesome"`. Nossos ícones vêm por import de `@fortawesome/*`.
- [x] **Implementado** no **Accordion** (geração 1): deps FA adicionadas ao item,
      `<FontAwesomeIcon icon={faAngleDown}>` na seta e crédito FA Free (ícones CC BY
      4.0, código MIT) acrescentado ao `README.md`. **Família revista para FA7**
      (v5 estava deprecada; `.fa-w-*` não é necessária no modo SVG) — ver o ADR.

### Completar os outros componentes
- [x] **Accordion** — geração 1. Estende o Accordion do shadcn (Radix); anatomia
      `.br-accordion` (seta FA à esquerda que gira, título semibold quando ativo,
      mostra/esconde sem slide); tokens; teste + a11y. **1º componente com ícone →
      integrou o Font Awesome (v7).**
    - Documentação: https://www.gov.br/ds/components/accordion
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/accordion?ref_type=heads
- [x] **Avatar** — geração 1. Estende o Avatar do shadcn (Radix); `.br-avatar`
      (círculo, tamanhos small/medium/large, iniciais/imagem/ícone); tokens;
      teste + a11y. Icon-agnóstico (não força FA).
    - Documentação: https://www.gov.br/ds/components/avatar
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/avatar?ref_type=heads
- [x] **Breadcrumb** — geração 1. Estende o Breadcrumb do shadcn (nav/ol/li +
      Slot); `.br-breadcrumb` (links truncados, página atual com aria-current,
      separadores chevron FA); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/breadcrumb
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/breadcrumb?ref_type=heads
- [x] **Card** — geração 1. Estende o Card do shadcn (mesma API); `.br-card`
      (sombra, sem borda/arredondamento, padding 2x, header/footer assimétricos);
      tokens; teste + a11y. Substituiu o card-template padrão.
    - Documentação: https://www.gov.br/ds/components/card
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/card?ref_type=heads
- [x] **Carousel** — geração 1. Estende o Carousel do shadcn (embla); `.br-carousel`
      (fade via embla-carousel-fade, setas FA, dots de passo, teclado); tokens;
      teste + a11y. Adicionou polyfills de matchMedia/ResizeObserver/
      IntersectionObserver ao setup de teste (jsdom).
    - Documentação: https://www.gov.br/ds/components/carousel
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/carousel?ref_type=heads
- [x] **Checkbox** — geração 1. Estende o Checkbox do shadcn (Radix); `.br-checkbox`
      (tamanhos medium/small, marcado/indeterminado/inválido, marca em SVG sem FA);
      tokens; teste + a11y (incl. aria-checked=mixed).
      - Documentação: https://www.gov.br/ds/components/checkbox
      - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/checkbox?ref_type=heads
- [x] **Cookiebar** — geração 1 (**desbloqueado**: Modal/Switch/List prontos).
      Barra fixa `.default` (`.br-cookiebar`): region no rodapé com título, corpo e
      ações; controlável por `open`. Gerenciador de grupos é composição com
      modal/switch/list. Tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/cookiebar
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/cookiebar?ref_type=heads
- [x] **DateTimePicker** — geração 1. **Decisão do dono (2026-07-29): react-day-picker
      + Popover** (fundação idiomática shadcn) no lugar do flatpickr do DS — ver
      `docs/decisoes/datetimepicker-calendario.md`. Campo (Input) + calendário em
      Popover estilizado com os tokens que o DS aplica ao flatpickr; modos
      `date`/`datetime` (campo de hora), locale pt-BR, digitação manual. Embute
      ícone → FA. Tokens; teste + a11y. **Último item da lista.**
    - Documentação: https://www.gov.br/ds/components/datetimepicker
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/datetimepicker?ref_type=heads
- [x] **Divider** — geração 1. Estende o Separator do shadcn (Radix); `.br-divider`
      (horizontal/vertical, espessuras sm/md/lg, sólido/tracejado, variante com
      rótulo central); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/divider
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/divider?ref_type=heads
- [x] **Footer** — geração 1 (**desbloqueado**: List/Item/Divider prontos). Shell de
      composição `.br-footer`: `Footer` (`<footer role="contentinfo">`, paleta dark/
      `inverted`, divisor superior via `noDivider`), `FooterLogo`, `FooterColumns`/
      `FooterColumn` (colunas colapsáveis no mobile via `<details>` nativo),
      `FooterLink`, `FooterSocial` (icon-agnóstico), `FooterAssigns`, `FooterInfo`.
      Tokens; teste + a11y. Sem FA (marca social vem por children).
    - Documentação: https://www.gov.br/ds/components/footer
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/footer?ref_type=heads
- [x] **Header** — geração 1 (**desbloqueado**: Menu/Input/SignIn/Avatar prontos).
      Shell estrutural `.br-header` (landmark banner, densidades small/medium/large,
      `sticky`): `Header`/`HeaderTop`/`HeaderBottom`/`HeaderLogo`/`HeaderSign`/
      `HeaderActions`/`HeaderMenu`/`HeaderInfo`/`HeaderTitle`/`HeaderSubtitle`/
      `HeaderSearch` (role=search). Compõe os primitivos via registryDependencies
      (menu/input/sign-in/avatar). Sem FA. Tokens; teste integra Header+Menu+Input
      + a11y.
    - Documentação: https://www.gov.br/ds/components/header
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/header?ref_type=heads
- [x] **Input** (`registry/new-york/ui/input.tsx`) — geração 1. Substituiu o
      input-template; `.br-input` (tamanhos small/medium/large/highlight, foco com
      anel dourado, inválido via aria-invalid); tokens; teste + a11y.
      - Documentação: https://www.gov.br/ds/components/input
      - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/input
- [x] **Item** — geração 1. Primitivo `.br-item` (linha de lista composável via
      asChild, estado interativo com hover/foco); tokens; teste + a11y. Base para
      List/Menu/Footer.
    - Documentação: https://www.gov.br/ds/components/item
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/item?ref_type=heads
- [x] **List** — geração 1. Container `.br-list` (`<ul>` semântico + ListHeader,
      orientação horizontal); compõe Item/Divider; tokens; teste + a11y. Desbloqueia
      parte do Footer/Cookiebar.
    - Documentação: https://www.gov.br/ds/components/list
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/list?ref_type=heads
- [x] **Menu** — geração 1 (**desbloqueado**: Dialog/Scrim/Item prontos). Drawer de
      navegação `.br-menu` que estende o Dialog do shadcn (Radix): painel de tela
      cheia (fiel ao DS) com scrim, foco preso e Escape; `Menu`/`MenuTrigger`/`MenuContent`/
      `MenuHeader`/`MenuBody`/`MenuItem` (asChild)/`MenuFolder` (colapsável via
      `<details>`)/`MenuFooter`. Embute ícones → FA. Tokens; teste + a11y.
      Desbloqueia o Header.
    - Documentação: https://www.gov.br/ds/components/menu
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/menu?ref_type=heads
- [x] **Loading** — geração 1. `.br-loading` (spinner indeterminado sm/md com
      role=status; progresso circular determinado 0–100% reinterpretado em SVG com
      role=progressbar); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/loading
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/loading?ref_type=heads
- [x] **Magic Button** — geração 1. FAB `.br-magic-button` (anel de suporte +
      botão circular com ícone; tamanhos small/medium/large; icon-agnóstico via
      children); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/magic-button
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/magic-button?ref_type=heads
- [x] **Message** — geração 1. `.br-message` (role=alert, ícone de status FA,
      título/corpo, fechar opcional, variantes success/danger/warning/info com
      fundo tingido + faixa colorida); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/message
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/message?ref_type=heads
- [x] **Modal** — geração 1. Estende o Dialog do shadcn (Radix); `.br-modal` +
      scrim (overlay tokenizado, tamanhos xsmall–large/auto, header/body/footer,
      fechar FA, foco preso, Escape); tokens; teste + a11y. **Desbloqueia o
      Cookiebar.**
    - Documentação: https://www.gov.br/ds/components/modal
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/modal?ref_type=heads
- [x] **Notification** — geração 1. Painel `.br-notification` (surface role=region
      com header/body roláveis, para ancorar a um gatilho; compõe tab/item);
      tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/notification
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/notification?ref_type=heads
- [x] **Pagination** — geração 2. Estende o Pagination do shadcn (nav/ul/li);
      `.br-pagination` (páginas circulares small/medium/large escolhidos no nav,
      ativa com --active + aria-current, prev/next circulares em setas FA, ellipsis
      que abre a lista das páginas omitidas via Popover) + blocos da paginação
      contextual (itens por página, informação, atalho de página, setas); tokens;
      teste + a11y.
    - Documentação: https://www.gov.br/ds/components/pagination
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/pagination?ref_type=heads
- [x] **Radio** — geração 1 (`radio-group`). Estende o RadioGroup do shadcn (Radix);
      `.br-radio` (anel 24px, bolinha interna --selected, inválido, foco tracejado,
      teclado); bolinha em CSS (sem FA); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/radio
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/radio?ref_type=heads
- [x] **Scrim** — geração 1. `.br-scrim` (modos foco/inibicao/legibilidade;
      --surface-overlay-scrim; camada decorativa); tokens; teste + a11y. Ajuda a
      compor o Menu.
    - Documentação: https://www.gov.br/ds/components/scrim
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/scrim?ref_type=heads
- [x] **Select** — geração 1. Estende o Select do shadcn (Radix); `.br-select`
      (gatilho tipo input + seta FA, painel com sombra, opção selecionada com check
      FA, teclado); tokens; teste + a11y. Setup ganhou stubs de pointer/scroll.
    - Documentação: https://www.gov.br/ds/components/select
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/select?ref_type=heads
- [x] **Sign-in** — geração 2. Botão de login `.br-sign-in`: compõe o `button`
      (no DS é `.br-button.sign-in`) e redefine só o que o DS redefine —
      superfície `--gray-2` ou `primary` em azul cheio, padding 2x, gap half,
      marca em `<img>` até 20px; `inverted` por token; tipo icônico = `circle`;
      tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/sign-in
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/sign-in?ref_type=heads
- [x] **Skip-Link** — geração 1. `.br-skiplink` (oculto até o foco, desliza para o
      topo, pula ao conteúdo; permanece na árvore de a11y); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/skip-link
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/skip-link?ref_type=heads
- [x] **Step** — geração 1. Stepper `.br-step` (Steps + Step; círculos numerados
      com estados concluída/ativa/futura, linha conectora, horizontal/vertical,
      tamanhos, onSelect navegável); números (sem FA); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/step
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/step?ref_type=heads
- [x] **Switch** — geração 1. Estende o Switch do shadcn (Radix); `.br-switch`
      (trilha clara + thumb que desliza off→on, tamanhos small/medium/large, foco,
      teclado); CSS (sem FA); tokens; teste + a11y. **Desbloqueia o Cookiebar.**
    - Documentação: https://www.gov.br/ds/components/switch
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/switch?ref_type=heads
- [x] **Tab** — geração 2 (`tabs`). Estende o Tabs do shadcn (Radix); `.br-tab`
      (nav com borda inferior + rolagem, aba ativa com borda 4px + --active,
      hover/pressed, densidades, ícone, contador, inverted); tokens servidos na
      raiz; teste + a11y. Compõe o painel do Notification.
    - Documentação: https://www.gov.br/ds/components/tab
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/tab?ref_type=heads
- [x] **Table** — geração 1. Estende o Table do shadcn (semântico); `.br-table`
      (cabeçalho com fundo alternativo, hover por sobreposição, linha selecionada
      --selected, rolagem horizontal); tokens; teste + a11y. Base entregue;
      busca/top-bar ficam como composição.
    - Documentação: https://www.gov.br/ds/components/table
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/table?ref_type=heads
- [x] **Tag** — geração 2. `.br-tag` (tipos default/interactive/count/status/icon,
      cada um com a sua escala small/medium/large; ênfases success/danger/warning/
      info pelo gancho --tag-background; dispensável reaproveitando o `button`;
      `TagSelect` selecionável); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/tag
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/tag?ref_type=heads
- [x] **Textarea** — geração 1. Substituiu o textarea-template; `.br-textarea`
      (espelha o Input: foco com anel dourado, inválido; padding small/medium/large);
      tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/textarea
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/textarea?ref_type=heads
- [x] **Tooltip** — geração 2. Estende o Tooltip do shadcn (Radix); `.br-tooltip`
      (balão que serve os tokens no próprio conteúdo por sair em portal, ênfases
      info/success/warning/danger com tinta clara/escura por bloco, densidades
      small/medium/large, partes TooltipText/TooltipSubtext, seta do UIKIT nas
      quatro posições, hover/foco/Escape); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/tooltip
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/tooltip?ref_type=heads
- [x] **Upload** — geração 2. `.br-upload` (rótulo visível, input alcançável por
      teclado, área tracejada com clique + drag-drop e hover/pressed/foco,
      feedback success/danger/warning/info, texto de apoio, loading e lista de
      arquivos com tamanho, erro por arquivo e remover — reaproveitando
      list/item/divider/button/loading, ícones FA); tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/upload
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/upload?ref_type=heads
- [x] **Wizard** — geração 1. `.br-wizard` (progresso navegável, painéis role=tabpanel
      com só o ativo visível, navegação Voltar/Avançar/Concluir com onFinish);
      controlado/não; tokens; teste + a11y.
    - Documentação: https://www.gov.br/ds/components/wizard
    - Código fonte: https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core/-/tree/main/src/components/wizard?ref_type=heads

### Para cada componente
- [x] Cada um: item no `registry.json`, `pnpm registry:build`, validar `shadcn add`.

---

### Visualização dos componentes
- [x] Vitrine em página única (`app/page.tsx` + `components/showcase/`): 37 itens
      (tema + 36 componentes) em 5 categorias, cada seção com nome, descrição
      (lida do `registry.json` — fonte única) e link para a doc do DS. Todas as
      amostras usam o componente do registry → é também teste visual. A casca da
      página usa Header/Menu/Footer/SkipLink do próprio DS. `app/globals.css`
      passou a importar `registry/new-york/theme/theme.css`.
- [x] Hospedagem no Pages: `next.config.ts` com `output: "export"` +
      `basePath` (`NEXT_PUBLIC_BASE_PATH`), e o workflow agora roda `pnpm build`
      e publica `out/` (que já contém `public/` — `r/*.json` e as fontes). A
      vitrine fica na raiz do Pages e o registry segue em `/r/*.json`.
      Ainda depende da ação manual do dono (Settings → Pages = GitHub Actions).

### Revisar e ajustar componentes/blocks/tokens de acordo com o figma
- [x] **Avatar**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=75-1452&t=gTlWkJ56nt7xpHYI-4
- [x] **Breadcrumb**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=80-983&t=gTlWkJ56nt7xpHYI-4
- [x] **Card**
    - Figma: 
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=191-6752&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=191-6454&t=gTlWkJ56nt7xpHYI-4
- [x] **Carousel**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=263-2999&t=gTlWkJ56nt7xpHYI-4
- [x] **Checkbox**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-1171&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=66-48&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-1104&t=gTlWkJ56nt7xpHYI-4
- [x] **Cookiebar**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=174-230&t=gTlWkJ56nt7xpHYI-4
- [x] **DateTimePicker**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=80-1048&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=80-1032&t=gTlWkJ56nt7xpHYI-4
- [x] **Divider**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=13-164&t=gTlWkJ56nt7xpHYI-4
- [x] **Footer**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=120-410&t=gTlWkJ56nt7xpHYI-4
- [x] **Header**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=118-480&t=gTlWkJ56nt7xpHYI-4
- [x] **Input**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=20-1025&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=67-2&t=gTlWkJ56nt7xpHYI-4
- [x] **Item**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=26-633&t=gTlWkJ56nt7xpHYI-4
- [x] **List**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=26-807&t=gTlWkJ56nt7xpHYI-4
- [x] **Menu**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=118-100&t=gTlWkJ56nt7xpHYI-4
- [x] **Loading**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=75-819&t=gTlWkJ56nt7xpHYI-4
- [x] **Magic Button**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=20-32&t=gTlWkJ56nt7xpHYI-4
- [x] **Message**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=74-634&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=20-886&t=gTlWkJ56nt7xpHYI-4
- [x] **Modal**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-1355&t=gTlWkJ56nt7xpHYI-4
- [x] **Notification**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=27-4192&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=87-11&t=gTlWkJ56nt7xpHYI-4
- [x] **Pagination**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=75-1399&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=75-1302&t=gTlWkJ56nt7xpHYI-4
- [x] **Radio**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-1239&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-1174&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-1210&t=gTlWkJ56nt7xpHYI-4
- [x] **Select**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=24-393&t=gTlWkJ56nt7xpHYI-4
- [x] **Sign-in**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=126-2013&t=gTlWkJ56nt7xpHYI-4
- [x] **Skip-Link**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=152-2533&t=gTlWkJ56nt7xpHYI-4
- [x] **Step**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=190-2872&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=84-2281&t=gTlWkJ56nt7xpHYI-4
- [x] **Switch**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-1250&t=gTlWkJ56nt7xpHYI-4
- [x] **Tab**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-888&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=78-852&t=gTlWkJ56nt7xpHYI-4
- [x] **Table**
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=106-767&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=91-218&t=gTlWkJ56nt7xpHYI-4
- [x] **Tag**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=75-1228&t=gTlWkJ56nt7xpHYI-4
- [x] **Textarea**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=72-9&t=gTlWkJ56nt7xpHYI-4
- [x] **Tooltip**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=75-673&t=gTlWkJ56nt7xpHYI-4
- [x] **Upload**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=75-736&t=gTlWkJ56nt7xpHYI-4
- [x] **Wizard**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=84-2483&t=gTlWkJ56nt7xpHYI-4
- [ ] **Empty**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=136-923&t=gTlWkJ56nt7xpHYI-4
    - Item **criado** (geração 1, estende o `Empty` do shadcn com os tokens do
      gov.br) — mas **fica desmarcado**: o nó `136:923` **não desenha** um estado
      vazio; é um quadrado de 32×32 (`--icon-size-2x`) com uma `surface`
      transparente, ou seja, o espaço reservado da mídia. Não há variantes para
      conferir, e o `@govbr-ds/core` também não tem componente equivalente.
      Marcar só depois que o UIKIT desenhar o componente (ou que apontem outro
      nó). Ver `CHANGELOG.md`, item "empty".
- [x] **UI Cursor**
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=143-758&t=gTlWkJ56nt7xpHYI-4
    - **Não é componente** — o nó `143:758` é a folha de referência dos seis
      ponteiros do DS (`copy`, `default`, `grab`, `grabbing`, `not-allowed`,
      `pointer`). Item resolvido como **auditoria de token**: os três cursores
      que o core expõe como token (`--draggable-cursor`, `--ondrag-cursor`,
      `--ondrop-cursor`) já vêm no `theme.css` gerado, os outros três não têm
      token (o próprio `core.css` os escreve literalmente), e o único consumo
      que faltava — o cursor de soltar da área do `upload` — foi corrigido.
      Ver `CHANGELOG.md`, entrada "Cursores".
- [x] **Slider**
    - Item **criado** (geração 1). Os dois nós são **conclusivos**: `348:2333`
      traz as oito variantes do slider (`type=simples|composto` ×
      `position=horizontal|vertical` × `steps=true|false`) e `355:2301` traz as
      nove do manípulo (`density=high|medium|low` ×
      `states=default|hover|pressed`). O `@govbr-ds/core` **não tem** este
      componente (nem em `dist/components/`, nem uma ocorrência sequer de
      "slider" no `core.css`), então o **Figma foi a única fonte de verdade** —
      cada medida virou token cunhado e documentado. Ver `CHANGELOG.md`, item
      "slider".
    - Figma:
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=348-2333&t=gTlWkJ56nt7xpHYI-4
      - https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=355-2301&t=gTlWkJ56nt7xpHYI-4
- [x] **Grid**
    - Item **criado** (geração 1). O nó `542:2594` é **conclusivo**: quatro
      variantes de grade (`4col`/`8col`/`tv12col`/`12col`) desenhadas em 320,
      768, 1280 e 1600px, com `margin`/`column`/`gutter` medidos — 8/16/4col,
      40/24/8col, 40/24/12col e 40/40/12col. Cada medida bate com um token
      `--grid-*`, então a **auditoria do tema deu certo: nada a corrigir** no
      `scripts/generate-theme.mjs` (os 22 tokens reproduzem literalmente o
      `core-tokens.css`). Escopo escolhido: publicar só `Container` e `Row`, as
      duas peças que dependem de trocar valor por faixa de viewport — o vão de
      coluna continua sendo o `col-span-*` nativo do Tailwind, e `.col-1..12`
      **não** foi reimplementado. Ver `CHANGELOG.md`, item "grid".
    - **Auditoria de breakpoints** (rodada junto): a *densidade* do grid só muda
      em **576px** e **1280px**; **992px** não altera colunas, calha nem margem
      — no `core.css` ele só mexe no degrau de largura máxima do `.container`.
      Os `min-[576px]`/`min-[1280px]` de header, step, cookiebar, pagination,
      tabs, notification e empty conferem com o `core.css`. **Uma divergência
      real: o `wizard`**, que o DS escreve inteiro em `@media (max-width: 991px)`
      e estava em `max-[576px]:` — corrigido.
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=542-2594&t=gTlWkJ56nt7xpHYI-4
- [x] **Icon**
    - **Nenhum item novo no registry** (decisão de escopo justificada abaixo). O
      nó `24:473` é **conclusivo**: é um *component set* com uma só propriedade
      (`size`), e cada uma das nove variantes é **o mesmo glifo** (`fa-city`,
      Font Awesome Solid) desenhado como **texto**, mudando apenas o `font-size`
      — `padrão`/`base` 16, `xs` 8, `sm` 12, `lg` 20, `2x` 32, `3x` 48, `4x` 64,
      `5x` 80. Sem moldura, fundo, padding, alvo de toque, estado ou cor própria
      (o preto é amostra: o ícone herda a tinta do contexto). O nó **não** define
      alvo de toque mínimo nem decorativo × informativo.
    - **Auditoria de token: o tema está correto, nada a corrigir no gerador.** Os
      treze `--icon-size-*` reproduzem literalmente o `core-tokens.css`
      (1057–1069); o UIKIT para em `5x` e o tema vai até `10x` (o Figma só
      desenhou a faixa em uso).
    - **Auditoria dos componentes: nenhuma divergência.** Todo tamanho de ícone
      vem de `--icon-size-*` (nenhum pixel literal); `font-size` para SVG do FA
      (`height: 1em`) e `size-[…]` para SVG próprio; todo ícone é decorativo e
      coberto por `aria-hidden` próprio ou herdado do contêiner, e nenhum é a
      única indicação de estado. Nada usa `fa-lg`/`fa-2x`/prop `size` do FA
      (que só cairiam na escala do DS via `core.css`, não distribuído aqui).
    - **Escopo: auditar e documentar.** Um `<Icon>` seria um `<span>` trocando
      `size` por `font-size: var(--icon-size-*)`, empurraria `@fortawesome/*`
      para a fundação (contra a agnosticidade de avatar/tabs/switch/tag) e não
      poderia decidir a regra de a11y, que é do contexto. Conferência, convenções
      e receita em `docs/decisoes/icones-font-awesome.md`; ver `CHANGELOG.md`.
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=24-473&t=gTlWkJ56nt7xpHYI-4
- [x] **Font Type**
    - **Nenhum item novo no registry**, mas o item `theme` sobe para a **geração
      2** (decisão de escopo justificada abaixo). O nó `20:824` é **conclusivo**:
      *component set* `font-type` com 20 variantes — os papéis do DS em duas
      colunas (a `-4col` é o retrato, < 576px; a larga é o ≥ 576px). Toda medida
      cai exatamente num `--font-size-scale-*` e todo peso num `--font-weight-*`:
      `h1` Medium `up-04` → Light `up-06`; `h2` SemiBold `up-03` → Regular
      `up-05`; `h3` Bold `up-02` → Medium `up-04`; `h4` Bold `up-01` → SemiBold
      `up-03`; `h5` ExtraBold `base` → Bold `up-02` (caixa alta); `h6` ExtraBold
      `down-01` → ExtraBold `up-01` (caixa alta); mais `legend`, `input`,
      `label`, `placeholder`, `mark` e `code`. O nó **não** define entrelinha
      (tudo em `line-height` automático) e `get_variable_defs` traz só as quatro
      cores de amostra — tipografia no UIKIT é *text style*, não variável.
    - **Auditoria de token: a escala está certa, o tema é que não a aplicava.**
      Os 9 `--font-weight-*`, 15 `--font-size-scale-*` e 3
      `--font-line-height-*` (theme.css 1286–1312) reproduzem literalmente o
      `core-tokens.css` (1152–1178). Mas o `@layer base` só aplicava
      `font-family`: medido no navegador, o corpo renderizava a **16px/1.5** em
      vez dos **14px/1,45** do gov.br, e `<h1>` não recebia papel nenhum.
      Corrigido no **gerador**: `body` completo (com os aliases `--font-size`/
      `--font-weight`/`--line-height` que o DS lê — sem eles o
      `[font-weight:var(--font-weight)]` de `pagination.tsx` era declaração
      inválida) e os papéis `h1`–`h6`/`p` + classes `.h1`–`.h6`, com a media
      query em 576px. Divergência registrada: o UIKIT desenha `paragraph` em
      `up-01` na coluna larga, o `core.css` o define em `base` — seguimos o
      `core.css`.
    - **Auditoria dos componentes: duas correções.** `label.tsx` ainda tinha o
      CSS bruto do shadcn (`text-sm … font-medium`) e o UIKIT pede SemiBold em
      `base`; `datetimepicker.tsx` (174) tinha `font-normal` concorrendo com
      `[font-weight:var(--font-weight-medium)]` na mesma classe. Todo o resto do
      registry e a vitrine já usavam token, sem salto de nível de cabeçalho.
    - **Auditoria da Rawline: sem divergência.** 18 `@font-face` ↔ 18 `.woff2`,
      correspondência exata (100–900, normal e itálico); nenhum peso sem
      arquivo, nenhum arquivo órfão, e todo peso usado existe.
    - **Escopo: auditar, corrigir o tema e documentar.** O gov.br entrega
      tipografia como **CSS de elemento**, não como componente — o lugar fiel é
      o item de tema. Um `<Heading level size>` tornaria o nível do cabeçalho
      uma escolha visual (é assim que nasce salto de nível) e não alcançaria
      Markdown/CMS/HTML de terceiro. Conferência, divergência e receita em
      `docs/decisoes/tipografia-rawline.md`; ver `CHANGELOG.md`.
    - Figma: https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=20-824&t=gTlWkJ56nt7xpHYI-4

## Regras não negociáveis (checklist por componente)
- [ ] Token decide estilo — **nenhum valor literal** de cor/medida (nem cor derivada
      por opacidade sobre a paleta).
- [ ] Geometria/ARIA/ordem de foco/breakpoints vêm do **DS gov.br oficial**.
- [ ] **Estender** o componente shadcn correspondente, nunca reimplementar.
- [ ] Sem classes `dark:`.
- [ ] Acessibilidade: rótulo associado, nome acessível por controle, foco visível,
      ícone decorativo com `aria-hidden`.
- [ ] Nasce com **teste** (comportamento + a11y, não snapshot de markup).
- [ ] Marcador de geração no cabeçalho do componente + entrada no `CHANGELOG.md`.

---

## Comandos úteis

```bash
# pnpm não está no PATH direto — use corepack (ou habilite o shim uma vez):
corepack enable --install-directory "$(dirname "$(which corepack)")"

corepack pnpm install
corepack pnpm approve-builds --all      # evita exit 1 do preflight (builds ignorados)

corepack pnpm theme:build               # regenera o tema a partir do core-tokens
corepack pnpm fonts:build <dir-ttf>     # ttf -> woff2 (requer fonttools+brotli)
corepack pnpm registry:build            # gera public/r/*.json
corepack pnpm test                      # Vitest (comportamento + axe)

# regerar tema fixando a URL das fontes (tarefa 4):
RAWLINE_BASE_URL=https://<pages>/fonts/rawline corepack pnpm theme:build
```

## Gotchas do ambiente (já resolvidos, anote se reaparecerem)
- `shadcn build` **pula item sem `files`** → o tema é entregue como arquivo CSS,
  não `cssVars`.
- Fontes **não** passam pelo `files` do registry (o build inlina UTF-8 e
  corromperia binário) → hospedadas por nós, `@font-face` por URL absoluta.
- `pnpm`/`shadcn`/`create-next-app` fazem `spawn pnpm` → precisa do shim no PATH
  (ver comando acima).
- Um hook reinsere um bloco `allowBuilds` inválido no `pnpm-workspace.yaml` — o que
  vale é `onlyBuiltDependencies`.

## Como testar o ciclo de instalação localmente
```bash
# servir o registry:
cd public && python3 -m http.server 8377   # /r/theme.json, /r/button.json, /fonts/...
# num projeto Next limpo com shadcn init:
pnpm dlx shadcn@latest add http://localhost:8377/r/theme.json http://localhost:8377/r/button.json -y
# depois: adicionar @import "./theme-govbr.css" no globals.css, tsc e next build.
```
