# shadcn-govbr

Registry do [shadcn/ui](https://ui.shadcn.com/docs/registry) que distribui os
componentes do **Design System gov.br** como **código copiável** para qualquer
projeto React (Next.js, Vite, etc.). Você instala pela CLI do `shadcn` e o código
entra no seu projeto — sem virar dependência de runtime.

> [!WARNING]
> **Projeto não oficial.** Não é mantido, endossado ou afiliado ao SERPRO nem ao
> Governo Federal. É um empacotamento comunitário do DS gov.br para o ecossistema
> shadcn/ui. Para o material oficial, consulte [gov.br/ds](https://www.gov.br/ds).

## Vitrine

Todos os itens renderizados numa página só, com nome, descrição e link para a
documentação do DS: **<https://juceza.github.io/shadcn-govbr/>**. As amostras usam
o componente publicado no registry, então a vitrine também serve de teste visual.

## Créditos e licenças

Todo o valor de design vem do trabalho do **SERPRO** e da comunidade gov.br:

- **[@govbr-ds/core](https://gitlab.com/govbr-ds/bibliotecas/css/govbr-ds-core)**
  (tokens) e os **webcomponents** do gov.br — licença **MIT**. É a fonte de verdade
  dos tokens e do comportamento reproduzidos aqui.
- **Fonte Rawline** — licença **SIL Open Font License (OFL)**, que permite o
  self-host feito neste registry (arquivo `OFL.txt` incluído em
  `public/fonts/rawline/`). Ver
  [`docs/decisoes/tipografia-rawline.md`](./docs/decisoes/tipografia-rawline.md)
  — que também documenta a **fundação Font Type**: a escala
  `--font-size-scale-*`/`--font-weight-*`/`--font-line-height-*` e os papéis
  `h1`–`h6`/`p` servidos pelo tema (não há item `typography` no registry, e o
  porquê).
- **[Font Awesome Free](https://fontawesome.com/)** — ícones sob **CC BY 4.0**,
  código sob **MIT**. Distribuído no modo SVG via npm (`@fortawesome/react-fontawesome`)
  como dependência dos itens que embutem ícone (ex.: `accordion`). Ver
  [`docs/decisoes/icones-font-awesome.md`](./docs/decisoes/icones-font-awesome.md)
  — que também documenta a **fundação Icon**: a escala `--icon-size-*` servida
  pelo tema (não há item `icon` no registry, e o porquê) e as convenções de
  tamanho, cor e acessibilidade de ícone.
- O código deste registry (componentes, gerador de tema, scripts) é
  disponibilizado sob a licença deste repositório.

## Instalação

Os itens são servidos pelo GitHub Pages do projeto:
`https://juceza.github.io/shadcn-govbr/r/`.

### 1. Tema (obrigatório primeiro)

O tema traz os tokens do gov.br, os `@font-face` da Rawline e os papéis
tipográficos do DS (`h1`–`h6`, `p` e o corpo em 14px/1,45). Todos os componentes
dependem dele.

```bash
pnpm dlx shadcn@latest add https://juceza.github.io/shadcn-govbr/r/theme.json
```

Isso cria `app/theme-govbr.css`. **É preciso ligar o import manualmente** — o
`shadcn` copia o arquivo, mas não adiciona o `@import` no seu CSS global. No topo
do seu `app/globals.css` (logo após o `@import "tailwindcss";`), adicione:

```css
@import "./theme-govbr.css";
```

> Sem esse passo, os tokens (`--primary`, `--interactive`, fontes…) não são
> aplicados e os componentes ficam sem estilo. É uma lacuna conhecida do
> `registry:file` — ele não religa imports sozinho.

### 2. Componentes

Depois do tema, adicione os componentes que quiser:

```bash
pnpm dlx shadcn@latest add https://juceza.github.io/shadcn-govbr/r/button.json
```

### Via namespace (opcional)

Se preferir o formato curto `@shadcn-govbr/button`, registre o namespace no seu
`components.json`:

```json
{
  "registries": {
    "@shadcn-govbr": "https://juceza.github.io/shadcn-govbr/r/{name}.json"
  }
}
```

E então:

```bash
pnpm dlx shadcn@latest add @shadcn-govbr/theme @shadcn-govbr/button
```

## Itens disponíveis

<!-- itens:início (gerado por scripts/generate-readme.mjs) -->

| Item | Tipo | Geração | Descrição |
| ---- | ---- | ------- | --------- |
| `theme` | `registry:theme` | 2 | Tokens do Design System gov.br (@govbr-ds/core@3.7.0) como tema shadcn/ui: camada canônica completa + ponte semântica + utilitários Tailwind v4. Gerado por scripts/generate-theme.mjs. |
| `grid` | `registry:ui` | 1 | Fundação de layout gov.br: `Container` (margem lateral e largura máxima por faixa) e `Row` (número de colunas e calha por faixa), ambos servindo os tokens --grid-margin/--grid-gutter/--grid-columns/--grid-maxwidth. Faixas do UIKIT: portrait <576px (4 colunas, calha 16px, margem 8px), tablet 576–1279px (8 colunas, 24px, 40px), desktop 1280–1599px (12 colunas, 24px, 40px, conteúdo até 1200px) e tv >=1600px (12 colunas, 40px, 40px, conteúdo até 1520px). Não reimplementa `.col-1..12`: o vão de coluna é o utilitário nativo `col-span-*` do Tailwind. `fluid` remove a trava de largura e `asChild` preserva a semântica do elemento. Sem equivalente no shadcn. |
| `button` | `registry:ui` | 1 | Botão gov.br: variantes primary, secondary, tertiary, danger, success, warning, info; densidades xsmall/small/medium/large; formas block e circle; estados hover/pressed por sobreposição (nas opacidades do UIKIT), actived (--active), focus-visible (outline tracejado), disabled e loading com o anel de 24px do DS. Estende o Button do shadcn. |
| `accordion` | `registry:ui` | 1 | Desencorajado pelo gov.br: para conteúdo novo, o DS recomenda o padrão Collapse (utilitário JS Accordion); mantido para compatibilidade. Sanfona gov.br: lista de itens expansíveis com seta (Font Awesome) que gira ao abrir, título em semibold quando ativo, foco tracejado e mostra/esconde sem animação (fiel ao.br-accordion). Estende o Accordion do shadcn (Radix). Primeiro componente a embutir ícone — traz o Font Awesome como dependência. |
| `avatar` | `registry:ui` | 1 | Avatar gov.br: círculo com imagem, iniciais ou ícone; tamanhos small (40px), medium (100px) e large (160px); tipos icon (azul) e letter (violeta com texto claro, como o UIKIT desenha as iniciais); ícone dimensionado pelos --avatar-icon-* do DS; cores e tipografia via token. Estende o Avatar do shadcn (Radix). Icon-agnóstico — não força o Font Awesome. |
| `breadcrumb` | `registry:ui` | 1 | Trilha de navegação gov.br: nav > ol semântico com rolagem horizontal (sem quebra de linha), slot BreadcrumbHome para o botão circular de página inicial, links com truncamento, página atual focalizável com aria-current e separadores em angle-right (Font Awesome). Estende o Breadcrumb do shadcn. Embute ícone — traz o Font Awesome como dependência. |
| `card` | `registry:ui` | 1 | Cartão gov.br: superfície com sombra (--surface-shadow-sm), sem borda nem cantos arredondados, padding servido pelo token --card-padding. Título em --font-size-scale-up-02/bold e subtítulo em --font-size-scale-down-01, como o UIKIT. Prop hFixed para o card de altura fixa (conteúdo rolável em --card-height-fixed). Subcomponentes Header/Title/Description/Action/Content/Footer. Estende o Card do shadcn (mesma API). |
| `carousel` | `registry:ui` | 1 | Carrossel gov.br: slideshow com transição de fade (embla-carousel-fade), setas laterais no botão terciário circular do DS (chevron, Font Awesome), indicadores de passo (dots) nas cores do.br-step simple e navegação por teclado. Estende o Carousel do shadcn (embla). Embute ícone — traz o Font Awesome. |
| `checkbox` | `registry:ui` | 1 | Caixa de seleção gov.br: caixa 24px (ou small 20px) clara em qualquer estado, marca em --selected quando marcada e caixa preenchida só no indeterminado, hover por sobreposição, estados válido/inválido pela troca do token --border-color, marca desenhada em SVG (sem Font Awesome), foco tracejado. Estende o Checkbox do shadcn (Radix). Componha o rótulo com o item `label`. |
| `datetimepicker` | `registry:ui` | 1 | Seletor de data/hora gov.br: Popover (Radix) + Calendar (react-day-picker) estilizado com os tokens que o DS aplica ao flatpickr; campo (Input) + botão de calendário (Font Awesome), locale pt-BR e modos date/datetime. Fundação idiomática shadcn no lugar do flatpickr do DS. |
| `divider` | `registry:ui` | 1 | Divisor gov.br: linha horizontal/vertical com espessuras sm/md/lg (1/2/4px), traço sólido ou tracejado, variante com rótulo central e prop inverted para fundo escuro (troca o token --border-color para --pure-0). Estende o Separator do shadcn (Radix). |
| `footer` | `registry:ui` | 1 | Rodapé de página gov.br: logo, seis colunas de links no desktop que viram sanfona no mobile (<details> nativo, acessível, com chevron do Font Awesome), redes sociais em alvo circular (icon-agnóstico via children) ao lado das assinaturas e barra de licença ao pé; divisor superior embutido e paleta invertida opcional. |
| `header` | `registry:ui` | 1 | Cabeçalho de página gov.br: shell estrutural com header-top (logo/assinatura com divisor + hiperlinks, funcionalidades em botão circular e login) e header-bottom (gatilho de menu + título/subtítulo + busca), nos breakpoints do DS (576px/1280px); variante compact e busca em camada sobre o cabeçalho no mobile. Compõe os primitivos menu, input, sign-in e avatar. Sem Font Awesome próprio. |
| `input` | `registry:ui` | 1 | Campo de entrada gov.br: tamanhos small/medium/large/highlight (este com fundo --gray-2, sem borda e recuo maior), borda e tipografia em token, placeholder itálico em base, hover por sobreposição, foco com anel dourado (box-shadow), bordas de feedback success/danger/warning/info e estado inválido via aria-invalid. Estende o Input do shadcn (mesma API). Componha o rótulo com o item `label`. |
| `item` | `registry:ui` | 1 | Linha de lista gov.br: unidade base (.br-item) usada por List/Menu; composável via asChild (li/a/button), com estado interativo (hover, pressed, cursor, foco tracejado), estados selected/active (fundo --selected/--active com a tinta clara do DS) e desabilitado. Padding, foco e cores servidos por token (--item-padding-x/y, --focus-offset). |
| `list` | `registry:ui` | 1 | Lista gov.br: container semântico (.br-list, <ul> por padrão) que agrupa itens, com cabeçalho opcional (ListHeader), orientação horizontal (cabeçalho na fileira inteira, linhas em flex:1 com min-height 56px), densidade por linhas (one/two/three) e sublista recuada com transição. Compõe com os itens `item` e `divider`. |
| `loading` | `registry:ui` | 1 | Indicador de carregamento gov.br: spinner indeterminado (sm/md, uma volta a cada 1,3s como o spinAround do DS) com role=status e progresso circular determinado (0–100%) com role=progressbar. Diâmetros, traço e camada servidos por token (--loading-diameter, --loading-stroke, --loading-indetermined-diameter-sm/md); sem Font Awesome. |
| `magic-button` | `registry:ui` | 1 | Botão de ação flutuante (FAB) gov.br: anel de suporte com sombra (feito de padding, como no DS) envolvendo o botão; formatos circular e pílula com rótulo; tamanhos small/medium/large por token (--magic-size/--magic-support-size); hover e pressed por sobreposição e foco tracejado fora do anel. Icon-agnóstico (ícone via children) — sem Font Awesome. Exige aria-label no formato circular. |
| `menu` | `registry:ui` | 1 | Menu de navegação gov.br: estende o Dialog do shadcn (Radix) como painel de tela cheia sobre scrim, com foco preso e Escape; header/body/footer, itens (asChild) com estados active (--active com tinta clara) e disabled, pastas colapsáveis (<details>) e densidade small/medium/large pelo token --menu-item-padding. Embute ícones (Font Awesome). Base do Header. |
| `message` | `registry:ui` | 1 | Mensagem de feedback (alerta) gov.br: role=alert com ícone de status (Font Awesome), título, corpo e fechar opcional; variantes success/danger/warning/info com fundo tingido (--message-background) e ícone na cor do estado (no warning, na tinta padrão), sem faixa colorida — fiel ao.br-message. Embute ícone — traz o Font Awesome. |
| `modal` | `registry:ui` | 1 | Modal/diálogo gov.br: overlay (scrim tokenizado) na camada --z-index-layer-4, foco preso e Escape, caixa de cantos retos com larguras xsmall/small/medium/large/auto pelo token --modal-size, cabeçalho com fechar e título truncado, corpo rolável (barra em --gray-10/30/40) e rodapé com ações à direita. Estende o Dialog do shadcn (Radix). Embute ícone (fechar) — traz o Font Awesome. |
| `notification` | `registry:ui` | 1 | Painel de notificações gov.br: superfície (role=region) com sombra, cabeçalho, corpo e marcador de não lida (NotificationStatus) para ancorar a um gatilho (sino). Largura, altura e padding servidos por token (--notification-width/height/padding), com o painel em tela cheia abaixo de 576px; o padding vai para as linhas, como no DS. Compõe com `tab` e `item`. Cores em token; sem Font Awesome. |
| `pagination` | `registry:ui` | 2 | Paginação gov.br: nav semântico com páginas circulares nos tamanhos do DS (--pagination-small/medium/large = 24/32/40px, escolhidos no nav como.br-pagination.small\|medium\|large) afastadas por --pagination-margin, página ativa (--active) com aria-current, prev/next circulares em setas (Font Awesome) e ellipsis que abre a lista das páginas omitidas (Popover do shadcn, role=menu, rolagem em --gray-10/30/40). Traz também os blocos da paginação contextual — itens por página, informação do intervalo, atalho de página (largura em --pagination-select-width, corte em 576px) e par de setas. Estende o Pagination do shadcn. Embute ícone — traz o Font Awesome. |
| `radio-group` | `registry:ui` | 1 | Grupo de opções exclusivas gov.br: anel de 24px (ou small 20px) com bolinha interna em --selected quando marcado, hover por sobreposição, estados válido/inválido pela troca do token --border-color, foco com borda --focus e anel por box-shadow, layout vertical ou em linha por orientation, navegação por teclado. Estende o RadioGroup do shadcn (Radix). Bolinha em CSS — sem Font Awesome. Componha o rótulo com o item `label`. |
| `scrim` | `registry:ui` | 1 | Sobreposição utilitária gov.br: modos foco (backdrop full-screen), inibicao (esmaece um container) e legibilidade (faixa de texto sobre imagem). Camada de escurecimento decorativa; usa --surface-overlay-scrim. Sem Font Awesome. |
| `select` | `registry:ui` | 1 | Campo de seleção gov.br: gatilho que reusa o campo do item `input` (tamanhos, hover, foco dourado e feedback success/danger/warning/info) com a seta em slot de 32px, e painel `.br-list` na largura do campo — sombra --select-shadow, divisor --select-divider entre as linhas, rolagem nativa com a barra do DS, opção selecionada em --selected com tinta clara e rótulo de grupo no padrão `.br-item.highlighted`. Estende o Select do shadcn (Radix). Embute ícone — traz o Font Awesome. |
| `sign-in` | `registry:ui` | 2 | Botão de login gov.br: no DS o sign-in é um `.br-button` com a classe `sign-in`, então ele compõe o item `button` e só redefine o que o DS redefine — superfície clara (--gray-2) ou azul cheia (ênfase `primary`), padding de 16px, gap de 4px e marca em `<img>` limitada a 20px. Densidades xsmall–large, tipo icônico via `circle`, `block`, `loading` e `asChild` vêm do button; a prop `inverted` traz a versão de fundo escuro por troca de token (sem classes `dark:`). Icon-agnóstico — sem Font Awesome. |
| `skip-link` | `registry:ui` | 1 | Barra de atalhos de navegação gov.br: um menubar de links que fica fora da tela até receber foco e desliza do topo, permitindo pular direto ao conteúdo, à navegação ou à busca (a11y de teclado). Reaproveita item e tag; a tecla de acesso aparece numa etiqueta. Variante full (barra horizontal única) e o padrão empilhado do core. Cores e medidas em token; sem Font Awesome. |
| `step` | `registry:ui` | 2 | Indicador de etapas (stepper) gov.br: tipos numerado, com ícone, vazio, simples (pontinhos) e textual ("n/total"); etapa atual em --active, linha conectora, rótulo acima/abaixo/à esquerda/à direita, orientação horizontal/vertical, tamanhos, situações (sucesso/informação/atenção/erro) em selo, hover/pressed/desabilitada, versão rolável e superfície escura por token. Estrutura e ARIA do DS (listbox de opções). Embute ícone nos selos — traz o Font Awesome. |
| `switch` | `registry:ui` | 2 | Interruptor (on/off) gov.br: trilha clara com borda e thumb que desliza mudando de cor (--off cinza → --on azul); tamanhos small/medium/large, hover/pressed por gradiente na cor do estado, foco com borda --focus e anel, marca ✓/✗ opcional (`icon`) e texto de estado (`SwitchStatus`). Estende o Switch do shadcn (Radix). Sem Font Awesome. |
| `slider` | `registry:ui` | 1 | Controle deslizante gov.br: trilha de 4px em --off com preenchimento em --selected a 50%, manípulo circular em --selected com véu branco no hover (16%) e no pressionado (65%), densidades high/medium/low (16/20/24px), faixa única ou dupla, orientação horizontal ou vertical (mínimo em cima, como o UIKIT desenha), variante com passos (`steps`) recortando a trilha, régua de referência decorativa (`SliderScale`), rótulo por aria-labelledby (`SliderLabel`) e a variante composta: `SliderField` agrupa o valor e a faixa de um `Slider` com um ou mais `SliderInput` (campo numérico editável, com limite pelo manípulo vizinho e arredondamento ao passo). O `Slider` funciona sozinho, sem o wrapper; o `SliderInput` exige um. Estende o Slider do shadcn (Radix): arrastar, teclado e faixa dupla vêm do Radix. Sem Font Awesome. |
| `tabs` | `registry:ui` | 2 | Abas gov.br: navegação com borda inferior e rolagem horizontal, aba ativa com borda de 4px e cor --active, hover/pressed por sobreposição e foco tracejado recuado; densidades small/medium/large, ícone decorativo opcional (empilhado abaixo de 576px), contador (.results) com texto acessível e variante inverted para fundo escuro. Estende o Tabs do shadcn (Radix). Sem Font Awesome. |
| `table` | `registry:ui` | 1 | Tabela gov.br: elementos semânticos (thead/tbody/tr/th/td) com cabeçalho em fundo alternativo e rótulos no azul interativo, coluna ordenável com hover/pressed, hover por sobreposição, linha selecionada (--selected) com paleta clara, densidades small/medium/large e container com rolagem horizontal; casca opcional com barra de topo (título + ações) e barra de rodapé para a paginação. Estende o Table do shadcn. Sem Font Awesome. |
| `empty` | `registry:ui` | 1 | Estado vazio ("não encontramos o que você está procurando") com os tokens gov.br: mídia, título, descrição e ação centralizados, respiro --empty-padding que abre no breakpoint de 576px, sem borda nem cantos arredondados, e a descrição na mesma tinta do título (o DS não expõe texto esmaecido). Anunciado por role=status/aria-live quando aparece depois de uma busca (prop announce). A ilustração é conteúdo do consumidor (EmptyMedia) — não vem embutida. Estende o Empty do shadcn (mesma anatomia e mesmos data-slot), com EmptyTitle composável por asChild para o título entrar na hierarquia de cabeçalhos. |
| `tag` | `registry:ui` | 2 | Etiqueta/chip gov.br: tipos default (texto), interactive (dispensável, com botão de remover), count (contagem), status (bolinha) e icon (redonda só com ícone), cada um com sua escala de densidade small/medium/large; ênfases success/danger/warning/info pelo gancho --tag-background; ícone decorativo e nome acessível por srLabel; estado desabilitado. TagSelect traz a etiqueta selecionável (checkbox/radio) com hover/pressed, foco tracejado e marca de seleção. Reaproveita o Button do registry no dispensador. Sem Font Awesome. |
| `textarea` | `registry:ui` | 1 | Área de texto gov.br: espelha o Input (fundo, borda, placeholder itálico, hover por sobreposição, foco com anel dourado, bordas de feedback success/danger/warning/info e inválido via aria-invalid) com padding por tamanho small/medium/large. Estende o Textarea do shadcn (mesma API). Sem Font Awesome. |
| `tooltip` | `registry:ui` | 2 | Desencorajado pelo gov.br: mantido só para compatibilidade e será removido numa versão futura do DS, sem substituto publicado ainda. Dica (tooltip) gov.br: balão que serve o bloco de tokens do.br-tooltip no próprio conteúdo (ele sai num portal) — ênfases info/success/warning/danger pelo gancho --tooltip-background, com o amarelo do warning trocando a tinta para o bloco -light como o core faz, densidades small/medium/large (8/12/16px, as do UIKIT), raio --surface-rounder-sm, sombra --surface-shadow-sm, camada --z-index-layer-1 e seta na cor do balão nas quatro posições. Traz as partes TooltipText (texto principal) e TooltipSubtext (texto auxiliar). Abre por hover e por foco de teclado, associa por aria-describedby e fecha por Escape. Estende o Tooltip do shadcn (Radix). Sem Font Awesome. |
| `upload` | `registry:ui` | 3 | Campo de envio de arquivos gov.br: rótulo visível, input de arquivo alcançável por teclado, área tracejada de clicar/soltar com hover, pressed, arrastando (com o cursor copy do token --ondrop-cursor) e foco de teclado espelhado, feedback success/danger/warning/info na borda, texto de apoio, estado de carregamento e lista de arquivos com tamanho, erro por arquivo e remover. Reaproveita os itens list, item, divider, button e loading. Embute ícone (Font Awesome). |
| `wizard` | `registry:ui` | 2 | Fluxo multi-etapas gov.br: progresso composto com o item `step` (etapa atual em --active, etapas desabilitadas, linha conectora), painéis roláveis com foco movido a cada troca de etapa e rodapé de navegação Cancelar/Voltar/Avançar/Concluir com o item `button`. Orientação horizontal ou vertical, modo reduzido (sem rótulos) e, abaixo de 576px, navegação em botões circulares com setas. Controlado ou não. |
| `cookiebar` | `registry:ui` | 1 | Aviso de cookies gov.br: barra fixa no rodapé (role=region) com título, corpo e ações (aceitar/configurar) alinhadas à direita, sombra e camada servidas pelos tokens --cookiebar-shadow/--cookiebar-layer e escala tipográfica que sobe a partir de 576px. O gerenciador completo de grupos é composto com modal/switch/list. Sem Font Awesome. |

<!-- itens:fim -->

Cada item carrega um marcador de **geração** no cabeçalho do arquivo e uma entrada
no [CHANGELOG.md](./CHANGELOG.md) — assim dá para saber qual versão de um item um
projeto consumidor possui.

A tabela acima é gerada do `registry.json` por `pnpm readme:build` — edite a
descrição no `registry.json`, não aqui. O que ainda falta está no
[TASKS.md](./TASKS.md).

## Contribuindo

Regras não negociáveis para qualquer novo componente (checklist completo em
[TASKS.md](./TASKS.md)):

- **Token decide estilo** — nenhum valor literal de cor/medida; tudo via
  `var(--token-govbr)`.
- **Geometria, ARIA, ordem de foco e breakpoints** vêm do DS gov.br oficial
  (documentação + código fonte dos webcomponents), não de aproximação visual.
- **Estender** o componente shadcn correspondente, nunca reimplementar do zero.
- **Sem classes `dark:`** enquanto o DS não definir a paleta escura.
- **Acessibilidade:** rótulo associado, nome acessível por controle, foco visível,
  ícone decorativo com `aria-hidden`.
- Nasce com **teste** de comportamento + a11y (Vitest + vitest-axe), não snapshot
  de markup.
- Marcador de geração no cabeçalho + entrada no `CHANGELOG.md`.

## Desenvolvimento

```bash
corepack pnpm install
corepack pnpm theme:build      # regenera o tema a partir do @govbr-ds/core
corepack pnpm registry:build   # gera public/r/*.json
corepack pnpm readme:build     # regera a tabela de itens deste README
corepack pnpm test             # Vitest (comportamento + axe)
corepack pnpm dev              # vitrine em http://localhost:3000
corepack pnpm build            # export estático da vitrine em out/ (inclui public/)
```

A vitrine vive em [`app/page.tsx`](./app/page.tsx) +
[`components/showcase/`](./components/showcase/): as amostras ficam em
`components/showcase/demos/*.tsx` (uma categoria por arquivo) e as descrições vêm
do `registry.json`, para não haver duas fontes de verdade. Ao adicionar um
componente ao registry, acrescente também a amostra dele na categoria adequada.

Vitrine e registry são publicados juntos no GitHub Pages via
[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) a cada push na
`main`: o workflow roda `theme:build` → `registry:build` → `test` → `build` e
envia `out/` (que já contém `public/`, ou seja, `r/*.json` e as fontes).
