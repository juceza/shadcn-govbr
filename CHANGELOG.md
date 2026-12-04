# Changelog

Registro de mudanças dos itens do registry **shadcn-govbr**. Cada item carrega um
marcador de geração para responder "qual geração deste item um projeto consumidor
possui?".

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Alterado

- **`accordion` e `tooltip` marcados como desencorajados.** As diretrizes novas
  do DS gov.br (conteúdo da versão 4) desencorajam os dois componentes. O
  `accordion` cede lugar ao padrão Collapse (utilitário JS Accordion); o
  `tooltip` fica só por compatibilidade e será removido numa versão futura, sem
  substituto publicado. O aviso abre a descrição dos itens no `registry.json`
  (e, com isso, na vitrine e no README) e o cabeçalho dos componentes. O código
  não mudou — a geração continua a mesma.
- **Tokens continuam no `@govbr-ds/core` 3.7.0.** A versão 4
  (`4.0.0-next.11`) só publica os fundamentos, sem as classes dos componentes,
  e renomeou todas as variáveis para o prefixo `--br-` sem tabela de migração.
  A 3.7.0 segue sendo a versão `latest` e a que está em produção no governo,
  então o tema não foi regerado.

### Adicionado

- **`readme:build` — a tabela de itens do README passou a ser gerada.** As
  descrições dos itens já vivem no `registry.json` (é de lá que a vitrine as
  lê); a tabela do `README.md` era uma **segunda cópia, mantida à mão**, e
  defasou ao longo da revisão contra o Figma: faltavam `slider`, `grid` e
  `empty`, e várias descrições afirmavam o contrário do código — `step` com
  etapa "concluída" (estado removido por ser invenção nossa), `select` com
  "opção selecionada com check" (o check saiu), `sign-in` "transparente" (ganhou
  superfície), `radio-group` com "foco tracejado" (virou borda + anel) e
  `breadcrumb` com separador "chevron" (é `angle-right`).
  - `scripts/generate-readme.mjs` reescreve a tabela entre os marcadores
    `<!-- itens:início -->` / `<!-- itens:fim -->`, movendo a geração para
    coluna própria. `--check` só verifica e sai com 1 se estiver defasado.
  - `scripts/generate-readme.test.ts` falha se o README sair de sincronia — o
    `vitest.config.ts` passou a incluir `scripts/**/*.test.{ts,tsx}`. Como o
    workflow de deploy roda `test`, a defasagem não passa mais para a `main`.
  - O roadmap obsoleto ("1ª leva: Input e Checkbox") saiu do README.

### Corrigido

- **`sign-in`: marcador de geração corrigido para 2.** A revisão contra o UIKIT
  (que fez o item compor o `button` e ganhar superfície) bumpou o CHANGELOG mas
  deixou o cabeçalho do componente e a descrição no `registry.json` em "geração
  1" — justamente o dado que responde "qual geração deste item eu tenho?".
  Achado pela auditoria feita ao gerar o README.

- **`grid` (geração 1):** fundação de layout do gov.br. **Não há componente
  correspondente no shadcn/ui** — não existe o que estender.

  **O que o nó `542:2594` mostrou (conclusivo).** É um conjunto de quatro
  variantes de *grade de layout*, cada uma desenhada na largura representativa
  da sua faixa, com os retângulos `margin`, `column` e `gutter` medidos:

  | variante | largura | margem | calha | colunas | conteúdo |
  | --- | --- | --- | --- | --- | --- |
  | `type=4col` | 320px | 8px | 16px | 4 × 64px | 304px |
  | `type=8col` | 768px | 40px | 24px | 8 × 65px | 688px |
  | `type=12col` | 1280px | 40px | 24px | 12 | 1200px |
  | `type=tv12col` | 1600px | 40px | 40px | 12 × 90px | 1520px |

  Não há grade aninhada e `get_variable_defs` devolve `{}` (os retângulos são
  cor crua de anotação, sem variável ligada). Mesmo assim a conferência é
  conclusiva pela geometria: cada medida bate **exatamente** com um token
  `--grid-*` que o tema já serve — `--grid-portrait-margin: 8px`,
  `--grid-portrait-gutter: 16px`, `--grid-portrait-columns: 4`,
  `--grid-tablet-*` (40/24/8), `--grid-desktop-*` (40/24/12) e `--grid-tv-*`
  (40/40/12); e `1280 − 2×40 = 1200 = --grid-desktop-maxwidth`,
  `1600 − 2×40 = 1520 = --grid-tv-maxwidth`.

  **Auditoria de token: o tema está correto, nada a corrigir no gerador.** Os 22
  tokens `--grid-*` do `registry/new-york/theme/theme.css` reproduzem
  literalmente o `@govbr-ds/core/dist/core-tokens.css` (linhas 1179–1204).

  **Decisão de escopo (por que só `Container` e `Row`).** O grid do gov.br é um
  sistema à la Bootstrap (`.container`, `.row`, `.col-1..12`, `.col-sm-*`…) e
  este registry é sobre Tailwind v4, onde a maior parte disso já é utilitário
  nativo. Publicar `.col-1..12` seria reimplementar `col-span-*`; publicar nada
  deixaria o consumidor escrevendo à mão as quatro faixas de margem, calha e
  colunas. Ficamos no meio: **entregamos só o que não dá para escrever com
  utilitário** — os valores que trocam por faixa de viewport.
  - **`Container`** — `mx-auto w-full`, margem lateral `--grid-margin` por faixa
    e trava de largura por faixa. Serve também `--grid-gutter` e
    `--grid-columns` como custom properties, para o consumidor usá-los em
    qualquer utilitário (`gap-y-[var(--grid-gutter)]`). `fluid` = o
    `.container-fluid` do DS (mantém a margem, tira a trava). `asChild`
    (Radix Slot) para o container ser um `<main>`/`<section>` sem `<div>` extra.
  - **`Row`** — `display: grid` com
    `grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr))` e
    `column-gap: var(--grid-gutter)`. Serve os tokens de densidade sozinho, para
    funcionar fora de um `Container`. **Não** usa a margem negativa + padding do
    `.row` do core.css: `gap` faz o mesmo sem vazar para fora da linha. Os
    filhos usam `col-span-*` nativo — como só existem 4 colunas abaixo de 576px
    e 8 até 1279px, vãos maiores precisam ser responsivos
    (`col-span-4 min-[1280px]:col-span-8`). Nada de `order-*`: a ordem do DOM é
    a ordem de leitura.
  - **Não publicamos `Col`** nem as variantes `.container-sm/-md/-lg/-xl`.

  **Divergência deliberada em relação ao `.container` do core.css.** O core.css
  trava a largura em degraus — `calc(--grid-breakpoint-{sm,md,lg,xl} −
  --grid-{...}-margin)` = 536 / 952 / 1240 / 1560px — o que faria o conteúdo
  ocupar 536px numa viewport de 768px. **O UIKIT não desenha isso**: desenha
  sempre "viewport menos as margens", com o conteúdo limitado a 1200px
  (desktop) e 1520px (tv). O próprio DS é incoerente aqui — seu token
  `--grid-breakpoint-lg-max-width` vale **1200px**, e não os 1240px que o
  `.container` calcula. Seguimos o UIKIT e os tokens `--grid-*-maxwidth`: como a
  caixa é `border-box`, a trava é
  `max-width: calc(var(--grid-maxwidth) + 2 * var(--grid-margin))`, o que deixa
  o **conteúdo** exatamente na medida desenhada.

  Estilo 100% lastreado em token, sem `dark:`, sem ícone (nada de Font Awesome).
  Nasce com teste (comportamento + a11y por `vitest-axe`) e com amostra na
  vitrine, na categoria **Fundação**.

- **`slider` (geração 1):** controle deslizante do gov.br. **Estende o `Slider`
  do shadcn/ui** (Radix Slider) — mesma anatomia e os mesmos `data-slot`
  (`slider`/`slider-track`/`slider-range`/`slider-thumb`) — trocando o tema do
  shadcn pelos tokens do `@govbr-ds/core`. Arrastar, teclado (setas, Home/End,
  PageUp/PageDown), faixa dupla e orientação vertical vêm do Radix; **nada
  disso foi reimplementado**.

  **O Figma é a única fonte de verdade neste item.** O `@govbr-ds/core`
  instalado **não tem** o componente: `dist/components/` não traz uma pasta
  `slider` e `grep -c slider dist/core.css` devolve **0**. Não há, portanto,
  `slider.css` de onde extrair classe, medida ou estado — tudo abaixo foi
  medido nos nós do UIKIT.

  **O que os nós do UIKIT mostraram:**
  - **`348:2333` (`slider`)** — oito variantes, o produto de três eixos:
    `type=simples|composto` (um ou dois manípulos), `position=horizontal|
    vertical` e `steps=true|false`. A anatomia é sempre a mesma: rótulo
    (`font-type`, 14px semibold, `Gray/gray-80`) → controle (trilha + manípulo)
    → régua de referência (`0 · 20 · 40 · 60 · 80 · 100`, 14px regular) → e uma
    caixa `input` ao lado mostrando o valor (à direita na faixa única; uma de
    cada lado na faixa dupla; embaixo na vertical).
  - **`355:2301` (`slider-control`)** — nove variantes, o produto de
    `density=high|medium|low` (círculo de **16 / 20 / 24 px**) por
    `states=default|hover|pressed`. Não há estado de foco desenhado.
  - **A régua vertical tem o mínimo em cima** (0 no topo, 100 embaixo) e o
    preenchimento desce do topo até o manípulo.

  **Medidas lidas do Figma (e conferidas por amostragem de pixel na renderização
  do nó, para não depender do gerador de código):**
  - trilha: **4px** de altura, cantos `rx=2` (ou seja, totalmente arredondada),
    cor **`#CCCCCC` = `Gray/gray-20`**;
  - preenchimento: **`#2670E8` = `Blue Warm Vivid/blue-warm-vivid-50` a 50%**
    (amostra `rgb(133,170,230)` sobre fundo `rgb(229,229,229)` → α = 0,5026);
  - manípulo: círculo cheio na mesma `blue-warm-vivid-50`;
  - hover do manípulo: véu **branco a 0,16** (o SVG do overlay traz
    `opacity="0.16"`; amostra `rgb(73,135,236)` → α = 0,161);
  - pressionado: véu **branco a 0,65** (`opacity="0.65"`; amostra
    `rgb(179,205,247)` → α = 0,65);
  - variante `steps=true`: a trilha é **recortada** por vãos de **1px** a cada
    passo (no Figma isso é um `mask-image`, não um traço pintado por cima).

  **Tokens cunhados — e de onde veio cada valor.** Como não há `slider.css`, os
  nomes foram cunhados aqui seguindo a nomenclatura do DS; a raiz **serve**
  todos eles e trilha/preenchimento/manípulo apenas **consomem**:
  - `--slider-thumb-high: var(--spacing-scale-2x)` (16px) — densidade alta do
    `slider-control`;
  - `--slider-thumb-medium: var(--spacing-scale-2xh)` (20px) — densidade média,
    a que todas as variantes do nó `slider` usam; é o padrão;
  - `--slider-thumb-low: var(--spacing-scale-3x)` (24px) — densidade baixa;
  - `--slider-thumb-size` — o valor escolhido pela variante `density`;
  - `--slider-track-size: var(--spacing-scale-half)` (4px) — altura da trilha
    na horizontal, largura na vertical;
  - `--slider-step-gap: var(--surface-width-sm)` (1px) — o vão entre passos;
  - `--slider-fill-opacity: 0.5` — **o único valor sem token de origem**: a
    escala `--surface-opacity-*` do tema vai de `0.45` (`md`) a `0.65` (`lg`) e
    **não tem 0,5**. Arredondar para `0.45` mudaria a cor do preenchimento, que
    é o traço mais visível do componente, então o valor medido ficou declarado
    como token do próprio componente;
  - `--slider-steps` — **contagem** de passos (`(max - min) / step`), não é
    medida. É o único dado que precisa viajar do JavaScript para o CSS (a
    máscara precisa saber em quantos pedaços cortar), e por isso vai como custom
    property no `style` da raiz — e **só** quando `steps` está ligado.

  **Tokens do tema reaproveitados:** `--off` (= `gray-20`) na trilha vazia,
  `--selected` (= `blue-warm-vivid-50`) no preenchimento e no manípulo,
  `--color-dark-rgb` + `--hover` (0,16) e `--pressed-dark` (0,65) nos véus de
  hover/pressed, `--surface-rounder-pill` nos cantos, `--focus` +
  `--surface-width-md` no anel de foco, `--disabled` no desabilitado,
  `--draggable-cursor`/`--ondrag-cursor` nos cursores de arrastar,
  `--font-size-scale-base` + `--font-weight-semi-bold`/`--font-weight-regular`
  no rótulo e na régua.

  **Decisões em cima da base do shadcn:**
  - **todo o tema do shadcn saiu**: `bg-muted`, `bg-primary`, `border-primary`,
    `ring-ring/50`, `size-4`, `h-1.5`, `rounded-full`, `shadow-sm`,
    `hover:ring-4` e `opacity-50` viraram token do DS. O manípulo do gov.br é
    um **disco cheio**, não um círculo branco com borda — então a borda e a
    sombra do shadcn não existem aqui;
  - **o `min-h-44` do shadcn na orientação vertical saiu.** É uma medida fora
    da escala do DS; quem usa o slider vertical define a altura do contêiner
    (a vitrine faz isso);
  - **os passos são uma máscara, não um desenho por cima.** A máscara é 1 vão
    mais larga que a trilha (`mask-size: calc(100% + var(--slider-step-gap))`)
    para que o último vão do padrão caia fora da área visível e os dois extremos
    da trilha fiquem inteiros — como no Figma, que tem 5 passos e 4 vãos. O
    `#000`/`transparent` da máscara é canal alfa, não cor pintada;
  - **na vertical, `inverted` passou a ser o padrão**, porque o UIKIT desenha a
    régua com o mínimo em cima. Isso também acerta o teclado: a seta para cima
    anda para o topo, ou seja, diminui. Quem quiser o eixo padrão do Radix passa
    `inverted={false}`;
  - **o anel de foco não é animado.** O véu de hover/pressed tem
    `transition-duration: var(--duration-fast)`, mas o `box-shadow` ficou fora
    da lista: uma transição de 0,3s atrasaria o indicador de foco;
  - **o foco é uma adição consciente.** O nó `slider-control` desenha só
    `default`, `hover` e `pressed` — não há estado de foco no UIKIT. Como foco
    visível é requisito de acessibilidade, o manípulo usa o padrão de foco do
    próprio DS (anel por `box-shadow` em `--focus`), o mesmo do `switch` e do
    `input`.

  **Acessibilidade:** quem carrega `role="slider"` é o **manípulo**, não a raiz
  — então `aria-label`/`aria-labelledby` passados ao componente são repassados
  ao manípulo. Na faixa dupla, `thumbLabels` nomeia cada manípulo
  (`["Valor mínimo", "Valor máximo"]`). `formatValue` vira `aria-valuetext`,
  para quando o número cru não for compreensível ("R$ 40", "40 por cento"). A
  régua (`SliderScale`) é decorativa e sai da árvore de acessibilidade
  (`aria-hidden`) — quem anuncia o valor é o manípulo.

  **A caixa de valor (`SliderInput`) e o `SliderField`, da variante
  `type=composto`.** O UIKIT desenha ao lado do controle uma instância do
  componente `input` (nó `20:1025`), que este registry já publica — então o
  `SliderInput` **compõe** o `Input` do DS em vez de redesenhar o campo, e o
  item passa a declarar `input` como dependência de registry (mesmo arranjo do
  `select` e do `datetimepicker`). Decisões:
  - **o campo é de mão dupla, não um visor.** O UIKIT mostra um campo de
    entrada, não um rótulo: digitar é a alternativa por teclado ao arraste e o
    único jeito prático de chegar a um valor exato numa faixa longa;
  - **fica fora da raiz do slider.** O `role="slider"` mora no manípulo e a raiz
    do Radix é a trilha — um `<input>` ali dentro seria semanticamente errado.
    Como componente irmão, o campo pode ir antes, depois ou embaixo da trilha,
    que é o que o UIKIT desenha nas três composições;
  - **o `SliderField` é o dono do valor e da faixa.** Sem ele, `value`,
    `min`, `max` e `step` teriam de ser repetidos em cada parte — e repetir é o
    caminho curto para o campo aceitar um número que o slider recusa. O wrapper
    não impõe layout (uma `div` sem estilo próprio, o `className` decide a
    composição);
  - **a dependência é de mão única, de propósito.** O `Slider` lê o contexto
    quando existe e funciona igual quando não existe — sozinho ele continua
    sendo o mesmo componente controlado por `value`/`defaultValue`, e props
    explícitas vencem o que o campo serve. Já o `SliderInput` **lança** fora do
    `SliderField`: um campo numérico solto não é um controle deslizante, e quem
    anuncia mínimo, máximo e valor é o manípulo. Em desenvolvimento, um
    `SliderField` com campo e nenhum slider também avisa no console (a
    verificação mora no efeito do pai, que roda depois do de todos os filhos —
    é o único ponto onde a contagem já é final);
  - **`index` amarra o campo ao manípulo** (`0` na faixa única, `0` e `1` na
    dupla), e o valor digitado é limitado pelo manípulo vizinho, para que os
    dois não se cruzem;
  - **a digitação vive num rascunho local até ser confirmada.** Propagar cada
    tecla faria o slider passar por `""` (`NaN`) e por `6` a caminho de `60`. O
    rascunho é confirmado no `blur` e no Enter — só aí o número é limitado à
    faixa e arredondado para o `step` — e descartado no Escape. Sem o
    arredondamento, digitar `47` num slider de passo 20 deixaria o manípulo numa
    posição que o próprio Radix corrigiria no primeiro arraste.

  A vitrine mostra as três composições do UIKIT (valor à direita, um valor de
  cada lado na faixa dupla, valor embaixo na vertical).

  Arquivo: `registry/new-york/ui/slider.tsx` (+ teste). Depende de
  `@radix-ui/react-slider` e `class-variance-authority`, e do item `input`
  deste registry. **Sem Font Awesome.**

- **`empty` (geração 1):** estado vazio ("não encontramos o que você está
  procurando") com os tokens do gov.br. **Estende o `Empty` do shadcn/ui** —
  mesma anatomia e os mesmos `data-slot`
  (`Empty`/`EmptyHeader`/`EmptyMedia`/`EmptyTitle`/`EmptyDescription`/
  `EmptyContent`) — trocando o tema do shadcn pelos tokens do `@govbr-ds/core`.
  A raiz **serve** `--empty-padding`, `--empty-padding-lg`, `--empty-gap` e
  `--empty-media-size`; as partes só consomem.

  **O que veio de cada fonte — e a ressalva importante:**
  - **UIKIT (nó `136:923`, o indicado para este item): não é um bloco de estado
    vazio.** É um *symbol* de **32×32** chamado `empty` com um único filho
    `surface` (retângulo arredondado) pintado em `Gray/gray-01` com
    **opacidade 0** — ou seja, o **espaço reservado da mídia**, o "sem ícone".
    Não há variantes: nem com/sem ilustração, nem com/sem ação, nem título +
    descrição, nem densidades, nem uso dentro de card/tabela/lista. Uma busca
    no design system (`search_design_system`) por "empty"/"sem resultado" não
    devolveu **nenhum** componente de estado vazio na biblioteca UIKIT GOVBR V3
    — os `empty` encontrados são glifos de ícone de *outras* bibliotecas. O
    único dado aproveitável do nó foi a **medida**: 32px = `--icon-size-2x`, que
    virou o valor inicial de `--empty-media-size`.
  - **`@govbr-ds/core`: não existe componente `empty`.** `dist/components/` não
    tem nada equivalente e o `core.css` não declara nenhuma classe de estado
    vazio. O único precedente é o **`.br-item.not-found`** que o `select` injeta
    por JavaScript (`core-init.js`): uma ilustração PNG em base64 à esquerda e a
    frase "Não encontramos o que você está procurando!" à direita. É markup
    interno daquele componente, **sem CSS próprio** e sem documentação — foi
    usado apenas como precedente de **copy** e de intenção, não de desenho.
  - **shadcn/ui: tem o componente.** Como a regra do projeto é estender e não
    reimplementar, a anatomia e a API públicas são as do shadcn.

  **Decisões e correções em cima da base do shadcn:**
  - todo o tema do shadcn saiu: `text-muted-foreground`, `bg-muted`,
    `rounded-lg`, `text-lg`, `text-sm`, `gap-6`, `p-6`, `md:p-12` e `max-w-sm`
    viraram token do DS. **Nenhum literal de cor ou medida** ficou no código;
  - **sem cantos arredondados e sem borda**, seguindo a mesma regra já aplicada
    ao `card` (o gov.br não arredonda superfície). O `border-dashed` órfão do
    shadcn — que não pintava nada, porque não vinha com `border-width` — saiu;
  - **breakpoint:** o `md:p-12` do shadcn (768px, que não é breakpoint do DS)
    virou **`min-[576px]:p-[var(--empty-padding-lg)]`**, com a classe **literal**
    no código (template literal não é enxergado pelo scanner do Tailwind);
  - **a descrição não é esmaecida.** O gov.br não expõe token de texto "muted"
    (`--color-light` é `gray-80`, a tinta padrão, não uma tinta fraca), então a
    hierarquia vem do **tamanho e do peso** — a mesma escolha já feita no
    `card`;
  - **`EmptyDescription` passou a renderizar `<p>`.** No shadcn ela é tipada
    como `React.ComponentProps<"p">` mas renderiza uma `<div>`; aqui o elemento
    passou a bater com o tipo;
  - **`EmptyTitle` ganhou `asChild`** (Radix Slot, como `item`/`list`), para o
    título entrar na hierarquia de cabeçalhos da página (`<h2>`/`<h3>`) em vez
    de ficar preso a uma `<div>` sem semântica;
  - **`EmptyMedia`** manteve as variantes `default` e `icon` do shadcn — e só
    elas, nada inventado. A `icon` é o quadrado de `--empty-media-size`
    (o 32×32 do nó do UIKIT) tingido com `--background-alternative`;
  - a11y: a mídia é **decorativa por padrão** (`aria-hidden="true"`,
    reversível), e a raiz é anunciada por **`role="status"` + `aria-live="polite"`**
    através da prop **`announce`** (padrão `true`). Ela existe porque os dois
    casos são diferentes: quando o bloco aparece **depois** de uma busca/filtro
    a troca precisa ser falada; quando ele já **nasce** na tela junto com a
    página, a região viva é ruído — aí usa-se `announce={false}`.

  **Fora desta geração, e por quê:**
  - **a ilustração não vem embutida** — é conteúdo do consumidor, via
    `EmptyMedia`/`children`. Três motivos: (1) o nó do UIKIT não tem ilustração
    nenhuma, só o espaço reservado transparente; (2) a única ilustração do DS é
    o PNG em base64 escondido no `core-init.js` do `select`, que é markup
    interno e não um asset publicado; (3) a URL de asset do MCP do Figma expira
    em ~7 dias e este é um registry **público** — um item que apontasse para ela
    quebraria para quem instalasse depois. Desenhar o SVG à mão está fora de
    questão pela regra do design-to-code;
  - **nenhum `variant` de estado** (`danger`/`success`/…): o UIKIT não desenha
    estado vazio nenhum, e inventar variantes contraria a regra do projeto. Para
    erro de carregamento, componha com o item `message`;
  - **largura máxima do texto** não foi travada (o `max-w-sm` do shadcn saiu):
    não há token de medida de leitura no DS, e qualquer valor seria literal
    inventado. Quem consome decide pelo container;
  - **integração automática com o `select`** (substituir o `.br-item.not-found`
    que o core injeta) ficou de fora — mexeria no item `select`, que já foi
    revisado nesta série, e o `not-found` de lá é comportamento daquele
    componente, não deste.

  > **Conferência visual no Figma: feita, mas inconclusiva por falta de
  > desenho.** O nó existe e foi inspecionado (`get_design_context`,
  > `get_metadata`, `get_screenshot`, `get_variable_defs`); o que ele contém é
  > um quadrado transparente. Por isso o item **não** foi marcado como concluído
  > no `TASKS.md`: falta o designer desenhar o componente no UIKIT (ou apontar
  > outro nó) para que a geração 1 possa ser validada contra a fonte de verdade.

- **Vitrine de componentes (site do registry).** Página única em `app/page.tsx` +
  `components/showcase/` com os 38 itens (tema + 37 componentes) agrupados em
  cinco categorias; cada seção mostra nome, a descrição lida do `registry.json`
  (fonte única) e o link para a documentação do DS. Todas as amostras usam o
  componente publicado no registry — a página é documentação **e** teste visual.
  A casca do site usa Header/Menu/Footer/SkipLink do próprio DS, e o
  `app/globals.css` passou a importar `registry/new-york/theme/theme.css`.
  - **Publicação:** `next.config.ts` com `output: "export"` e `basePath`
    (`NEXT_PUBLIC_BASE_PATH`); o workflow do Pages agora roda `pnpm build` e
    envia `out/` — que inclui `public/`, então a vitrine fica na raiz e o
    registry segue em `/r/*.json`, na mesma origem.

### Corrigido

- **`wizard` (geração 1): o breakpoint responsivo era 576px e passa a ser
  991px.** Levantado durante a revisão do `grid`: o `@govbr-ds/core` escreve
  **toda** a transformação responsiva do `.br-wizard` em
  `@media (max-width: 991px)` — trilha de progresso vira faixa de 100px
  (`core.css:31845`), a mesma faixa colapsada vira 64px (`31976`), o rótulo do
  passo encolhe (`31969`), o painel e a barra de botões reempilham (`32090`) e a
  trilha vertical passa a 110px/60px (`32204`). O componente aplicava essas
  mudanças em `max-[576px]:`, ou seja, entre 577px e 991px ele ficava com o
  layout de desktop enquanto o DS já mostrava o de "mobile". Troca mecânica de
  `max-[576px]:` por `max-[991px]:` nas 12 ocorrências; nenhum teste dependia do
  valor.

  **Os demais componentes foram auditados e estão certos** (`grep -rn 'min-\[|max-\['
  registry/new-york/ui/*.tsx` cruzado com as media queries do `core.css`):
  `header` (`min-[576px]`/`min-[1280px]`/`max-[1279px]` ↔ `core.css:26359`,
  `26516`, `26441`), `step` (`min-[576px]` ↔ `29972`/`29985`), `cookiebar`
  (`min-[576px]` ↔ `25589`), `pagination` e `tabs` (derivados do
  `flex-column flex-sm-row` do `examples.html`, que é `min-width: 576px`),
  `notification` (`max-[576px]` ↔ `28915`, que o DS escreve mesmo com `576`, e
  não `575`) e `empty` (sem componente no DS). **Vale a nota geral**: a
  *densidade* do grid só muda em **576px** e **1280px** — o breakpoint de
  **992px** (`--grid-breakpoint-md`) não altera colunas, calha nem margem; no
  core.css ele só mexe no degrau de largura máxima do `.container`. O que
  aparece em 991/992px são regras **de componente** (breadcrumb, carousel,
  footer, modal, wizard), não do grid.

### Alterado

- **Fundação `font-type` (tipografia): conferida contra o UIKIT — sem novo item
  no registry, mas o item `theme` sobe para a geração 2.** O nó `20:824` é
  **conclusivo**: é um *component set* `font-type` com 20 variantes — os papéis
  do DS, cada um em duas colunas (a coluna `-4col` é o retrato, abaixo de 576px;
  a coluna larga é o ≥ 576px). Toda medida desenhada cai **exatamente** num
  `--font-size-scale-*` e todo peso num `--font-weight-*`: `h1` Medium `up-04` →
  Light `up-06`; `h2` SemiBold `up-03` → Regular `up-05`; `h3` Bold `up-02` →
  Medium `up-04`; `h4` Bold `up-01` → SemiBold `up-03`; `h5` ExtraBold `base` →
  Bold `up-02` (caixa alta); `h6` ExtraBold `down-01` → ExtraBold `up-01` (caixa
  alta); mais `legend` SemiBold `up-02`, `input` Medium `up-01`, `label`
  SemiBold `base`, `placeholder` Italic `base`, `mark` e `code` Regular/Medium
  `base`. O nó **não** define entrelinha (todas as variantes em `line-height`
  automático) e `get_variable_defs` devolve só as quatro cores de amostra — no
  UIKIT tipografia é *text style*, não variável.

  **Auditoria de token: a escala está correta, mas o tema não a aplicava.** Os 9
  `--font-weight-*`, 15 `--font-size-scale-*` e 3 `--font-line-height-*` do
  `registry/new-york/theme/theme.css` (linhas 1286–1312) reproduzem
  literalmente o `@govbr-ds/core/dist/core-tokens.css` (1152–1178) — nada a
  corrigir aí. O defeito era outro: o `@layer base` só aplicava `font-family` ao
  `body`. Medido no navegador, o corpo do texto renderizava a **16px/1.5** (o
  padrão do navegador com o *preflight* do Tailwind) em vez dos **14px/1,45** do
  gov.br, e um `<h1>` do consumidor não recebia papel nenhum.

  **Correção em `scripts/generate-theme.mjs`** (o `theme.css` é gerado): (a) o
  `body` passou a trazer os três aliases contextuais do DS — `--font-size`,
  `--font-weight`, `--line-height` — **e** as três propriedades que os consomem;
  sem os aliases, o `[font-weight:var(--font-weight)]` que `pagination.tsx` já
  escrevia (linhas 60 e 270) era declaração inválida, descartada em silêncio;
  (b) os papéis `h1`–`h6` e `p` (mais as classes `.h1`–`.h6`) foram transcritos
  do `core.css` (16407–16513), com a media query em 576px. Conferido no
  navegador nas duas faixas: bate casa a casa com a tabela do Figma.

  **Divergência registrada:** o UIKIT desenha `paragraph` em `up-01` (16,8px) na
  coluna larga, mas o `core.css` define `p` em `base` (14px) sem media query.
  Seguimos o `core.css` — é a implementação oficial, é coerente com o `body` e
  com todos os componentes já alinhados em `--font-size-scale-base` nos itens
  anteriores do checklist.

  **Auditoria dos componentes: duas correções.** `label.tsx` era o único arquivo
  ainda com o CSS bruto do shadcn (`text-sm leading-none font-medium`): o UIKIT
  define `label` como SemiBold em 14px, e `text-sm` só dá 14px por coincidência
  do `font-size` raiz — passou a `[font-size:var(--font-size-scale-base)]` +
  `[font-weight:var(--font-weight-semi-bold)]`. Em `datetimepicker.tsx` (174) o
  `weekday` tinha `font-normal` concorrendo com
  `[font-weight:var(--font-weight-medium)]` na mesma classe; o literal foi
  removido (o `.flatpickr-weekday` do DS é `medium`). Todo o resto do registry e
  a vitrine inteira já usavam token, sem salto de nível de cabeçalho, e o
  `leading-none` de `tabs.tsx` é fiel ao `line-height: 1` do `core.css`.

  **Auditoria da Rawline: sem divergência.** 18 `@font-face` declarados e 18
  `.woff2` presentes em `public/fonts/rawline/`, correspondência exata (100–900
  em `normal` e `italic`); nenhum peso sem arquivo, nenhum arquivo órfão. Todos
  os pesos usados existem — o registry usa 400/500/600/700/800 e os papéis
  acrescentam 300; 100, 200 e 900 ficam disponíveis sem uso, como manda a escala.

  **Por que não publicar um item `typography`.** O gov.br entrega tipografia
  como **CSS de elemento**, não como componente — o lugar fiel para isso é o
  item de tema, que é justamente o CSS que o consumidor importa. Um
  `<Heading level size>` transformaria "que nível é este cabeçalho" numa escolha
  visual, que é exatamente como nasce um salto de nível (um `h2` → `h4` desses
  já foi corrigido na vitrine no item **Empty**); com CSS de elemento, quem
  precisa de "parece `h2`, mas o nível é `h3`" escreve `<h3 className="h2">`.
  E o CSS de elemento alcança o que componente nenhum alcança: Markdown
  renderizado, conteúdo de CMS, HTML de terceiro. A conferência, a divergência e
  a receita de uso ficaram em `docs/decisoes/tipografia-rawline.md`, com
  ponteiro no `README.md`.

- **Fundação `icon`: conferida contra o UIKIT e documentada — sem novo item no
  registry.** O nó `24:473` é **conclusivo**, mas mostra que não há componente a
  publicar: é um *component set* cuja única propriedade é `size`, e cada uma das
  nove variantes é **o mesmo glifo** (`fa-city`, Font Awesome Solid) desenhado
  como **texto**, só mudando o `font-size` — `padrão`/`base` 16px, `xs` 8,
  `sm` 12, `lg` 20, `2x` 32, `3x` 48, `4x` 64, `5x` 80. Sem moldura, fundo,
  `padding`, alvo de toque, estado ou variante de cor; a cor é o preto de
  amostra (`Pure/pure-100`), ou seja, o ícone herda a tinta do contexto. A
  largura desenhada é sempre 1,25 × o `font-size` — a proporção do glifo
  (`fa-w-20`), não respiro.

  **Auditoria de token: o tema está correto, nada a corrigir no gerador.** Os
  treze `--icon-size-*` do `registry/new-york/theme/theme.css` reproduzem
  literalmente o `@govbr-ds/core/dist/core-tokens.css` (linhas 1057–1069), e
  todos os valores que o Figma desenha batem. O UIKIT para em `5x` e o tema vai
  até `10x` — não é divergência, o Figma só desenhou a faixa em uso.

  **Auditoria dos componentes: nenhuma divergência.** Onde o registry fixa
  tamanho de ícone, o valor vem sempre de `--icon-size-*` (`breadcrumb` `sm`,
  `message` `lg`, `magic-button` `lg`, `avatar` `2x`/`5x`/`8x`, `switch`
  `xs`/`sm`/`base`, `tag` `sm`, `empty` `base`/`2x`) — não há medida de ícone em
  pixel literal. As duas formas de aplicar convivem por natureza do SVG, não por
  descuido: SVG do Font Awesome tem `height: 1em` e escala por `font-size`;
  SVG desenhado à mão (`checkbox`, `switch`, `tag`, `loading`) escala por
  `size-[…]`. Em acessibilidade, **todo** ícone é decorativo e está coberto —
  com `aria-hidden` no próprio `<FontAwesomeIcon>` ou dentro de um contêiner que
  já tem `aria-hidden`/`role="presentation"` — e nenhum é a única indicação de
  estado (`sr-only`, `aria-label` no controle, `srLabel`, `SwitchStatus`).
  Confirmado também que **nada** usa as classes de tamanho do próprio FA
  (`fa-lg`, `fa-2x`, a prop `size`): elas só cairiam na escala do gov.br porque
  o `core.css` as reescreve, e o `core.css` não é distribuído por este registry.

  **Por que não publicar um item `icon`.** Seria um `<span>` trocando
  `size="lg"` por `font-size: var(--icon-size-lg)` — o que o consumidor já
  escreve e o que os componentes já fazem; empurraria os três pacotes
  `@fortawesome/*` para a fundação, contrariando a agnosticidade de `avatar`,
  `tabs`, `switch` e `tag`; e não poderia decidir a regra de a11y, que é do
  contexto (quem sabe se o ícone carrega informação é o componente ao redor).
  A conferência, as convenções e a receita de uso ficaram em
  `docs/decisoes/icones-font-awesome.md`, com ponteiro no `README.md`.

- **`jsdom` subiu de 30.0.0 para 30.0.1 (só ambiente de teste).** A 30.0.0 quebra
  `getComputedStyle()` em qualquer elemento com um comprimento em `calc()` no
  `style` inline (`TypeError: object null is not iterable`, em
  `css/helpers/font-sizes.js`). O Radix posiciona o manípulo do slider com
  `left: calc(40% + 2px)`, então **todo** `getByRole` em cima do componente
  estourava. Não é código nosso — a 30.0.1 corrige. Nada muda no que é publicado
  pelo registry.

- **Cursores (item "UI Cursor" do UIKIT, nó `143:758`) — auditoria + `upload`
  (geração 3).** O nó **não é um componente**: é a folha de referência dos
  ponteiros do DS, com seis ilustrações (`copy`, `default`, `grab`, `grabbing`,
  `not-allowed`, `pointer`), desenhadas com ícones do Font Awesome. Não há nada
  a construir — o que existe é uma **convenção** a conferir. Resultado da
  auditoria:
  - **Tokens.** O `@govbr-ds/core` só expõe **três** cursores como token, todos
    do fluxo de arrastar e soltar: `--draggable-cursor: grab`,
    `--ondrag-cursor: grabbing` e `--ondrop-cursor: copy`. Os três já vêm no
    `theme.css` (arquivo **gerado** por `scripts/generate-theme.mjs`, cópia
    verbatim do `core-tokens`) — **nada a mudar no tema**. Os outros três
    cursores do UIKIT (`pointer`, `default`, `not-allowed`) **não têm token**:
    o próprio `core.css` os escreve literalmente. Logo, `cursor-pointer`,
    `cursor-default` e `cursor-not-allowed` nos itens do registry **estão
    corretos** — não existe token para consumir no lugar.
  - **`cursor-progress` no `button`** não aparece entre as seis ilustrações do
    UIKIT, mas é o que o `core.css` aplica em `.br-button.loading` (e em
    `.br-upload .upload-button.loading`). Mantido, por vir da implementação
    oficial do DS.
  - **A correção:** os três tokens de cursor estavam **declarados e nunca
    consumidos** — nem aqui nem no `core.css`. O único ponto do registry que
    vive a situação de "soltar" é a área tracejada do **`upload`**, que ficava
    com `cursor-pointer` durante o arraste. Ela passou a usar
    `data-[drag-over]:cursor-[var(--ondrop-cursor)]` — o cursor `copy` do UIKIT,
    lido do token. Nenhum `grab`/`grabbing` foi aplicado: **nenhum item do
    registry tem elemento arrastável** (o DS reserva `--draggable-icon:
    grip-vertical` para isso), e inventar um seria inventar estado que o UIKIT
    não pede aqui.
  - **A11y:** o cursor segue sendo dica **redundante** — o arraste já é
    anunciado pela região `aria-live` do `upload` ("Solte os arquivos para
    enviar"), e o `not-allowed` continua sempre atrelado a `disabled`/
    `aria-disabled`.

- **`wizard` (geração 2):** alinhado ao UIKIT (nó `84:2483` — variantes
  `horizontal`, `vertical`, `mobile-horizontal` e `mobile-vertical`) e ao
  `wizard.css`/`wizard.js` do core. A mudança de fundo é que **o progresso
  deixou de ser markup próprio**: no UIKIT o topo do wizard é o próprio
  componente **`step`** (instâncias dos nós `190:2872` / `84:2281`), então o
  `WizardProgress` passou a compor `Steps`/`Step` do registry, e o rodapé passou
  a compor `Button`. A raiz **serve os tokens** do `.br-wizard`
  (`--wizard-min-height`, `--wizard-max-height`, `--wizard-progress-width`,
  `--wizard-progress-mobile-width`, `--wizard-progress-collapsed-width` e o
  `--wizard-rail` resolvido), e as partes só consomem. Correções e ganhos:
  - **o estado "concluída" era invenção nossa** e saiu. O DS só conhece a etapa
    **atual** (`--active`) e a **desabilitada** (`--disabled`); no UIKIT as
    etapas anteriores e as futuras são desenhadas iguais. A situação de
    conclusão, quando existir, é o selo `data-alert="success"` do `step` — a
    mesma correção feita no item `step`;
  - entrou a prop **`orientation`** (`.br-wizard[vertical]`): trilho lateral de
    260px com os rótulos à esquerda, e o rodapé ao lado do trilho, na coluna do
    conteúdo — exatamente o que o UIKIT desenha;
  - entrou a prop **`collapsed`** (`.br-wizard[collapsed]`), que reduz o trilho
    e recolhe os rótulos;
  - entrou a ação **"Cancelar"** (`.wizard-btn-canc`), que existe nas quatro
    variantes do UIKIT e não existia aqui. Ela só aparece quando `onCancel` é
    passado;
  - **responsivo:** abaixo de 576px os rótulos das etapas somem e
    "Voltar"/"Avançar" viram **botões circulares com as setas**
    (`angle-left`/`angle-right`), como nas variantes mobile do UIKIT. Por isso o
    item passou a declarar Font Awesome (que já vinha junto pelo `step`);
  - o shorthand `[border:…]` — que o tailwind-merge não resolve — não foi usado:
    as bordas do trilho e do rodapé são **longhands**;
  - o `steps` aceita `{ label, disabled }` além de `string`, para a etapa
    desabilitada do DS;
  - a11y: a etapa atual continua com `aria-current="step"` (agora também
    `aria-selected`), cada etapa aponta o painel por `aria-controls`, cada painel
    é uma **região rotulada pela etapa** (`aria-labelledby`) e o **foco vai para
    o painel** a cada troca de etapa — o `setFocusOnFirstElementPanel` do
    `wizard.js` —, menos na montagem inicial. Os botões de navegação levam
    `aria-label` fixo (o rótulo some da tela no mobile, o nome acessível não) e
    os ícones são decorativos (`aria-hidden`).

  **Divergências entre as fontes, e a escolha:**
  - **Progresso: `step` (UIKIT) × markup próprio (core).** O `wizard.css` não
    usa `.br-step` — ele redesenha os círculos e a linha em
    `.wizard-progress-btn::before/::after`. O UIKIT, ao contrário, instancia o
    componente `step`. Escolhemos o **UIKIT**, porque é a regra do projeto:
    estender o item existente em vez de manter uma cópia do mesmo desenho.
  - **ARIA: `listbox`/`option` × `tablist`/`tab`/`tabpanel`.** O core usa
    `role="tablist"`, `role="tab"` e `role="tabpanel"`. Reaproveitar o `step`
    traz o `listbox`/`option` que aquele item passou a servir na geração 2, e
    misturar os dois produziria um `tab` sem `tablist` (violação de
    `aria-required-parent`). Ficamos com **`listbox`/`option`**, e os painéis
    viraram `role="region"` rotuladas pela etapa — nome acessível garantido e
    sem `tabpanel` órfão.
  - **Breakpoint: 991px (core) × 576px (projeto/UIKIT).** O `wizard.css` quebra
    em `max-width: 991px`, um resquício de grade Bootstrap que não é breakpoint
    do DS; os quadros mobile do UIKIT têm 480px de largura. Ficamos com
    **576px**, o breakpoint do DS já usado no resto do registry.
  - **Rodapé no mobile: circular (UIKIT) × bloco de largura total (core).** O
    core empilha os botões a 90% de largura; o UIKIT 4.2.0 desenha botões
    circulares com seta. Ficamos com o **UIKIT**, que é a versão mais nova.
  - **Fundo do trilho/rodapé:** `--background-alternative` (`gray-5`, do core) —
    o UIKIT pinta `gray-01`, que não tem token exposto no `core.css`.

  **Fora desta geração:** a rolagem por gesto (o `Swipe` do `wizard.js`), o
  recolher/expandir automático do trilho por toque, a animação de deslize entre
  painéis (`slide-left`, e o `style.left` que o `wizard.js` escreve inline — o
  projeto não usa tamanho travado em `style`) e a superfície escura
  (`.br-wizard.inverted`), que o UIKIT não desenha para este componente.

- **`upload` (geração 2):** alinhado ao UIKIT (nó `75:736` — estados `default`,
  `upload` (arrastando), `hover`, `pressed`, `loading`, `sucess`, `danger` e
  `disabled`) e ao `upload.css`/`upload.js` do core. A raiz passou a **servir os
  tokens** do `.br-upload` (`--upload-max-width`, `--upload-min-height`,
  `--upload-border-color`), e as partes só consomem. Correções e ganhos:
  - a anatomia estava incompleta: entraram o **rótulo visível**
    (`.upload-label` — o "Envio de arquivos" do UIKIT, corpo base em semibold,
    que esmaece junto com o campo quando desabilitado) e o **texto de apoio**
    (`helperText`, o `.text-base` do DS entre o campo e a lista);
  - o shorthand `[border:…]` — que o tailwind-merge não resolve — virou
    **longhands** (`border-style`/`border-width`/`border-color`);
  - a área de soltar não tinha **nenhum estado além do arrastar**: entraram
    hover e pressed por sobreposição (`--interactive-rgb` em `--hover`/
    `--pressed`) e o **foco de teclado**, que o DS desenha com `--focus` e
    offset `--spacing-scale-half`. Como o input real continua alcançável por
    teclado (`sr-only`, não `display:none`), o anel é espelhado do input para a
    área com `peer-focus-visible`;
  - entrou a prop **`status`** (`success`/`danger`/`warning`/`info`), que troca
    a cor da borda tracejada como o `.br-upload[data-danger]` faz — a mensagem
    segue composta à parte, com o item `message`, igual ao Input e ao Textarea;
  - a **lista de arquivos** deixou de ser markup próprio e passou a reaproveitar
    os itens **`list`**, **`item`**, **`divider`** e **`button`** do registry
    (é o que o core monta: `.br-item` dentro do `.upload-list`, com um
    `.br-button[circle]` de remover). Cada linha ganhou o **tamanho do arquivo**
    (mesma formatação do `_calcSize` do core) e o **erro por arquivo** do UIKIT,
    pela prop `fileError`;
  - entrou o estado **`loading`** (o `state=loading` do UIKIT / o
    `uploadLoading()` do core), com o item `loading` do registry;
  - o **texto da área** passa a seguir o `multiple`, como o core faz
    ("Selecione o arquivo" × "Selecione o(s) arquivo(s)"), e o fundo virou
    `--background-light` (branco), como o UIKIT desenha — o core deixa
    transparente;
  - a11y: além do foco espelhado, entrou uma **região viva** (`aria-live`) que
    anuncia o arrastar ("Solte os arquivos para enviar") e as mudanças da lista
    — o equivalente não-visual que o core não tem (o `_alertAddItemA11y` do
    `upload.js` está comentado). O `aria-label="enviar arquivo"` que o core põe
    no input **não** foi copiado: ele sobrescreveria o rótulo visível.

  **Quebra de API:** a prop `label` passou a ser o **rótulo visível** do campo
  (era o texto da área tracejada). O texto da área agora é `placeholder` — e,
  se omitido, vem do DS conforme o `multiple`.

  Divergências entre as fontes e o que ficou fora desta geração estão na entrada
  do item, abaixo.

- **`tooltip` (geração 2):** alinhado ao UIKIT (nó `75:673`) e ao `tooltip.css`
  — o balão passou a **servir o bloco de tokens** do `.br-tooltip` no próprio
  conteúdo (ele sai num portal, fora da cascata do gatilho): `--tooltip-background`,
  `--tooltip-padding`, `--tooltip-radius`, `--tooltip-max-width`, `--tooltip-gap`
  e `--tooltip-shadow`, mais o bloco de tinta. Correções e ganhos:
  - o **`warning`** pintava texto claro sobre o amarelo; agora troca o bloco de
    tinta para as versões `-light` (`--color-light`, o `--color-secondary-08` do
    core), como o DS faz — sem repintar texto na mão e sem classe `dark:`;
  - entrou a prop **`size`** (`small`/`medium`/`large` = as densidades
    high/medium/low do UIKIT, 8/12/16px). O padrão passou de 16px para **12px**,
    que é a variante padrão do UIKIT — muda a aparência, não a API;
  - entraram as partes **`TooltipText`** (o "Texto principal": corpo base,
    semibold) e **`TooltipSubtext`** (o "Texto auxiliar"), que são o `.text` e o
    `.subtext` do core; o conteúdo virou coluna centralizada com `--spacing-scale-half`
    de respiro, como o UIKIT desenha;
  - a **seta** foi de 12×6 para a geometria do UIKIT (13.856×6) e o `sideOffset`
    passou a ser a altura dela, para a ponta encostar no gatilho;
  - a camada saiu do `z-[999]` literal para **`--z-index-layer-1`**, a mesma do
    painel da paginação;
  - o `cva` interno saiu, e com ele a dependência `class-variance-authority`.

  Sem quebra de API: `Tooltip`/`TooltipTrigger`/`TooltipContent`/`TooltipProvider`
  e a prop `variant` continuam iguais. Divergências resolvidas e o que ficou fora
  desta geração estão na entrada do item, abaixo.

- **`tag` (geração 2):** alinhada ao UIKIT e ao `tag.css` — a raiz passou a
  servir os tokens do DS (`--tag-size`, `--tag-background`, `--tag-radius`,
  `--tag-padding-x`, `--tag-border-*`, `--tag-font-size`), cada tipo ganhou a
  **sua** escala de densidade (a antiga era única para todos), entraram os tipos
  `status` e `icon`, as ênfases `success`/`danger`/`warning`/`info`, o estado
  `disabled`, as props `icon`/`srLabel` e o componente `TagSelect` (etiqueta
  selecionável). O botão de remover passou a ser o `Button` do registry. Sem
  quebra de API: `variant` (`default`/`interactive`/`count`), `size`, `onRemove`
  e `removeLabel` continuam iguais — mas as medidas mudam, porque agora seguem a
  escala do tipo. Detalhes na entrada do item, abaixo.

- **`skip-link`:** a etiqueta da tecla de acesso deixou de precisar do paliativo
  de `font-size` (a `Tag` já nasce com o corpo do UIKIT) e passou a ser pintada
  pelo gancho de ênfase (`--tag-background: var(--interactive)`), no tipo de
  texto — que é o que o UIKIT desenha: 28px de altura, azul, número branco. Sem
  mudança de API.

- **`step`:** `StepProps` passa a omitir o `onSelect` do DOM, que conflitava com
  o `onSelect(index)` do componente. Só tipagem — sem mudança de comportamento.

- **`tabs` (geração 2):** alinhado ao UIKIT e ao `tab.css` — a raiz passou a
  servir os tokens de densidade do DS (o `cva` interno saiu, e com ele a
  dependência `class-variance-authority`), o shorthand `[border-bottom:…]`
  virou longhands, entraram o estado **pressed** e a barra de rolagem do
  `.tab-nav`, e o item ganhou `icon`, `count`/`countLabel`, `counter` e
  `inverted`. Sem quebra de API: `size` e a composição
  `Tabs`/`TabsList`/`TabsTrigger`/`TabsContent` continuam iguais. Detalhes na
  entrada do item, abaixo.

- **`switch` (geração 2):** alinhado ao UIKIT e ao `switch.css` — a raiz passou a
  servir os tokens de medida do DS, entraram hover/pressed por gradiente na cor
  do estado, o foco virou borda `--focus` + anel (não mais outline tracejado), e
  o item ganhou a prop `icon` e o componente `SwitchStatus`. Sem quebra de API:
  o que existia (`size`, `checked`, `disabled`) continua igual. Detalhes na
  entrada do item, abaixo.

- **`step` (geração 2, ⚠ quebra):** ao alinhar ao UIKIT, `Steps` deixou de ser um
  `<ol>` e passou a ser `nav > div[role=listbox]`, e `Step` deixou de ser um
  `<li>` para ser o `button[role=option]` do DS. Some o estado `completed`
  (`data-state` agora é só `active`/`inactive`) — quem marcava etapas concluídas
  deve usar `alert="success"`, como o DS faz. Detalhes e motivos na entrada do
  item, abaixo.

### Removido

- **Restos do `registry-template`:** os blocos de exemplo
  (`registry/new-york/blocks/`: `hello-world`, `example-form`,
  `example-with-css`, `complex-component`) e o `components/open-in-v0-button.tsx`.
  Nunca foram itens do `registry.json`, ficaram órfãos quando a vitrine
  substituiu a página do template e carregavam classes `dark:`, proibidas pelas
  regras do projeto.

- **`datetimepicker` — DateTimePicker gov.br (geração 1).** Seletor de data/hora
  do DS (`.br-datetimepicker`). O DS oficial o constrói sobre a lib **flatpickr**;
  esta versão React usa a fundação idiomática do shadcn — **Popover (Radix) +
  Calendar (react-day-picker)** — estilizada com os **mesmos tokens** que o gov.br
  aplica ao calendário do flatpickr no `core.css` (dia `--interactive`, hoje
  `--orange-vivid-5`/`--red-warm-vivid-50`, selecionado `--selected`, foco
  `--focus`). Ver [`docs/decisoes/datetimepicker-calendario.md`](./docs/decisoes/datetimepicker-calendario.md).
  - **API:** `value`/`defaultValue`/`onChange` (controlado ou não), `mode`
    (`date`/`datetime`, este com campo de hora que preserva a hora ao trocar o
    dia), `disabled`, `placeholder`, `aria-label`. Locale **pt-BR**; formatos
    `dd/MM/yyyy` e `dd/MM/yyyy HH:mm`; digitação manual reinterpretada no blur.
  - **Composição:** campo `input` (`registryDependencies`) + botão de calendário
    → **declara Font Awesome**. Deps npm: `react-day-picker`, `date-fns`,
    `@radix-ui/react-popover`. Testes de comportamento (abrir/selecionar/digitar/
    hora/disabled) + axe em `registry/new-york/ui/datetimepicker.test.tsx`.
  - **Encerra a lista** "Completar os outros componentes" da 1ª leva.

- **`header` — Header gov.br (geração 1).** Cabeçalho de página do DS
  (`.br-header`, extraído do `core.css`) como **shell estrutural** — o maior
  "chrome de página". Geometria conferida contra o UIKIT no Figma (nó `118:480`,
  variantes default/compact/busca nos grids 12col/8col/4col).
  - **Estrutura:** `Header` (`<header>` = landmark *banner*, densidades
    `small`/`medium`/`large`, `compact`, `sticky`), `HeaderTop` (logo/assinatura
    ↔ ações), `HeaderBottom` (menu/título ↔ busca), `HeaderLogo`/`HeaderSign`,
    `HeaderActions` com `HeaderLinks` (hiperlinks) e `HeaderFunctions` (atalhos
    em botão circular de 32px), `HeaderMenu`,
    `HeaderInfo`/`HeaderTitle`/`HeaderSubtitle` e `HeaderSearch`
    (`role="search"`, com `active`).
  - **Escala por breakpoint do DS** (576px/1280px, não os do Tailwind), pelas
    mesmas variáveis do `core.css`: logo 24px → 40px (16px no `compact`), título
    base → up-02 → up-03, subtítulo down-01 → base. A assinatura e seu divisor
    vertical e o subtítulo só aparecem a partir de 576px; hiperlinks e
    funcionalidades, a partir de 1280px, quando a busca também deixa de ser uma
    camada sobre o cabeçalho (`active`) e volta ao fluxo com 385px mínimos. O
    recuo lateral do conteúdo (8px/40px) é embutido, como no rodapé.
  - **Composição:** encaixa os primitivos já prontos — `menu` (drawer), `input`
    (busca), `sign-in`/`avatar` (login) — declarados como `registryDependencies`,
    então `shadcn add header` também os instala. Sem ícone próprio → **sem Font
    Awesome**. Teste integra Header+Menu+Input (abre o drawer pelo cabeçalho) +
    axe em `registry/new-york/ui/header.test.tsx`.

- **`menu` — Menu gov.br (geração 1).** Menu de navegação do DS (`.br-menu`,
  extraído do `core.css`) que **estende o Dialog do shadcn (Radix Dialog)**:
  **painel de tela cheia** — fiel ao DS, cujo `menu-container` é `inset:0` e o
  `menu-panel` ocupa toda a viewport (`flex:1; height:100vh`, sem largura própria)
  — sobre scrim (`--surface-overlay-scrim`), com **foco preso** e **Escape**. As
  variantes com largura própria (`push`/`contextual`) não fazem parte desta geração.
  - **Estrutura:** `Menu` (Root), `MenuTrigger`, `MenuContent` (scrim + painel +
    título/fechar), `MenuHeader`, `MenuBody` (`<nav><ul>`), `MenuItem`
    (composável por `asChild`, com slots `icon`/`support`), `MenuFolder`
    (submenu **colapsável** via `<details>`/`<summary>` nativos, seta que gira e
    fundo alternativo `--menu-background-submenu`) e `MenuFooter`.
  - **Tokens do DS:** o bloco do `.br-menu` fica servido no scrim e no painel
    (irmãos no Portal do Radix, sem ancestral comum): `--menu-zindex`,
    `--menu-background-submenu`, `--menu-logo` (a logo do título respeita os 40px)
    e `--menu-item-small/medium/large`, com a prop **`density`** escolhendo o
    `--menu-item-padding` que as linhas consomem.
  - **Estados da linha:** `active` (o `a.menu-item.active` do DS, e a linha
    destacada no UIKIT) pinta o fundo com `--active` e troca a tinta interativa
    para a clara, levando o foco para o dourado de fundo escuro, com
    `aria-current="page"`; `disabled` aplica `--disabled` e corta os eventos dos
    filhos, como o `.menu-item:disabled`.
  - **Acessibilidade:** diálogo rotulado pelo título, fecha por botão/Escape,
    ícones decorativos com `aria-hidden`, foco tracejado. Embute ícones
    (chevron/fechar) → **declara Font Awesome**. Testes de abertura/navegação/
    colapso/Escape/estados + axe em `registry/new-york/ui/menu.test.tsx`. Base do
    Header.
  - Conferido contra o UIKIT no Figma (nó `118:100`). Duas notas: o UIKIT desenha
    o painel como uma gaveta de ~40% da viewport, mas o `core.css` não dá largura
    ao `.menu-panel` (`flex: 1` dentro de um container `inset: 0`) — seguimos o
    core, como já estava decidido; e as variantes `push` e `contextual` (esta com
    a barra de título azul do UIKIT) seguem fora desta geração.

- **`footer` — Footer gov.br (geração 1).** Rodapé de página (`.br-footer`,
  extraído do `core.css`) como shell de composição: `Footer`
  (`<footer role="contentinfo">`, paleta *dark* padrão ou `inverted` clara,
  divisor superior embutido — desligável por `noDivider`), `FooterLogo`,
  `FooterColumns`/`FooterColumn` (colunas de links **colapsáveis no mobile** via
  `<details>`/`<summary>` nativos — acessíveis por teclado, sem JS), `FooterLink`,
  `FooterSocial` (**icon-agnóstico**: as marcas sociais vêm por children),
  `FooterAssigns` (faixa de assinaturas) e `FooterInfo` (info central).
  - Estilo 100% lastreado em token (paletas *dark*/*light*, espaçamentos, foco
    tracejado). Sem ícone próprio → **não** declara Font Awesome. Testes de
    contentinfo/navegação/colapso/inversão + axe em
    `registry/new-york/ui/footer.test.tsx`.

- **`cookiebar` — Cookiebar gov.br (geração 1).** Aviso de cookies (`.br-cookiebar`,
  extraído do `core.css`) na forma de **barra fixa** (`.default`): banner ancorado
  no rodapé (`role="region"`) com `CookiebarTitle`, `CookiebarBody` (links em
  negrito) e `CookiebarActions` (aceitar/configurar). Controlável por `open`.
  - **Tokens do DS:** a raiz serve `--cookiebar-shadow` (`--surface-shadow-lg-up`)
    e `--cookiebar-layer` (`--z-index-layer-4`) e apenas os consome, como o
    `.br-cookiebar`.
  - **Responsivo:** a escala tipográfica é `--font-size-scale-down-01` e sobe para
    `--font-size-scale-up-01` a partir de **576px**, o breakpoint do DS. O corpo
    usa a entrelinha `--font-line-height-medium` do `.info-text`.
  - **Ações:** alinhadas à **direita**, como o UIKIT desenha, com o afastamento do
    DS — `--spacing-scale-5x` a partir de 576px e `--spacing-scale-2xh` no mobile,
    onde os botões empilham.
  - O **gerenciador completo de grupos** (com Switch/List num Modal) é composto
    pelo consumidor com os itens `modal`, `switch` e `list` (agora disponíveis) —
    é a metade de baixo do nó `174:230` do UIKIT, e segue fora deste item.
    Sem ícone → **não** declara Font Awesome. Testes de composição/visibilidade +
    axe em `registry/new-york/ui/cookiebar.test.tsx`.

- **`wizard` — Wizard gov.br (geração 1).** Fluxo multi-etapas (`.br-wizard`,
  extraído do `core.css`).
  - **Estrutura:** `Wizard` (Root controlado por `step`/`defaultStep`),
    `WizardProgress`, `WizardPanels`, `WizardPanel`, `WizardActions`.
  - **Progresso:** marcadores numerados navegáveis (ativa `--active`, concluídas
    `--interactive`, futuras só borda) sobre `--background-alternative`; **painéis**
    (`role="tabpanel"`, apenas o ativo visível); **navegação** Voltar/Avançar/
    Concluir (chama `onFinish` na última etapa).
  - **Acessibilidade:** `aria-current="step"` na etapa atual, painéis rotulados,
    ações com estados. Números e botões de texto → **não** declara Font Awesome.
    Testes de navegação/conclusão/pular etapa + axe em
    `registry/new-york/ui/wizard.test.tsx`.

- **`upload` — Upload gov.br (geração 2).** Campo de envio de arquivos
  (`.br-upload`). Anatomia, geometria e estados conferidos contra o UIKIT no
  Figma (nó `75:736`) e contra o `upload.css`/`upload.js` do `@govbr-ds/core`.
  - **Estrutura:** rótulo visível (`upload-label`) → `input[type=file]`
    alcançável por teclado → área tracejada de clicar/soltar (`upload-area`) →
    texto de apoio (`helperText`) → carregamento (`loading`) → lista de arquivos
    (`upload-list`).
  - **Tokens servidos pela raiz:** `--upload-max-width` (550px, do core, sem
    token próprio — mesmo caso do `--tooltip-max-width`), `--upload-min-height`
    (`--spacing-scale-5x`, o `--button-medium` do core) e
    `--upload-border-color`, que o `status` troca.
  - **Estados:** hover, pressed, arrastando (`data-drag-over`) e foco de teclado
    na área; `success`/`danger`/`warning`/`info` na borda; `disabled` esmaecendo
    rótulo e área; `loading`.
  - **Lista:** compõe `list` + `item` + `divider` + `button` do registry, com
    nome (truncado, `--interactive`), tamanho formatado como no core e remover
    com nome acessível por arquivo. `fileError` pinta o arquivo inválido em
    `--danger` e mostra a mensagem no lugar do tamanho.
  - **Divergências UIKIT × core (e a escolha):**
    - a linha da lista do UIKIT traz um botão `angle-right` e o texto
      "Paragraph" à direita — é a instância genérica do componente `item` da
      biblioteca, não o conteúdo real. **Seguimos o core**, que monta a linha
      com o tamanho do arquivo e um botão de **lixeira** para remover;
    - o UIKIT pinta borda, texto da área e nome do arquivo com
      `blue-warm-vivid-60` (#155BCB); o token do DS para isso é `--interactive`
      = `blue-warm-vivid-70` (#1351B4). **Seguimos o token**, pela regra do
      projeto (nenhum literal de cor);
    - o UIKIT desenha o raio da área em 6px; o core usa
      `--surface-rounder-sm` (4px). **Seguimos o token do core**;
    - o core esconde o `input` com `display:none` e põe um `<button
      aria-hidden>` no lugar, o que tira o campo do teclado. **Seguimos a regra
      de acessibilidade do projeto:** o input fica `sr-only` (focável) e a área
      é um `<label>` que espelha o foco dele;
    - o core esconde o texto de apoio quando há arquivos; o UIKIT o mostra junto
      com a lista. **Seguimos o UIKIT** — esconder texto de ajuda não ajuda
      ninguém.
  - **Fora desta geração:** o chip `.feedback` ("Campo inválido"/"Campo
    correto"/"Campo desabilitado" do UIKIT) segue composto pelo consumidor com o
    item `message`, como no Input/Textarea/Select; o **envio de fato** (progresso
    por arquivo, retry, tooltip do nome longo) segue a cargo do consumidor — o
    componente é controlado por `onFilesChange`, `loading` e `fileError`.
  - **Font Awesome:** ícones de upload (`faUpload`) e remover (`faTrash`) → traz o
    FA (SVG) como dependência. Testes de rótulo/seleção/remoção/multiple/
    feedback/loading/erro por arquivo/anúncio + axe em
    `registry/new-york/ui/upload.test.tsx`.

- **`tooltip` — Tooltip gov.br (geração 2).** Estende o Tooltip do shadcn/ui
  (Radix Tooltip) com a anatomia do `.br-tooltip`. Geometria, ênfases e
  densidades conferidas contra o UIKIT no Figma (nó `75:673` — props `state`
  info/danger/sucess/warning × `density` high/medium/low × os quatro `showArrow*`
  × `showLabel`) e contra o `tooltip.css` do `@govbr-ds/core`.
  - **Estrutura:** `TooltipProvider`, `Tooltip`, `TooltipTrigger`,
    `TooltipContent` (com seta) e as partes `TooltipText` (o `.text` do DS, o
    "Texto principal" do UIKIT: `--font-size-scale-base` em semibold) e
    `TooltipSubtext` (o `.subtext`, "Texto auxiliar").
  - **Tokens no portal:** como o conteúdo é portalado, é ele quem serve o bloco
    — `--tooltip-background`, `--tooltip-padding`, `--tooltip-radius`
    (`--surface-rounder-sm`), `--tooltip-max-width` (240px, do core),
    `--tooltip-gap` (`--spacing-scale-half`) e `--tooltip-shadow`
    (`--surface-shadow-sm`). Camada em `--z-index-layer-1`.
  - **Ênfases:** `info` (padrão, `--info`), `success`, `warning`, `danger` — o
    `danger` é o atributo `error` do core. As três primeiras são superfícies
    escuras (bloco de tinta `-dark`); o `warning` é superfície clara, e troca o
    bloco para `-light` (`--color-light` = o `--color-secondary-08` do core).
  - **Densidades (`size`):** `small`/`medium`/`large` = 8/12/16px, as
    high/medium/low do UIKIT. Padrão `medium`, que é a variante padrão do UIKIT.
  - **Posições:** as quatro do UIKIT (`side` do Radix), com a seta apontando
    para o gatilho na cor do balão. **Não** há posicionamento próprio aqui: o
    Radix/Floating UI faz o que o DS faz com Popper.js.
  - **Acessibilidade herdada do Radix:** abre por hover **e** por foco de
    teclado, associa `aria-describedby`, fecha por Escape. Sem ícone → **não**
    declara Font Awesome. Testes de hover/foco/associação/Escape, dos tokens
    servidos e das partes + axe em `registry/new-york/ui/tooltip.test.tsx`.
  - **Divergências UIKIT × core, e a escolha:**
    - **Alinhamento do texto:** o `core.css` alinha à esquerda
      (`justify-content: flex-start`); o UIKIT centraliza. Ficou **centralizado**
      — o UIKIT é a fonte de verdade visual e é o que o balão do DS mostra
      publicado.
    - **Densidade:** o `core.css` tem um único padding (`--spacing-scale-2x`,
      16px); o UIKIT tem três. Ficou com a **escala do UIKIT**, e o valor do core
      continua acessível como `size="large"`.
    - **Seta:** o core desenha 16×8 (bordas de 8px); o UIKIT, 13.856×6. Ficou a
      do **UIKIT**, por ser a medida desenhada.
    - **Peso do texto auxiliar:** o UIKIT mostra Rawline Regular (400); o
      `.subtext` do core é `--font-weight-medium` (500). Ficou o **core**, que é
      o CSS efetivamente publicado.
  - **Fora desta geração:** o tipo **`popover`** do core
    (`.br-tooltip[popover]`: `min-width` 240px / `max-width` 320px,
    `popover-header`/`body`/`footer`, `popover-image`/`popover-icon`, botão
    `.close` e `timer` de fechamento automático). Ele não existe no nó `75:673`
    do UIKIT e, sobretudo, **não é um tooltip**: abre por clique, é persistente e
    tem foco dentro — no Radix isso é `Popover`, não `Tooltip`, e construí-lo
    aqui seria reimplementar o primitivo errado. Quando entrar, entra como item
    próprio sobre `@radix-ui/react-popover` (com nome acessível no botão de
    fechar, que o core não dá). Junto dele fica de fora o `.link` do rodapé do
    popover.
  - **Pendência do `step`:** o `data-tooltip-text` que o core usa nas etapas sem
    rótulo visível continua fora do `step`. O nome acessível dessas etapas já
    está resolvido lá (rótulo `clipped`, para leitor de tela); o que falta é só a
    dica **visual** no hover, e ela agora é composição do consumidor —
    `TooltipTrigger asChild` em volta do `Step`. Embutir isso no `step` criaria
    uma `registryDependency` cruzada e é decisão da próxima geração dele.

- **`textarea` — Textarea gov.br (geração 1).** Substitui o textarea-template
  padrão do shadcn pela versão do `.br-textarea` (extraída do `core.css`),
  preservando a API. Geometria e estados conferidos contra o UIKIT no Figma (nó
  `72:9`). Espelha o Input: fundo `--background-light`, borda
  `--border-color-alternative` com raio de 6px, **placeholder** itálico em
  `base`/regular, **hover** por sobreposição (`--color-rgb` a 16%), **foco** com
  borda `--focus` e anel por `box-shadow` (em `:focus`, como o DS),
  **feedback** pela prop `status` (`success`/`danger`/`warning`/`info`) e
  **inválido** com borda `--danger` via `aria-invalid`. Padding por tamanho
  `small`/`medium`/`large` — o UIKIT mostra um único exemplar (16px na
  horizontal, 8px na vertical) e não define a escala, então ela segue o
  `core.css`, que é uniforme. Sem ícone → **não** declara Font Awesome.
  Testes de comportamento (digitação multilinha, tamanhos, invalid, disabled) +
  axe em `registry/new-york/ui/textarea.test.tsx`.

- **`tag` — Tag gov.br (geração 2).** Etiqueta/chip (`.br-tag`). Tipos, estados e
  geometria conferidos contra o UIKIT no Figma (nó `75:1228` —
  `type=text|interactive|status|score|icon` × `state=default|hover|selected|
  pressed|disabled|dragged`) e contra o `tag.css` + `examples.html` do
  `@govbr-ds/core`.
  - **Tipos (`variant`), cada um com a sua escala de densidade** (é o
    `--tag-small/-medium/-large` do core, que muda por tipo): `default` (texto,
    20/28/36), `interactive` (dispensável, 32/40/44), `count` (contagem,
    20/24/28), `status` (bolinha decorativa, 12/16/24) e `icon` (redonda só com
    ícone, 28/32/44). Antes a escala era única para todos os tipos — quem usava
    `interactive`/`count` verá a altura mudar.
  - **Tokens do DS servidos na raiz e apenas consumidos:** `--tag-size` (que o
    tamanho aponta para `--tag-small|-medium|-large`), `--tag-background`,
    `--tag-color`, `--tag-radius`, `--tag-padding-x`, `--tag-border-width`,
    `--tag-border-color` e `--tag-font-size`. `--tag-background` é o gancho de
    ênfase do próprio core (`.br-tag.support-01 { --tag-background: … }`, que o
    core declara mas não consome): trocar a tinta de uma etiqueta é redefinir
    esse token — foi assim que o `skip-link` deixou de precisar de paliativo.
    Cada custom property é declarada em **um** grupo de classes (o do tipo *ou* o
    da ênfase), porque classes de propriedade arbitrária empatam em
    especificidade e a ordem que vale seria a da folha gerada, não a da string.
  - **Ênfases:** `success`/`danger`/`warning`/`info` (`.br-tag.success` etc.), com
    a tinta do texto que o DS usa em cada fundo (o amarelo leva `--color-light`).
  - **Dispensável:** com `onRemove`, o × passa a ser o **`Button` do registry**
    (`variant="primary"` + `circle`, 28px = `--spacing-scale-3xh`, foco em
    `--focus-color-dark`), como o core faz com `.br-tag.interaction .br-button` —
    em vez do botão à parte da geração 1. O glifo continua em SVG inline
    (**sem** Font Awesome); ícones de conteúdo vêm pela prop `icon`, decorativa
    (`aria-hidden`).
  - **`TagSelect` (novo):** `.br-tag.interaction-select` — etiqueta selecionável.
    É um `input` (`checkbox` ou `radio`) fora da vista (`sr-only`, que mantém a
    ordem de foco) com um `label` estilizado, então a superfície inteira é o
    controle, com papel e nome acessível de verdade. Hover/pressed por
    sobreposição branca, foco tracejado vindo do input (`peer-focus-visible`),
    `--selected` quando marcada e a marca de seleção como elemento
    `aria-hidden` (o core usa `::after`).
  - **`srLabel`:** nas etiquetas sem texto legível (status/contagem/ícone), o
    conteúdo visível vira `aria-hidden` e o nome acessível sai de um `sr-only` —
    o mesmo papel do `title` dos exemplos do core, mas sem depender de `title`
    em `<span>`.
  - **Divergências UIKIT × `core.css`** (escolhas documentadas):
    - **Corpo do texto.** O `.br-tag` base usa `--font-size-scale-base` (14px); o
      UIKIT desenha **16.8px** nos tipos `text` e `interactive` (o core já usa
      16.8px no `interaction`). Ficamos com o **UIKIT**
      (`--font-size-scale-up-01`), como no `button` e no `skip-link`. `count` e
      `status` seguem em 14px, onde as duas fontes concordam.
    - **Padding horizontal.** O `tag.css` usa `--spacing-scale-baseh` (12px); o
      UIKIT desenha **8px** em todos os tipos (e o próprio core já usa 8px no
      `count`). Ficamos com o **UIKIT** (`--spacing-scale-base`). Isto e o item
      anterior resolvem a pendência aberta na revisão do `skip-link`.
    - **Afastamento ícone ↔ rótulo.** O core usa `margin-right` no primeiro
      ícone Font Awesome (12px); o UIKIT usa **gap de 8px**. Ficamos com o
      **UIKIT** (`gap`), que não depende de classe do Font Awesome.
    - **Onde hover/pressed acendem.** O UIKIT clareia a etiqueta **inteira**
      (branco a 30% e 65% — que são `--hover-dark` e `--pressed-dark`); o core
      só clareia o botão de remover no tipo dispensável, e a superfície inteira
      no selecionável. Ficamos com o **core**: no dispensável o corpo da
      etiqueta não é controle, e acendê-lo prometeria um clique que não existe.
      Os estados do UIKIT (`hover`/`pressed`/`selected`, este com a marca de
      seleção) descrevem justamente a etiqueta **selecionável**, onde a
      superfície inteira acende — e lá as duas fontes concordam.
    - **Desabilitada.** O `tag.css` só troca o cursor; o UIKIT esmaece a
      etiqueta. Ficamos com o **UIKIT** (`--disabled`, como o resto do DS), e a
      prop `disabled` também desabilita o dispensador.
    - **Raio dos tipos redondos.** O core mistura `50%` e `100em`; usamos
      `--surface-rounder-pill` nos dois (mesmo desenho num quadrado, e sem
      medida literal).
  - **Fora desta geração:** o estado **`dragged`** do UIKIT (borda, sombra e
    inclinação) — não existe no core nem há arrastar-e-soltar no registry; as
    ênfases `support-01..11`/`primary-*`/`secondary-*` do core, que são cores
    literais e não tokens semânticos (quem precisar delas redefine
    `--tag-background`); e o `.br-tag-input` (campo que produz etiquetas), que é
    outro componente. **Não há variante em fundo escuro** — nem no UIKIT nem no
    core —, então nenhuma prop de inversão foi inventada.
  - Testes de tipos/densidade/ênfase/`srLabel`/remoção/desabilitada e do
    `TagSelect` (seleção múltipla, seleção única, foco, desabilitada) + axe em
    `registry/new-york/ui/tag.test.tsx`. A demo da vitrine passou a mostrar os
    cinco tipos, as ênfases e a seleção múltipla.

- **`table` — Table gov.br (geração 1).** Estende o Table do shadcn/ui (elementos
  semânticos de tabela) com a anatomia do `.br-table` (extraída do `core.css`).
  Geometria conferida contra o UIKIT no Figma (nós `106:767`, a tabela completa,
  e `91:218`, os estados do cabeçalho de coluna).
  - **Estrutura:** `Table` (com container de rolagem e densidades
    `small`/`medium`/`large`), `TableHeader`, `TableBody`, `TableFooter`,
    `TableRow`, `TableHead` (com `sortable`), `TableCell`, `TableCaption`; e a
    casca opcional `TableContainer` + `TableTopBar`/`TableTitle`/`TableActions`
    e `TableBottomBar`, onde entram título, ações e paginação.
  - **Anatomia gov.br:** cabeçalhos com fundo `--background-alternative` e
    rótulo **semibold no azul interativo**; coluna ordenável com os fundos de
    hover (16%) e pressed (45%) do UIKIT; divisor `--gray-20` entre as linhas do
    **tbody** (não no `tfoot`); **hover** por sobreposição (`--color-rgb`);
    **linha selecionada** (`data-state="selected"`) com fundo `--selected` e
    paleta clara, para o conteúdo continuar legível sobre o azul vivo; `caption`
    fora da tela, como no DS — o título visível é o `TableTitle`. O recuo
    horizontal das células segue o UIKIT (12px), não os 24px do `core.css`.
  - Sem ícone → **não** declara Font Awesome. Testes de estrutura/semântica +
    axe em `registry/new-york/ui/table.test.tsx`.

- **`tabs` — Tabs gov.br (geração 2).** Abas (`.br-tab`), conferidas contra o
  UIKIT no Figma (nós `78:888` — a tab montada — e `78:852` — o `tab-item` nas
  oito combinações `horizontal`/`vertical` × `default`/`hover`/`pressed`/
  `activated`) e contra o `components/tab/tab.css` + `examples.html` do
  `@govbr-ds/core`. Estende o Tabs do shadcn/ui (Radix Tabs) — a navegação por
  setas continua sendo a do Radix (padrão WAI-ARIA).
  - **Estrutura:** `Tabs` (Root, com `size`/`counter`/`inverted`), `TabsList`,
    `TabsTrigger` (com `icon`/`count`/`countLabel`), `TabsContent`.
  - **Tokens na raiz:** a raiz passou a **servir** os tokens do `.br-tab`
    (`--tab-padding`, `--tab-small`/`--tab-medium`/`--tab-large` → `--tab-size`,
    além de `--tab-gap`, `--tab-direction`, `--tab-active-border`,
    `--tab-active-color` e `--tab-counter-offset`) e as partes só consomem.
    Sumiu o `cva` de padding que vivia no `TabsTrigger` lendo o tamanho por
    contexto — e, com ele, a dependência `class-variance-authority`.
  - **Shorthand de borda eliminado:** `[border-bottom:…]` na lista e no gatilho
    virou `border-bottom-width`/`-style`/`-color` separados, porque o
    tailwind-merge não resolve o shorthand e ele vazava para quem tentasse
    sobrescrever a borda via `className`. A espessura da lista é
    `--surface-width-sm` (1px) e a do indicador é `--surface-width-lg` (4px) —
    os tokens que valem exatamente os literais do `tab.css`.
  - **Estados novos:** **pressed** por sobreposição de gradiente
    (`rgba(var(--color-rgb), var(--pressed))`), que o UIKIT desenha (overlay a
    45%) e o `tab.css` esqueceu de publicar; o **foco** passou a usar o
    `--focus-offset` do próprio DS (`calc(var(--spacing-scale-half) * -1)`) e a
    cor `--focus` (não `--focus-color`), para que o `inverted` o remapeie.
  - **API nova:**
    - `icon` (`React.ReactNode`, `aria-hidden`): o ícone decorativo do
      `tab-item`. Fica ao lado do rótulo a partir de 576px e **empilhado acima
      dele** abaixo disso — é o `d-flex flex-column flex-sm-row` +
      `mb-1`/`mr-sm-1` do `examples.html`, que é também o par
      `vertical`/`horizontal` do UIKIT. Como no `menu`, o ícone é um nó
      recebido por prop: o item continua **sem** declarar Font Awesome;
    - `count` + `countLabel`: o `.results` do DS (ex.: `(124)`), posicionado
      fora do fluxo (`top: 100%`) para não empurrar a borda inferior das abas,
      em `--font-size-scale-base` e em semibold quando a aba está ativa.
      `countLabel` dá o texto acessível ("124 resultados") e torna o número
      visível decorativo; sem ele, o número entra no nome da aba;
    - `counter` na raiz: o `[data-counter=true]` do DS, que reserva na
      navegação a faixa ocupada pelos contadores;
    - `inverted`: o `.br-tab.inverted` / `.dark-mode` — só remapeia tokens
      (nunca classes `dark:`), inclusive a aba ativa, que no fundo escuro passa
      a `--background-light` na borda e `--color` no texto.
  - **Rolagem:** `TabsList` passou a render o par do DS — uma caixa que rola
    (`data-slot="tabs-nav"`, o `.tab-nav`, com a barra de rolagem estilizada em
    `--gray-10`/`--gray-30`/`--gray-40`) em volta da lista que carrega a borda
    (`data-slot="tabs-list"`, o `ul`). Sem isso o contador, que fica fora do
    fluxo, era recortado pela própria caixa de rolagem. A prop
    `containerClassName` estiliza a caixa externa; `className` continua indo
    para o `tablist`.
  - **Divergências resolvidas (UIKIT × core):**
    - o UIKIT pinta o **contador** de `#888` (= `--gray-40`) em todos os
      estados; o `tab.css` deixa o contador herdar `--color` e o repinta com
      `--active` + semibold quando a aba está ativa. Ficou o **core**, que é o
      CSS que o DS publica — e o `#888` do UIKIT não está vinculado a nenhuma
      variável do arquivo, é literal solto;
    - o UIKIT dá **8px** de espaço entre ícone e rótulo; o `examples.html` usa
      `mr-sm-1`/`mb-1`, que valem **4px**. Ficou 8px (`--spacing-scale-base`)
      no arranjo horizontal, do UIKIT, e 4px (`--spacing-scale-half`) quando o
      ícone empilha, do core — que é o único dos dois que descreve o empilhado;
    - o UIKIT **não** desenha o estado de **foco** nem o **desabilitado**;
      seguimos o core (`:focus-visible` tracejado, `:not(:disabled)` no hover);
    - o `tab.css` pinta o painel com `--text-color`, que o DS define no `body`
      como `var(--color)` mas o tema deste registry não serve; ficou
      `var(--text-color, var(--color))`, que honra os dois;
    - o `pt-[var(--spacing-scale-2x)]` do painel não existe em nenhuma das duas
      fontes (o DS confia nas margens do conteúdo). Ficou como estava na
      geração 1, para não mexer no desenho de quem já consome.
  - **Acessibilidade:** `tablist`/`tab`/`tabpanel` e `aria-selected` do Radix,
    foco visível, ícone com `aria-hidden` e contador com texto acessível.
    Testes de troca/teclado/`disabled`, tokens de densidade, longhands de
    borda, `inverted`, ícone e contador + axe em
    `registry/new-york/ui/tabs.test.tsx`.
  - **Fora desta geração:** o `.tab-item:first-child { padding-left: 0 }` /
    `:last-child { padding-right: 0 }` do `tab.css` — os `<li>` do DS não têm
    padding próprio, então as regras não têm efeito e aqui não há `<li>` (o
    Radix põe o `button` direto na `tablist`). A caixa de rolagem também não é
    um `<nav>`: é uma `div`, porque um landmark de navegação em volta de um
    `tablist` seria redundante para leitores de tela. E a reserva de espaço do
    contador virou `padding-bottom` na caixa que rola, no lugar do
    `margin-bottom` na lista que o `tab.css` usa — mesma geometria, mas a
    margem escapava da área rolável (e some se o consumidor tiver qualquer
    regra de reset de margem mais específica).

- **`switch` — Switch gov.br (geração 2).** Interruptor (`.br-switch`), conferido
  contra o UIKIT no Figma (nó `78:1250` — as oito combinações de
  ligado/desligado × default/hover/pressed/disabled) e contra o
  `components/switch/switch.css` do `@govbr-ds/core`. Estende o Switch do
  shadcn/ui (Radix).
  - **Anatomia gov.br:** trilha clara (`--background-light`) com borda
    `--border-color`; o **thumb** desliza e muda de cor (`--off` cinza →
    `--on` azul) — a trilha **não** é preenchida (fiel às duas fontes). A raiz
    passou a **servir** os tokens do DS (`--switch-height`, `--switch-width`,
    `--switch-toggle-size`, `--switch-icon-size`, com os pares
    `-small`/`-medium`/`-large` que o `.br-switch` declara) e as partes só
    consomem — sumiram os literais `h-[30px]`/`w-[52px]`/`translate-x-[22px]`
    que estavam repetidos por tamanho. O curso do thumb virou
    `calc(largura − thumb − 2 × --spacing-scale-half)` e o recuo lateral
    desconta a espessura da borda, porque o DS mede a folga de 4px pela borda
    externa da trilha.
  - **Estados novos:** **hover** e **pressed** por sobreposição de gradiente na
    cor do estado (`--off-rgb` desligado, `--on-rgb` ligado, nas opacidades
    `--hover`/`--pressed`) — é o que o core faz e o que o UIKIT desenha
    (rgba 0.16 e 0.45 sobre branco). **Foco** deixou de ser o outline tracejado
    e virou borda `--focus` + anel por `box-shadow` de `--surface-width-md`,
    que é o que o `switch.css` publica (mesma estratégia do `radio-group`; o
    `checkbox` segue tracejado porque o CSS dele é tracejado).
  - **API nova:** `icon` (a marca ✓/✗ dentro do thumb, o `.br-switch.icon`) e
    `SwitchStatus` (o `.switch-data`: o texto "Ligado"/"Desligado" ao lado,
    com `enabled`/`disabled` customizáveis e `inverted` para fundo escuro). O
    `SwitchStatus` não tem estado próprio — lê o estado do irmão anterior pelo
    `peer` do Radix, então continua servindo em formulário controlado ou não.
  - **Divergências resolvidas (UIKIT × core):**
    - o **UIKIT desenha a marca ✓/✗ sempre**; o core só a desenha com a classe
      `.icon`. Ficou o **core**: `icon` é opcional e vem `false`, porque é o CSS
      que o DS de fato publica e a documentação do componente mostra o
      interruptor liso. Quem quer o desenho do UIKIT passa `icon`;
    - o core desenha a marca com **Font Awesome** (`\f00d`/`\f00c`); aqui ela é
      **SVG inline**, como já se fez no `checkbox` — assim o item continua
      **sem** declarar Font Awesome em `dependencies`;
    - o UIKIT usa `#5992ED`/`#CCCCCC` literais para thumb ligado/desligado;
      ficaram os tokens `--on`/`--off`, que resolvem exatamente para
      `blue-warm-vivid-40` e `gray-20`;
    - o UIKIT não mostra o estado de **foco**; seguimos o core.
  - **Acessibilidade:** `role="switch"` com `aria-checked`, teclado, foco
    visível e marca decorativa com `aria-hidden`. Rótulo composto à parte (item
    `label`). Testes de comportamento (toggle, teclado, controlado, `disabled`,
    tokens de tamanho, marca opcional, `SwitchStatus`) + axe em
    `registry/new-york/ui/switch.test.tsx`.
  - **Fora desta geração:** as variantes de **posição do rótulo** do core
    (`.right` e `.top`, que só mudam de que lado do texto a trilha fica) não
    viraram prop — o rótulo é composto pelo consumidor, que já decide a ordem no
    próprio layout; e a `.dark-mode`, que no `switch.css` apenas repinta o texto
    do rótulo, está coberta pelo `inverted` do `SwitchStatus`. O switch do DS
    **não** tem estado inválido/válido — por isso, ao contrário de `checkbox` e
    `radio-group`, não há `aria-invalid` nem prop `valid` aqui.

- **`step` — Step gov.br (geração 2).** Indicador de etapas (stepper, `.br-step`),
  conferido contra o UIKIT no Figma (nós `190:2872` — os três tipos do stepper — e
  `84:2281` — o `step-indicator` com os oito estados) e contra o
  `components/step/step.css` + `examples.html` do `@govbr-ds/core`.
  - **Estrutura:** `Steps` (Root controlado por `currentStep`, que serve os
    tokens) e `Step` (cada etapa é um `<button>`). A raiz serve `--step-size`
    (`--step-small`/`--step-medium`/`--step-large` = 32/40/48), `--step-line`,
    `--step-empty`, `--step-empty-border`, `--step-simple-size`
    (`--step-simple-medium`/`--step-simple-large`) e `--step-simple-width`; as
    partes só consomem. O `carousel` continua servindo o próprio
    `--step-simple-size` para os pontinhos — nada mudou para ele.
  - **Tipos (`type`):** `number` (círculo numerado, padrão), `icon` (ícone no
    lugar do número, via prop `icon`), `void` (indicador vazio de 16px),
    `simple` (pontinhos de 8px, sem linha) e `text` (só a etapa atual, como
    `2/5`).
  - **Estados:** atual em `--active` (`aria-current="step"` + `aria-selected`),
    **hover** e **pressed** por sobreposição (`--hover`/`--pressed` sobre
    `--interactive-rgb`), **desabilitada** e **situações** (`alert`:
    `success`/`info`/`warning`/`danger`) em selo circular com ícone Font Awesome
    (check, exclamação, triângulo e ×, os mesmos glifos que o core injeta em
    `--step-alert-*-icon`). Por embutir ícone, o item passa a declarar o Font
    Awesome em `dependencies`.
  - **Layout:** `labelPosition` `bottom`/`top`/`left`/`right`, `orientation`
    `horizontal`/`vertical`, `size` `small`/`medium`/`large`, `scroll` (largura/
    altura mínima por etapa) e `inverted` (superfície escura só por remapeamento
    de token — sem classe `dark:`).
  - **Acessibilidade:** a estrutura passou a ser a do DS —
    `nav[role=none] > div[role=listbox][aria-orientation][aria-label] >
    button[role=option][aria-posinset][aria-setsize]`; o rótulo de cada etapa dá
    o nome acessível do controle e permanece na árvore de a11y mesmo quando o
    tipo o esconde visualmente. Testes de semântica, navegação, `disabled`,
    situações e axe (numerado, vertical/invertido, simple e text) em
    `registry/new-york/ui/step.test.tsx`.
  - **Divergências resolvidas (UIKIT × core × geração 1):**
    - a geração 1 tinha um estado **"concluída"** preenchido com `--interactive`
      que **nenhuma** das duas fontes tem: no UIKIT e no core a conclusão é o
      selo verde de check (`alert="success"`), e o único estado de preenchimento
      é o da etapa atual. O estado inventado saiu, junto com o `data-state`
      `completed`/`upcoming`;
    - o UIKIT preenche a etapa ativa com `blue-warm-vivid-90` e o token `--active`
      do tema é `blue-warm-vivid-80`; ficou **o token** (`--active`), que é o que
      o core aplica e o que o `carousel` já usa;
    - o selo de situação é um retângulo de 4px de raio no UIKIT e um **círculo**
      no core; ficou o círculo do core, que é o CSS que o DS de fato publica;
    - o rótulo é preto no UIKIT e `--interactive` no core (tipografia idêntica nos
      dois: `--font-size-scale-up-01`, peso medium); ficou o **token** do core, e
      ele assume a cor da situação quando há `alert`;
    - desabilitada: o UIKIT desbota o indicador inteiro a 45% e o core desbota só
      a borda; ficou borda **e** número/ícone em
      `rgba(var(--interactive-rgb), var(--disabled))` — o token de opacidade do
      core (0.45) com o efeito que o UIKIT mostra;
    - abaixo de 576px o core **oculta** (`display:none`) o rótulo lateral, o que
      apagaria o nome acessível do botão; aqui ele fica visualmente oculto mas
      presente na árvore de a11y.
  - **Fora desta geração:** a estilização da barra de rolagem
    (`::-webkit-scrollbar`) da versão rolável e o `data-tooltip-text` que o core
    usa nos tipos sem rótulo visível. Este último foi reavaliado na geração 2 do
    `tooltip` e **continua fora**: o nome acessível dessas etapas já está
    resolvido aqui (rótulo `clipped`), e a dica visual no hover é composição do
    consumidor (`TooltipTrigger asChild` em volta do `Step`) — embuti-la criaria
    uma `registryDependency` cruzada `step` → `tooltip`.

- **`skip-link` — Skip Link gov.br (geração 1).** Barra de atalhos de navegação
  (`.br-skiplink`): fica fora da tela até receber foco e desliza do topo,
  permitindo ao usuário de teclado/leitor de tela pular direto ao conteúdo, à
  navegação ou à busca. Estrutura, geometria e ARIA conferidas contra o UIKIT no
  Figma (nó `152:2533`, única variante `type=Default`) e contra o `skiplink.css`
  + `examples.html` do `@govbr-ds/core`.
  - **Estrutura (mudança de API).** No DS o `.br-skiplink` é o **container**
    (`<nav role="menubar">`) e cada atalho é um `.br-item`
    (`<a role="menuitem" accesskey>`) com a tecla de acesso numa `.br-tag` — não
    um link solto. Então `SkipLink` passou a ser a barra e os atalhos vêm em
    `SkipLinkItem`, que **reaproveita** os itens `item` (linha, hover, foco) e
    `tag` (etiqueta da tecla) do registry via `registryDependencies`, em vez de
    reimplementar estilo de linha ou de etiqueta.
  - **Duas variantes, as duas do core.** Padrão: os atalhos ficam **empilhados**
    no mesmo ponto (`position:absolute`) e cada um desliza sozinho ao receber
    foco, com `min-width` de 300px. `full`: barra **horizontal** única (a que o
    UIKIT desenha), com a sombra no container e os atalhos no fluxo, que desliza
    inteira via `:focus-within`.
  - **Como esconde.** `top: -100vh` com transição de `top` em `150ms ease-out`, o
    truque do próprio DS — nunca `display:none`/`visibility:hidden`, que tirariam
    o link da ordem de foco. Substitui o `translateY(-150%)` da versão anterior,
    que não vinha do core. Os atalhos seguem tabuláveis um a um e permanecem na
    árvore de acessibilidade; o estado é espelhado em `data-state`
    (`visible`/`hidden`) para ficar observável sem CSS computado.
  - **Tokens do DS servidos na raiz e apenas consumidos:** `--skiplink-layer`
    (`--z-index-layer-4`), `--skiplink-margin` (`--spacing-scale-2x`),
    `--skiplink-min-width`, `--skiplink-shadow` (`--surface-shadow-lg`),
    `--skiplink-duration` e `--skiplink-timing-function`.
  - **Divergências UIKIT × `core.css`** (escolhas documentadas):
    - **Tinta e peso do texto.** O `core.css` deixa o atalho com a cor do
      `.br-item` (`--color`, cinza, peso regular), porque `.br-item` vence o
      `a { color: var(--interactive) }` por especificidade; o UIKIT desenha
      **azul `--interactive` em semibold**. Ficamos com o **UIKIT** — um atalho
      precisa se ler como link. Feito por token: a linha aponta `--color` para
      `--interactive` e `--color-rgb` para `--interactive-rgb`, então a
      sobreposição de hover/pressed do `.br-item` continua correta sem repintar
      nada à mão.
    - **Corpo do texto.** O `.br-item` herda `--font-size-scale-base` (14px); o
      UIKIT desenha 16.8px. Ficamos com o **UIKIT**
      (`--font-size-scale-up-01`), como já se decidiu no `button`. A etiqueta
      acompanha, para o par não ficar desalinhado.
    - **Altura da linha.** Com `--item-padding-y` do core (8px) a linha fica em
      44px; o UIKIT desenha **60px**, que é exatamente a etiqueta de 28px mais
      `--spacing-scale-2x` acima e abaixo. Ficamos com o **UIKIT**, servindo
      `--item-padding-y: var(--spacing-scale-2x)` (o UIKIT mostra 15px/14px, que
      não existem na escala de espaçamento do DS).
    - **Afastamento texto ↔ etiqueta.** O `examples.html` usa `ml-1` (4px); o
      UIKIT desenha 16px. Ficamos com o **UIKIT** (`--spacing-scale-2x`).
    - **Sombra.** O UIKIT desenha `0 9px 3px rgba(0,0,0,.16)`; o token
      `--surface-shadow-lg` dá `0 6px 6px` na **mesma** opacidade. Ficamos com o
      **token**, pela regra de não usar medida literal.
  - **Fora desta geração:** o `padding` horizontal e o corpo da própria `Tag`
    (o UIKIT desenha 8px/16.8px, o `tag.css` usava `--spacing-scale-baseh` e
    `base`) ficaram para o item **Tag** do checklist, que decidiu pelo UIKIT —
    com isso o paliativo de `font-size` que estava aqui saiu, e a etiqueta agora
    só escolhe a tinta (`--tag-background`). O `role="menubar"`/`role="menuitem"` é o do DS oficial e foi
    mantido, embora o core não implemente navegação por setas — os atalhos
    continuam alcançáveis um a um por Tab. Os rótulos também divergem (o UIKIT
    tem "Mapa do Site", o `examples.html` tem "Rodapé"), mas isso é conteúdo do
    consumidor. Não há variante em fundo escuro no UIKIT → nenhuma prop de
    inversão.
  - Sem ícone → **não** declara Font Awesome. Testes de comportamento (ciclo
    foco → visível → blur → oculto nas duas variantes, `menubar`/`menuitem`,
    tecla de acesso, etiqueta decorativa) + axe em
    `registry/new-york/ui/skip-link.test.tsx`. A demo da vitrine passou a mostrar
    as duas variantes, e o `<main>` da casca ganhou `tabIndex={-1}` para o atalho
    mover o foco de fato.

- **`sign-in` — Sign In gov.br (geração 2).** Botão de login (`.br-sign-in` /
  `.br-button.sign-in`). Geometria e variantes conferidas contra o UIKIT no Figma
  (nó `126:2013` — props `type` internal/external/iconic × `density`
  high/medium/low × `version` standart/alternative) e contra o `signin.css` do
  `@govbr-ds/core`.
  - **Compõe o item `button`**, porque no DS o sign-in é literalmente um
    `.br-button` com a classe `sign-in`: hover/pressed por sobreposição, foco
    tracejado dourado, `disabled`, densidades, `block`, `circle`, `loading`,
    `active` e `asChild` vêm de lá. O sign-in só redefine o que o DS redefine.
  - **Superfície:** o `.br-sign-in` **não** é transparente — serve
    `--sign-in-background` e pinta o fundo. `variant="default"` (o
    `.br-sign-in` sem modificador, "Ênfase Secundária" do `examples.html` =
    `version=standart` do UIKIT) usa `--gray-2` com tinta `--interactive`;
    `variant="primary"` (= `version=alternative`) usa `--interactive-light` com
    tinta `--color-dark` e sobreposição nas opacidades *dark*.
  - **Fundo escuro:** prop `inverted` (`.br-sign-in.inverted` do DS), por troca
    de token (`--interactive-dark`, `--background-dark`, `--hover-dark`,
    `--pressed-dark`, `--focus-color-dark`) — sem classes `dark:`.
  - **Métrica própria:** padding horizontal de `--spacing-scale-2x` (o botão usa
    `3x`), gap de `--spacing-scale-half` e marca em `<img>` limitada a
    `--sign-in-img` (`--spacing-scale-2xh`, os 20px do DS) — é assim que sai o
    "tipo externo" com o logotipo gov.br. O "tipo icônico" do UIKIT é o `circle`
    do botão. Ícone/marca entram por `children` (icon-agnóstico → **não**
    declara Font Awesome).
  - **Divergências UIKIT × core (escolha registrada):**
    - **Superfície clara:** o UIKIT pinta a pílula em `gray-01` (#fcfcfc) e o
      ícone circular em `gray-02` (#f8f8f8); o `signin.css` usa `--gray-2` nos
      dois. Ficou o **core** — é uniforme, a diferença é imperceptível e o token
      já existe no tema.
    - **Peso da fonte:** o UIKIT escreve o rótulo em Rawline **Bold**; o core usa
      `--font-weight-semi-bold`. Ficou o **core**, para o sign-in não desalinhar
      do `button` (que tomou a mesma decisão).
    - **Densidade extra:** o UIKIT só desenha 32/40/48px (`small`/`medium`/
      `large`); o `xsmall` (24px) existe só no core e continua disponível.
  - **Fora desta geração:** o estado autenticado (avatar + nome + gatilho de
    menu) não vive neste nó nem no `signin.css` — no DS ele é o `.avatar` de
    `.header-actions`, já coberto pelos itens `header` e `avatar`. As ênfases
    `secondary`/`danger`/`success`/`warning`/`info` que o `signin.css` herda do
    botão não aparecem no UIKIT e não foram expostas na prop `variant`.
  - **Mudança de API:** o export `signInVariants` saiu. O sign-in não tem mais um
    `cva` próprio — quem precisava das classes deve usar o `buttonVariants` do
    item `button`, que agora é `registryDependency` do sign-in.
  - Testes de comportamento (type=button, ênfases, `inverted`, `circle`, marca em
    imagem, `loading`) + axe em `registry/new-york/ui/sign-in.test.tsx`.

- **`select` — Select gov.br (geração 1).** Estende o Select do shadcn/ui (Radix
  Select) com a anatomia do `.br-select` (extraída do `core.css`). Geometria e
  estados conferidos contra o UIKIT no Figma (nó `24:393` — default, focused/
  aberto, danger, success, disabled e multiselect).
  - **Estrutura:** `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`,
    `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator` e botões de
    rolagem.
  - **Gatilho = o campo do DS:** no `core.css` o `.br-select` é `.br-input` +
    `.br-list`/`.br-item`, então o gatilho **reusa o `inputVariants`** do item
    `input` (agora `registryDependencies`) — tamanhos `small/medium/large/
    highlight`, hover por sobreposição, foco dourado em `:focus` e **feedback
    pela prop `status`** (`success`/`danger`/`warning`/`info`, com `data-status`
    no elemento), que é o que o UIKIT desenha ao lado das mensagens "Campo
    inválido/correto". A seta (Font Awesome) mora num slot de 32px encostado na
    borda (`pr: --spacing-scale-half`), como o `.br-button.circle.small` que o DS
    coloca dentro do campo, e o valor corta com reticências. Aberto, o campo
    **mantém a moldura dourada** (`data-[state=open]`), já que o Radix leva o
    foco para o painel.
  - **Painel = o `.br-list` do DS:** largura do campo
    (`--radix-select-trigger-width`), **sem raio**, `--select-shadow`
    (`--surface-shadow-md`) e encostado no campo cobrindo a borda (o
    `margin-top: -2px`, aqui `calc(var(--surface-width-md) * -1)`). A rolagem é
    **nativa** até `--select-max-height` (404px), com a barra do DS
    (`::-webkit-scrollbar` em `--gray-10`/`--gray-30`/`--gray-40`) — os botões de
    seta do shadcn deixaram de ser renderizados (o DS não os tem), mas seguem
    exportados.
  - **Tokens do DS:** como o Root do Radix não renderiza DOM, é o painel que
    **serve** `--select-divider`
    (`var(--border-width) var(--border-style) var(--color-secondary-04)`),
    `--select-shadow`, `--select-max-height`, `--item-padding-x/y` (o
    `.br-select` engrossa o vertical para `--spacing-scale-2x`) e
    `--focus-offset` — as partes só consomem.
  - **Opções = o `.br-item`:** divisor `--select-divider` entre as linhas (menos
    na última), sobreposição de hover/navegação por **`--color-rgb`** (a tinta da
    linha, não `--interactive-rgb`), foco tracejado com o `--focus-offset` do
    select e **selecionada em `--selected` com o bloco de tinta `-dark`** — o
    mesmo mecanismo do item `item`. `SelectLabel` virou o `.br-item.highlighted`
    (fundo `--gray-2`, semibold), que é a linha "Selecionar todos" do UIKIT.
  - **Acessibilidade herdada do Radix:** `role="combobox"`/`listbox`/`option`,
    `aria-selected`, teclado completo. Embute ícone → traz o FA. Testes de
    abertura/seleção/teclado/`status`/opção marcada + axe (fechado e aberto) em
    `registry/new-york/ui/select.test.tsx`. (Setup: stubs de
    `hasPointerCapture`/`scrollIntoView` no jsdom.)
  - **Divergências e recortes.** (1) A geração anterior marcava a opção
    selecionada com um **check** em `--interactive`; nem o `core.css` nem o UIKIT
    fazem isso — os dois usam fundo `--selected` com texto claro —, então o check
    saiu. (2) O UIKIT desenha o padding vertical da linha em 12px, mas o
    `.br-select` do core manda `--item-padding-y: --spacing-scale-2x` (16px):
    ficamos no token, como já foi decidido no item `item` (quem quiser 12px
    sobrescreve `--item-padding-y`). (3) A seta: o UIKIT usa `caret-down/up`, o
    markup do core usa `angle-down/up` — seguimos o core, e a abertura gira o
    ícone 180° em vez de trocar de glifo (o resultado visual é o mesmo).
    (4) O `max-width: 400px`/`min-width: 100px` do `.br-select` **não** foi
    aplicado: não há elemento de raiz onde servi-los (o Root do Radix não
    renderiza DOM) e travá-los no gatilho quebraria composições legítimas — a do
    `pagination`, por exemplo, pede 88px. (5) A **seleção múltipla** (checkboxes
    nas linhas + "Selecionar todos") segue **fora desta geração**: o Radix Select
    não tem modo múltiplo; o rótulo de grupo já traz o visual da linha
    destacada. (6) O ícone à esquerda que o UIKIT desenha dentro do campo
    (lupa) é composição do consumidor (children do gatilho), não anatomia do
    select.

- **`scrim` — Scrim gov.br (geração 1).** Utilitário de sobreposição
  (`.br-scrim`, extraído do `core.css`) em três modos via prop `variant`:
  - **`foco`:** backdrop full-screen (fixed) controlado por `active`, escurece a
    tela para destacar um conteúdo centralizado;
  - **`inibicao`:** esmaece um container (indica área inativa) com camada
    decorativa (`aria-hidden`);
  - **`legibilidade`:** faixa inferior (`--surface-overlay-text`) para legibilidade
    de texto sobre imagem.
  - Usa `--surface-overlay-scrim`; camadas de escurecimento decorativas. Sem ícone
    → **não** declara Font Awesome. Testes dos três modos + axe em
    `registry/new-york/ui/scrim.test.tsx`.

- **`radio-group` — Radio Group gov.br (geração 1).** Estende o RadioGroup do
  shadcn/ui (Radix) com a anatomia do `.br-radio` (extraída do `core.css`).
  Geometria e estados conferidos contra o UIKIT no Figma (nós `78:1239` — o
  grupo com rótulo e mensagem de feedback —, `78:1210` — `control-option` — e
  `78:1174`, com os sete estados do `control-radio`: default, hover, selected,
  focused, danger, sucess e disabled).
  - **Estrutura:** `RadioGroup` (Root) e `RadioGroupItem`.
  - **Tamanhos** (novos, do `.br-radio.is-small`): `medium` (anel 24px
    `--spacing-scale-3x`, bolinha 16px `--spacing-scale-2x`) e `small` (anel 20px
    `--spacing-scale-2xh`, bolinha na metade dele — o `calc` deriva os 10px do DS
    do próprio token, em vez de fixar o literal). A raiz do item **serve**
    `--radio-size`/`--radio-bullet-size` (como o `.br-radio` faz) e a bolinha só
    **consome**.
  - **Anatomia gov.br:** anel `--background` com borda `--border-color`; marcado
    exibe a bolinha preenchida com `--selected`.
    - **Hover** (novo): sobreposição por `--hover-effect` sobre o anel quando não
      está desabilitado, como no `::before` do DS. O `.br-radio` não redeclara
      `--interactive-rgb` (o checkbox redeclara para `--interactive-light-rgb`),
      mas o resultado é o mesmo: na raiz do tema `--interactive-rgb` **já** é
      `--interactive-light-rgb`.
    - **Validação:** `aria-invalid` e a prop `valid` (`.br-radio.is-valid`, nova)
      trocam o **token** `--border-color` para `--danger`/`--success`, então a cor
      do estado sobrevive ao estado marcado — é o que o UIKIT desenha (anel
      vermelho/verde com a bolinha azul dentro).
    - **Foco:** passa a ser borda `--focus` com anel por `box-shadow`
      (`--surface-width-md`), o padrão do DS para o radio — e não mais o outline
      tracejado. As duas fontes concordam: é o que o `radio.css` faz e o anel
      dourado sólido que o UIKIT desenha no estado *focused*.
    - **Desabilitado** com `--disabled` e cursor bloqueado.
  - **Orientação:** o layout do grupo segue o `orientation` do Radix — vertical
    (padrão) com o afastamento de `.br-radio + .br-radio`
    (`--spacing-scale-base`), horizontal em linha com `--spacing-scale-4x`, que é
    o recuo que o UIKIT desenha à direita de cada `control-option`.
  - **Divergências UIKIT × core (e a escolha):**
    - *bolinha marcada* — o UIKIT a desenha com o ícone `circle` do Font Awesome
      em `--blue-warm-vivid-50`; o `radio.css` a desenha em CSS (`::after`
      circular em `--selected`, que é o mesmo `blue-warm-vivid-50`). Ficamos com o
      **core**: mesmo resultado visual sem obrigar o consumidor a instalar Font
      Awesome por causa de um disco.
    - *afastamento vertical entre opções* — o UIKIT dá 16px de recuo inferior a
      cada `control-option`; o `.br-radio + .br-radio` usa 8px
      (`--spacing-scale-base`). Ficamos com o **core**, que é o markup
      autoritativo e mantém o rádio coerente com a família do checkbox.
    - *peso do rótulo* — o `radio.css` põe o label em
      `--font-weight-medium`; o UIKIT desenha Rawline Regular. Como o rótulo é
      composto pelo consumidor (item `label`), a escolha fica com ele — fora
      desta geração.
  - **Fora desta geração:** o `hidden-label` (o `.br-radio` não o tem, só o
    checkbox), a variante `inverted`/`dark-mode` (classes `dark:` são proibidas no
    projeto) e a mensagem de feedback que o nó `78:1239` desenha abaixo do grupo —
    ela é o item `message`, composto pelo consumidor. O `checkbox` segue com o
    foco tracejado; harmonizar os dois é assunto de outro item.
  - **Bolinha em CSS** (o DS a desenha, não com ícone) → **não** declara Font
    Awesome. Seleção exclusiva e teclado herdados do Radix; rótulo composto à
    parte (item `label`). Testes de comportamento (exclusividade, teclado,
    disabled, tamanhos, válido, inválido, orientação) + axe em
    `registry/new-york/ui/radio-group.test.tsx`.

- **`pagination` — Pagination gov.br (geração 2).** Estende o Pagination do
  shadcn/ui (nav/ul/li semânticos) com a anatomia do `.br-pagination`. Geometria,
  estados e composição conferidos contra o UIKIT no Figma (nós `75:1399` —
  variantes *default* e *contextual* — e `75:1302` — `pagination-page` nos
  estados default/hover/pressed/actived) e contra
  `components/pagination/pagination.css` + `examples/` do core.
  - **Estrutura:** `Pagination` (agora com `size`), `PaginationContent`,
    `PaginationItem`, `PaginationLink` (com `isActive`/`asChild`),
    `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` +
    `PaginationEllipsisItem`, e os blocos da paginação contextual
    `PaginationPerPage`, `PaginationInformation`, `PaginationGoToPage` e
    `PaginationArrows`.
  - **O tamanho passou a ser do nav (mudança de API).** No DS o modificador é
    `.br-pagination.small|medium|large`, que serve `--pagination-size` para todas
    as partes; `size` saiu do `PaginationLink` e virou prop de `Pagination`
    (default `medium`), refletido também em `data-size`. Quem usava
    `<PaginationLink size="large">` passa a usar `<Pagination size="large">`.
  - **Ellipsis interativa.** Como no UIKIT (onde ela é um `button`) e no markup do
    core (`li.pagination-ellipsis > button[data-toggle=dropdown]` +
    `div.br-list[role=menu]`), `PaginationEllipsis` **com filhos** vira o gatilho
    que abre a lista das páginas omitidas: painel com `role="menu"`,
    `PaginationEllipsisItem` com `role="menuitem"`, rolagem em
    `--gray-10/30/40`, `z-index: var(--z-index-layer-1)` e altura máxima de 220px.
    **Sem filhos ela segue decorativa** (`aria-hidden` + texto oculto), então o uso
    da geração 1 continua valendo. O painel reaproveita o **Popover** do
    shadcn/Radix (já dependência do `datetimepicker`) em vez do DropdownMenu, para
    não introduzir `@radix-ui/react-dropdown-menu`; o teclado é o do Popover
    (Tab/Escape/clique fora), sem navegação por setas.
  - **Paginação contextual.** Os blocos são só layout + token: o controle de dentro
    é o `select`/`input` do próprio registry e o divisor vertical é o `divider`.
    `PaginationPerPage`/`PaginationGoToPage` servem a largura
    `--pagination-select-width` (88px) e a altura `--pagination-medium` ao controle
    descendente (por `data-slot`, não por `style` inline) e achatam o rótulo como
    o DS faz; `PaginationInformation` e `PaginationGoToPage` só aparecem de
    **576px** para cima (`d-none d-sm-flex` do DS).
  - **Prev/next circulares.** No DS são `.br-button.circle`: sem padding lateral e
    com largura igual à altura. Passam a consumir `--pagination-size`.
  - **Tokens cunhados:** `--pagination-list-max-height` (220px) e
    `--pagination-list-min-width` (4em) — nomes que este item cria porque o core
    traz esses dois valores literais, para que o consumidor possa sobrescrevê-los
    por `className`.
  - **Divergências UIKIT × core (e a escolha):**
    - *afastamento entre páginas* — o UIKIT desenha as páginas num auto-layout com
      `gap: 4px`; o core dá `margin: 0 calc(var(--pagination-margin) * 0.5)` a cada
      página, o que soma **8px** entre vizinhas. Ficamos com o **core**, que é a
      implementação publicada, e mantivemos o token.
    - *fundo da página em repouso* — no UIKIT o `pagination-page` tem fundo branco
      (`--pure-0`); no core `.page` é transparente e o hover/pressed são
      sobreposições de `--interactive-rgb`. Ficamos com o **core**: sobre a
      superfície clara do DS o resultado visual é o mesmo e a página não fica com
      um disco branco sobre fundos coloridos.
    - *tamanho de prev/next* — no core os botões de seta são `.br-button.circle`
      no tamanho padrão (40px) e só a ellipsis recebe
      `--button-size: var(--pagination-size)`; o UIKIT desenha os três com 32px, do
      mesmo tamanho das páginas. Ficamos com o **UIKIT**, porque uma seta maior que
      a página desalinha a fileira nos tamanhos `small`/`medium`.
    - *corpo do número* — o core não declara `font-size` em `.page` (herda os 14px
      do corpo); o UIKIT desenha 16.8px. Ficamos com o **UIKIT**
      (`--font-size-scale-up-01`), que é também o corpo do `.br-button`.
  - **Fora desta geração:** o `dark-mode`/`inverted` do `.br-pagination` (o projeto
    não usa `dark:` e a inversão será tratada junto com o resto do registry) e a
    navegação por setas dentro da lista da ellipsis.
  - **Acessibilidade:** `nav[aria-label="Paginação"]`, `aria-current="page"` na
    ativa, controles com nome acessível (inclusive o gatilho da ellipsis:
    "Abrir ou fechar a lista de paginação"), ícones decorativos. Testes de
    comportamento (abrir/fechar a lista, tokens, breakpoint) + axe em
    `registry/new-york/ui/pagination.test.tsx`.
  - **Font Awesome:** embute setas/ellipsis → traz o FA como dependência. Deps npm:
    `@radix-ui/react-slot`, `@radix-ui/react-popover`.

- **`notification` — Notification gov.br (geração 1).** Painel de notificações
  (`.br-notification`, extraído do `core.css`): a superfície ancorável a um
  gatilho (sino).
  - **Estrutura:** `Notification` (`role="region"` rotulado), `NotificationHeader`
    (com borda inferior), `NotificationBody` e `NotificationStatus` — o marcador de
    "não lida" que o UIKIT desenha à esquerda da linha, decorativo e posicionado
    como o `.status` do DS (reposicionado abaixo de 576px).
  - **Tokens do DS:** a raiz serve `--notification-width` (50vw),
    `--notification-height` (viewport menos o cabeçalho) e
    `--notification-padding`, e fica na camada `z-index: 1`. Abaixo de **576px** o
    painel toma a tela toda, o padding encolhe para o do item
    (`--spacing-scale-base`/`2x`) e a altura passa a ser mínima, com o corpo
    controlando a rolagem.
  - **O padding vive nas linhas, não no corpo:** como no DS, o
    `NotificationBody` não paga padding próprio — ele o aplica aos `item`
    descendentes, junto com `position: relative` (para o marcador), quebra de linha
    normal e a sobreposição de hover em `--rgb-secondary-08`.
  - Fundo `--background`, sombra `--surface-shadow-md`. Compõe com `tab` e `item`.
    Sem ícone → **não** declara Font Awesome. Testes de composição/tokens/status +
    axe em `registry/new-york/ui/notification.test.tsx`.
  - Conferido contra o UIKIT no Figma (nós `27:4192` e `87:11`), que mostram o
    painel com cabeçalho de usuário, abas e as mensagens com marcador nos estados
    default/hover/pressed/desabilitado.

- **`modal` — Modal gov.br (geração 1).** Estende o Dialog do shadcn/ui (Radix
  Dialog) com a anatomia do `.br-modal` + scrim (extraída do `core.css`).
  - **Estrutura:** `Modal`, `ModalTrigger`, `ModalClose`, `ModalOverlay`,
    `ModalContent`, `ModalHeader`, `ModalTitle`, `ModalDescription`, `ModalBody`,
    `ModalFooter`.
  - **Anatomia gov.br:** overlay com o token `--surface-overlay-scrim`, na camada
    `--z-index-layer-4` do DS; conteúdo `--background`/`--surface-shadow-sm` com
    **cantos retos** — o `.br-modal` não arredonda, e o UIKIT desenha a caixa reta;
    tamanhos `xsmall`/`small`/`medium`/`large`/`auto` servidos pelos tokens
    `--modal-*` e consumidos por `--modal-size`; cabeçalho com a escala/peso do DS
    e botão de fechar (Font Awesome `faXmark`), com o título reservando os 40px do
    fechar e truncando em três linhas; corpo rolável com a margem do DS (3x em
    cima, 2x embaixo), último filho sem margem e barra de rolagem em
    `--gray-10/30/40`; rodapé com as ações **à direita**, como o UIKIT.
  - **Acessibilidade herdada do Radix:** `role="dialog"` rotulado pelo título,
    foco preso, Escape e clique no overlay fecham. Desbloqueia o `cookiebar`.
    Testes de abertura/fechamento (Escape, close, overlay), largura e rodapé +
    axe em `registry/new-york/ui/modal.test.tsx`.
  - Conferido contra o UIKIT no Figma (nó `78:1355`).

- **`message` — Message gov.br (geração 1).** Mensagem de feedback (alerta) do
  `.br-message` (extraída do `core.css`); estende a ideia do Alert do shadcn.
  - **Estrutura:** `Message` (`role="alert"`), `MessageTitle`, `MessageBody`,
    com ícone de status automático e botão de fechar opcional (`onClose`).
  - **Variantes:** `default`, `success`, `danger`, `warning`, `info` — **caixa
    tingida** (`*-alternative`), **sem faixa colorida**: o `.br-message` não tem
    borda nem listra, e o `--feedback-background` do DS é usado como *fundo* pelo
    `.feedback` (o chip inline de campo), não como barra aqui. No `warning` o ícone
    fica em `--color`, e não em amarelo — é o que o DS faz e o que o UIKIT desenha.
  - **Tokens com os nomes do DS:** `--message-background`, `--message-text`,
    `--message-color-icon` e `--feedback-background`; cada variante também serve
    `--interactive`/`--interactive-rgb`, de onde o botão de fechar tira a cor e a
    sobreposição de hover.
  - **Espaçamentos do DS:** o conteúdo perde o padding esquerdo quando há ícone
    (`.icon + .content`), o último filho não empurra margem inferior e o fechar é
    afastado só à direita e no topo.
  - **Font Awesome:** ícones de status (`faCheckCircle`/`faTimesCircle`/
    `faExclamationTriangle`/`faInfoCircle`) e fechar (`faXmark`) → traz o FA (SVG)
    como dependência. Ícones decorativos (`aria-hidden`); fechar com nome
    acessível. Testes de variantes/fechar/espaçamento + axe em
    `registry/new-york/ui/message.test.tsx`.
  - Conferido contra o UIKIT no Figma (nós `74:634` e `20:886`).

- **`magic-button` — Magic Button gov.br (geração 1).** Botão de ação flutuante
  (FAB) do `.br-magic-button` (extraído do `core.css`): anel de suporte
  (`--gray-5`, `--surface-shadow-md`, pill) envolvendo um botão circular
  (`--interactive-alternative`/`--color-dark`) com ícone.
  - **Tamanhos:** `small`/`medium`/`large`, escolhidos pelos tokens do DS
    (`--magic-size`/`--magic-support-size` e os pares `--magic-*`/
    `--magic-support-*`), servidos no anel e apenas consumidos pelas partes — o
    anel é feito de **padding** `(suporte − botão) / 2`, como no `.br-magic-button`,
    e vive na camada `--magic-z-index` (`--z-index-layer-1`).
  - **Formatos:** `circle` (padrão, o `.br-button.circle` do DS) e **pílula com
    rótulo** (`circle={false}`), que o UIKIT também desenha — a largura deixa de
    ser travada para o rótulo poder crescer, com o texto em
    `--font-size-scale-up-02`/semibold e o ícone em `--icon-size-lg`.
  - **Estados:** hover **e pressed** por sobreposição (rgba de `--color-dark` nas
    opacidades `--hover`/`--pressed`), com o seletor `:not(:disabled)`; foco
    tracejado dourado **fora do anel** (`--focus-offset` = metade da folga + 4px,
    a fórmula do DS); `disabled` com `--disabled`.
  - **Icon-agnóstico:** o ícone vem como `children` → **não** declara Font
    Awesome. No formato circular, exige `aria-label`. Testes de
    comportamento/tokens/formato + axe em
    `registry/new-york/ui/magic-button.test.tsx`.
  - Conferido contra o UIKIT no Figma (nó `20:32`), que desenha os dois formatos
    (pílula com rótulo e circular) nos estados default/hover/desabilitado.

- **`loading` — Loading gov.br (geração 1).** Indicador de carregamento
  (`.br-loading`, extraído do `core.css`).
  - **Indeterminado:** anel girando com **uma volta a cada 1,3s** (o `spinAround`
    do DS — o `animate-spin` do Tailwind gira em 1s), nos diâmetros
    `--loading-indetermined-diameter-sm/md` (24/44px) e com a espessura do DS
    (2px no `sm`, 4px no `md`); `role="status"` com rótulo acessível.
  - **Determinado:** progresso circular 0–100% com `role="progressbar"` e
    `aria-valuenow`, no `--loading-diameter` (84px) e traço `--loading-stroke`
    (5px). O DS desenha isso com ~100 regras CSS; aqui foi reinterpretado com
    **SVG** (mesmo visual, mais robusto e acessível).
  - **Tokens do DS:** a raiz serve `--loading-diameter`, `--loading-stroke`,
    `--loading-indetermined-color`, `--loading-indetermined-diameter-sm/md` e
    `--loading-size`, além do `position: relative` e da camada
    `--z-index-layer-4`, e as partes apenas os consomem.
  - Cores em token (`--interactive`, `--border-color`); sem ícone → **não**
    declara Font Awesome. Testes de ambos os modos + axe em
    `registry/new-york/ui/loading.test.tsx`.
  - Conferido contra o UIKIT no Figma (nó `75:819`). A **legenda visível**
    ("Carregando…", abaixo no `md` e ao lado no `sm`) e o link de cancelar que o
    UIKIT desenha são composição do consumidor, como no DS — aqui o `label` é o
    nome acessível.

- **`list` — List gov.br (geração 1).** Container de lista (`.br-list`, extraído
  do `core.css`) que agrupa itens.
  - **Estrutura:** `List` (semântico `<ul>` por padrão, com `asChild` para
    `<ol>`/`<nav>`) e `ListHeader` (título do grupo, `--font-weight-bold`).
  - **Orientação:** vertical (padrão) e `horizontal` — nesta, como no DS, o
    cabeçalho ocupa a **fileira inteira** (`width: 100%` + `flex-grow`) e as linhas
    dividem o espaço (`flex: 1`, `width: auto`) com a **altura mínima de 56px**.
  - **Densidade `lines`** (`one`/`two`/`three`, o `.br-list[data-one-line]` e
    afins): fixa a altura das linhas em 2em/4em/6em e tira o padding vertical
    delas.
  - **Sublista:** recolhe com a transição de 400ms do DS e recua as linhas em
    `--spacing-scale-3x`, como o `.br-item[data-toggle] ~ .br-list`.
  - **Hover da linha destaca o botão** que ela carrega (sobreposição de
    `--interactive-rgb`), como o `.br-list .br-item .content:hover button`.
  - Compõe com os itens **`item`** (linhas) e **`divider`** (separadores) —
    declara `item` como `registryDependencies`. Sem ícone → **não** declara Font
    Awesome. Testes de semântica/composição/orientação/densidade + axe em
    `registry/new-york/ui/list.test.tsx`.
  - Conferido contra o UIKIT no Figma (nó `26:807`), que mostra a lista vertical
    com grupo colapsável e a horizontal com as linhas lado a lado separadas por
    divisor vertical. As alturas por linha da **horizontal** (56/72px no
    `.one-line`/`.two-lines` de cada item) ficam a cargo do consumidor: no DS elas
    vivem no item, não na lista.

- **`item` — Item gov.br (geração 1).** Primitivo de linha de lista (`.br-item`,
  extraído do `core.css`) — a unidade base reutilizada por List, Menu e afins.
  - **Composável:** `asChild` (renderize como `<li>`, `<a>` ou `<button>`).
  - **Interativo (opcional):** `interactive` liga cursor, sobreposição no hover
    **e no pressed** (rgba de `--color-rgb` nas opacidades `--hover`/`--pressed`)
    e foco tracejado dourado com o offset interno do DS.
  - **Estados de fundo:** `selected` (`.br-item.selected` → `--selected`) e
    `active` (`.br-item.active`, o "activated" do UIKIT → `--active`). Nos dois, o
    DS **não repinta o texto**: troca o bloco de tokens de tinta para as versões
    `-dark`, e o que consome (`--color`, `--hover`, `--focus-color`…) segue igual.
  - **Desabilitado:** `--disabled`, tanto em `<button>`/`<a>` (`:disabled`) quanto
    via `aria-disabled` quando a linha não é um controle nativo.
  - **Tokens do DS:** a raiz serve `--item-padding-x` (`--spacing-scale-2x`),
    `--item-padding-y` (`--spacing-scale-base`) e `--focus-offset`, e apenas os
    consome — dá para retunar a linha sobrescrevendo o token. Sem ícone → **não**
    declara Font Awesome. Testes de composição/interatividade/estados + axe em
    `registry/new-york/ui/item.test.tsx`.
  - Estados conferidos contra o UIKIT no Figma (nó `26:633`: default, hover,
    pressed, selected, activated, disabled e dragged, na horizontal e na
    vertical). Duas notas: o UIKIT desenha o padding vertical em 12px, mas o
    `.br-item` do core define `--item-padding-y: --spacing-scale-base` (8px) e
    ficamos no token, que é o que List/Menu/Footer já assumem — quem quiser os
    12px sobrescreve `--item-padding-y` (há token: `--spacing-scale-baseh`); e o
    estado `dragged` (borda `--interactive` + sombra) segue fora desta geração,
    junto com o arrastar-e-soltar.

- **`input` — Input gov.br (geração 1).** Substitui o input-template padrão do
  shadcn pela versão do `.br-input` (extraída do `core.css`), preservando a API.
  Geometria e estados conferidos contra o UIKIT no Figma (nó `20:1025`).
  - **Tamanhos:** `small` (32px), `medium` (40px, padrão), `large` (48px) e
    `highlight` (56px) via `--spacing-scale-4x/5x/6x/7x` — o `highlight` é o
    campo de destaque do DS: fundo `--gray-2`, **sem borda** e com recuo de 24px
    (é o da busca do cabeçalho).
  - **Anatomia gov.br:** fundo `--background-light`, borda
    `--border-color-alternative` com raio `--surface-rounder-sm`, tipografia em
    token e **placeholder** itálico em `base`/regular, como o DS define
    globalmente; **hover** por sobreposição (`--color-rgb` a 16%, o overlay que
    o UIKIT desenha); **foco** com borda `--focus` e anel por `box-shadow`
    (padrão do DS, não tracejado) — em `:focus`, e não `:focus-visible`, para o
    campo destacar também quando o foco chega pelo clique; **feedback** pela
    prop `status` (`success`/`danger`/`warning`/`info`), com borda de 2px na cor
    correspondente; **inválido** com borda `--danger` mais grossa via
    `aria-invalid`.
  - Campo "bare" (rótulo composto com o item `label`); sem ícone → **não** declara
    Font Awesome. Testes de comportamento (digitação, tamanhos, invalid, disabled,
    associação com label) + axe em `registry/new-york/ui/input.test.tsx`.

- **`divider` — Divider gov.br (geração 1).** Estende o Separator do shadcn/ui
  (Radix) com a anatomia do `.br-divider` (extraída do `core.css`).
  - **Orientação:** `horizontal` (padrão) e `vertical`.
  - **Espessura:** `sm`/`md`/`lg` → `--surface-width-sm/md/lg`; cor
    `--border-color`; traço `solid` ou `dashed` (prop `dashed`).
  - **Variante com rótulo:** passando `children`, vira uma linha com conteúdo
    central (`.br-divider.content`), com as linhas em `::before`/`::after` — na
    vertical elas usam a **borda direita** e **sem margem**, como o
    `.vertical.content` do DS.
  - **`inverted`** (`.br-divider.inverted`, o "fundo-escuro" do UIKIT): troca o
    **token** `--border-color` para `--pure-0`, para a linha aparecer sobre fundo
    escuro. É o estado padrão do componente no Figma.
  - Sem ícone → **não** declara Font Awesome. Testes de orientação/espessura/
    rótulo/inverted + axe em `registry/new-york/ui/divider.test.tsx`.
  - Espessuras e estados conferidos contra o UIKIT no Figma (nó `13:164`): as
    larguras 1/2/4px do UIKIT são exatamente `--surface-width-sm/md/lg`.

- **`checkbox` — Checkbox gov.br (geração 1).** Estende o Checkbox do shadcn/ui
  (Radix + `data-slot`) com a anatomia do `.br-checkbox` (extraída do `core.css`).
  - **Tamanhos:** `medium` (24px, `--spacing-scale-3x`) e `small` (20px,
    `--spacing-scale-2xh`).
  - **Anatomia gov.br:** caixa clara (`--background-light`) com borda
    `--border-color` e raio `--surface-rounder-sm`.
    - **Marcado:** a caixa **continua clara** e é a **marca** que fica
      `--selected` — é o `::after` do `.br-checkbox` e é o que o UIKIT desenha
      (check azul sobre branco).
    - **Indeterminado:** aí sim a caixa é preenchida com `--selected` e o traço
      inverte para `--background-light`.
    - **Hover:** sobreposição de `--interactive-light-rgb` sobre a caixa, como no
      DS. **Foco** tracejado dourado. **Desabilitado** com `--disabled`.
    - **Validação:** `aria-invalid` e a prop `valid` (`.br-checkbox.is-valid`)
      trocam o **token** `--border-color` para `--danger`/`--success`, então a cor
      do estado sobrevive ao estado marcado.
  - **Marca de seleção em SVG inline** (o DS a desenha via CSS, não com ícone) →
    o item **não** declara Font Awesome. Estado indeterminado com barra.
  - **Acessibilidade:** `role="checkbox"` com `aria-checked` (incl. `mixed`),
    operável por teclado, rótulo composto à parte (item `label`). Testes de
    comportamento (toggle, teclado, indeterminado, disabled, invalid, valid) +
    axe em `registry/new-york/ui/checkbox.test.tsx`.
  - Estados conferidos contra o UIKIT no Figma (nós `78:1171`, `78:1104` e
    `66:48`, este último com os oito estados do `control-checkbox`).

- **`carousel` — Carousel gov.br (geração 1).** Estende o Carousel do shadcn/ui
  (embla-carousel-react + contexto) com a anatomia do `.br-carousel`.
  - **Estrutura:** `Carousel`, `CarouselContent`, `CarouselItem`,
    `CarouselPrevious`, `CarouselNext`, `CarouselDots` (+ tipo `CarouselApi`).
  - **Anatomia gov.br:** slideshow com **transição de fade** (plugin oficial
    `embla-carousel-fade`, como no DS — ligável/desligável pela prop `fade`); a
    raiz serve os tokens `--carousel-min-height` (400px) e
    `--carousel-button-margin` e **não** força cor de texto (no DS só
    `.inverted`/`.dark-mode` trocam a tinta); setas laterais são o **botão
    terciário circular** do DS (`.br-button.terciary.circle` do exemplo do core),
    com ícone `chevron-left`/`chevron-right`, de onde vêm hover, foco tracejado e
    desabilitado; **indicadores de passo** (dots) com o diâmetro
    `--step-simple-size` (8px) do `.br-step[data-type=simple]`, `--gray-20` quando
    inativos e `--active` no corrente, espaçados em 16px como o UIKIT, que
    navegam até o slide e marcam o ativo com `aria-current`.
  - **Acessibilidade:** `region[aria-roledescription="carousel"]`, slides como
    `group[aria-roledescription="slide"]`, setas com nome acessível e ícones
    decorativos, navegação por seta do teclado. Testes de estrutura + axe em
    `registry/new-york/ui/carousel.test.tsx`.
  - **Font Awesome:** embute ícone (setas) → traz o FA (SVG) como dependência.
    Passa a declarar o `button` como `registryDependency`, porque as setas são o
    botão do DS.
  - Ícones, cores dos indicadores e espaçamentos conferidos contra o UIKIT no
    Figma (nó `263:2999`). O botão central de **play/pause** que o UIKIT desenha
    (controle de autoplay) segue fora desta geração, junto com o próprio autoplay.
    O UIKIT pinta o ponto corrente em `blue-warm-vivid-90`; aqui usamos o token
    semântico `--active` (`blue-warm-vivid-80`), como o `.br-step` do core.

- **`card` — Card gov.br (geração 1).** Estende o Card do shadcn/ui (divs +
  `data-slot`, mesma API) com a anatomia do `.br-card` (extraída do `core.css`).
  - **Estrutura:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`,
    `CardAction`, `CardContent`, `CardFooter`.
  - **Anatomia gov.br:** superfície `--background`/`--color` com **sombra**
    `--surface-shadow-sm` (sem borda nem cantos arredondados, fiel ao DS); a raiz
    serve os tokens `--card-padding` (`--spacing-scale-2x`) e
    `--card-height-fixed` (250px), e as áreas apenas os **consomem** — como no
    `.br-card`, então sobrescrever o token retuna o card inteiro; cabeçalho sem
    padding inferior e rodapé sem padding superior; o último descendente do
    conteúdo tem a margem inferior zerada.
  - **Tipografia (UIKIT):** título em `--font-size-scale-up-02` (20,16px) e
    `--font-weight-bold`; subtítulo em `--font-size-scale-down-01` e
    `--font-weight-regular`, herdando a tinta do card — a hierarquia vem do
    tamanho e do peso, não de uma cor esmaecida.
  - **`hFixed`** (`.br-card.h-fixed` do DS): o conteúdo para em
    `--card-height-fixed` e rola, com a barra de rolagem em `--gray-10/30/40`, e o
    rodapé recupera o padding de cima.
  - Sem ícone → **não** declara Font Awesome. Testes de composição/estrutura +
    axe em `registry/new-york/ui/card.test.tsx`.
  - Tipografia, padding e sombra conferidos contra o UIKIT no Figma (nós
    `191:6752` e `191:6454`). A composição do `card-area` do UIKIT (avatar +
    título/subtítulo + botão de ação; rodapé com rótulo à esquerda e ícones à
    direita) é obtida por composição, não por variante própria.

- **`breadcrumb` — Breadcrumb gov.br (geração 1).** Estende o Breadcrumb do
  shadcn/ui (componentes semânticos `nav`/`ol`/`li` + `Slot`) com a anatomia do
  `.br-breadcrumb` (extraída do `core.css`).
  - **Estrutura:** `Breadcrumb`, `BreadcrumbList`, `BreadcrumbHome`,
    `BreadcrumbItem`, `BreadcrumbLink` (com `asChild`), `BreadcrumbPage`,
    `BreadcrumbSeparator`, `BreadcrumbEllipsis`.
  - **Anatomia gov.br:** a raiz carrega `font-size-scale-down-01`, peso medium,
    `inline-grid`, `position: relative` e `min-height: --spacing-scale-7x`, como
    o `.br-breadcrumb`; a lista **rola na horizontal** (`overflow-x: auto`) em
    vez de quebrar linha; links com truncamento (`max-w-[180px]`) e cor
    `--interactive`; página atual em `--color` com `aria-current="page"`;
    separadores em **`angle-right` (Font Awesome `faAngleRight`)** na cor
    `--border-color`, tamanho `--icon-size-sm`, com o `margin-right: -6px` do DS.
  - **`BreadcrumbHome`:** o `.crumb.home` do DS — só o espaçamento e o
    `--focus-offset` negativo; o botão circular com o ícone de casa e o nome
    acessível é composto pelo consumidor (a vitrine usa o `Button circle`).
  - **Acessibilidade:** `nav[aria-label="breadcrumb"]`; `role="list"` explícito
    na `ol` (o `list-style: none` apaga a semântica em alguns leitores);
    separadores e ellipsis decorativos (`aria-hidden`, `role="presentation"`);
    página atual focalizável (`tabindex="0"`), como no DS; foco tracejado dourado
    nos links e na página atual. Testes de comportamento + axe em
    `registry/new-york/ui/breadcrumb.test.tsx`.
  - Ícone do separador, cores e espaçamentos conferidos contra o UIKIT no Figma
    (nó `80:983`), que desenha o separador como `angle-right` — o exemplo HTML do
    `@govbr-ds/core` usa `fa-chevron-right`, e aqui seguimos o UIKIT. O
    truncamento por `menu-mobil` (botão que abre um card com os níveis
    escondidos) segue fora desta geração.
  - **Font Awesome:** embute ícone (separador/ellipsis) → traz o FA (SVG) como
    dependência do item.

- **`avatar` — Avatar gov.br (geração 1).** Estende o Avatar do shadcn/ui
  (Radix + `data-slot`) com a anatomia do `.br-avatar` (extraída do `core.css`).
  - **Estrutura:** `Avatar` (Root), `AvatarImage`, `AvatarFallback`. Fallback
    aparece quando a imagem não carrega (comportamento do Radix).
  - **Tamanhos:** `small` (40px, padrão via `--spacing-scale-5x`), `medium`
    (100px) e `large` (160px). Os diâmetros medium/large são literais do próprio
    DS — não há token semântico de tamanho de avatar no `@govbr-ds/core`.
  - **Tipos (prop `type`, espelhando o UIKIT):** `icon` (padrão) com fundo
    `--blue-10` e conteúdo `--blue-warm-20`, como o `.br-avatar .content`;
    `letter` com fundo `--violet-warm-vivid-70` e texto `--pure-0`, como o UIKIT
    desenha as iniciais — o `core.css` pinta as duas de azul, o que deixaria
    iniciais em ~1.2:1 de contraste. O tipo `photo` do UIKIT não precisa de par
    próprio, porque a imagem cobre o círculo.
  - **Tipografia:** iniciais em caixa-alta e `--font-weight-bold`; escala
    tipográfica por tamanho (`--font-size-scale-up-03/07/11`).
  - **Ícone do fallback:** dimensionado pelos `--avatar-icon-*` do DS
    (`--icon-size-2x/5x/8x` = 32/80/128px), servidos por tamanho em
    `--avatar-icon-size`, com o deslocamento de `0.25em` do DS — o mesmo recorte
    do UIKIT.
  - **Icon-agnóstico:** o fallback aceita iniciais (padrão) **ou** um ícone
    passado pelo consumidor — por isso o item **não** declara o Font Awesome como
    dependência. Testes de comportamento (fallback, tamanhos, tipos, tamanho do
    ícone) + axe em `registry/new-york/ui/avatar.test.tsx`.
  - Cores, geometria e recorte do ícone conferidos contra o UIKIT no Figma
    (nó `75:1452`).

- **`accordion` — Accordion gov.br (geração 1).** Estende o Accordion do shadcn/ui
  (Radix + `data-slot`) com a anatomia e o comportamento do `.br-accordion`
  (extraídos do `core.css`, não da documentação). Todo estilo é lastreado em token.
  - **Estrutura:** `Accordion` (Root), `AccordionItem`, `AccordionTrigger`,
    `AccordionContent`. Modos `single`/`multiple` e `collapsible` herdados do Radix.
  - **Anatomia gov.br:** seta (Font Awesome `faAngleDown`) à **esquerda** do título,
    que **gira 180°** ao abrir; título em `--font-weight-semi-bold` quando ativo;
    bordas em `--color-secondary-04`; cores/tamanhos via `--interactive`,
    `--font-size-scale-up-01`, `--spacing-scale-*`.
  - **Comportamento:** mostra/esconde **sem animação de slide** — fiel ao DS, que usa
    `display: none/block` (não replicamos o slide do shadcn).
  - **Estados:** hover por sobreposição `linear-gradient` de `--interactive-rgb`;
    `focus-visible` com outline tracejado dourado; `disabled`.
  - **Acessibilidade:** o gatilho é `<button>` com `aria-expanded`/`region`
    associada (Radix); a seta é decorativa (`aria-hidden`), sem virar nome
    acessível. Testes de comportamento (single/collapsible/teclado) + axe em
    `registry/new-york/ui/accordion.test.tsx`.
  - **Font Awesome integrado aqui:** é o 1º componente a embutir ícone. Traz
    `@fortawesome/{fontawesome-svg-core,free-solid-svg-icons,react-fontawesome}`
    (v7, modo SVG) como `dependencies` do item. Ver
    [`docs/decisoes/icones-font-awesome.md`](docs/decisoes/icones-font-awesome.md)
    (inclui a revisão v5 → v7).

- **`button` — Button gov.br (geração 1).** Estende o Button do shadcn/ui
  (cva + Slot + `data-slot`) com a anatomia e o comportamento do `.br-button`
  (extraídos do `core.min.css`, não da documentação). Todo estilo é lastreado em
  token — nenhum valor literal de cor/medida.
  - **Variantes:** `primary`, `secondary` (branco + borda azul), `tertiary`
    (botão de texto), `danger`, `success`, `warning`, `info`.
  - **Densidades:** `xsmall` (24px), `small` (32px), `medium` (40px, padrão),
    `large` (48px) — alturas via `--spacing-scale-3x/4x/5x/6x`.
  - **Formas:** `block` (largura total) e `circle`.
  - **Estados:** hover/pressed por sobreposição `linear-gradient` de
    `--interactive-rgb` — nas ênfases de fundo sólido escuro (primary, danger,
    success, info) a sobreposição branca usa as opacidades **dark** (30% e 65%),
    como o UIKIT desenha; `active` (o "actived" do UIKIT: fundo `--active` e
    conteúdo claro); `focus-visible` com outline tracejado dourado (`--focus-*`);
    `disabled`; `loading` (anel de 24px/2px com uma volta a cada 1,3s, como o
    `.loading::before` do DS — decorativo, `aria-hidden`, com `aria-busy` e
    interação bloqueada, mantendo a **cor cheia** do botão, já que no UIKIT quem
    esmaece é o `disabled`).
  - A sobreposição de hover/pressed usa o seletor `:not(:disabled)`, e não
    `:enabled` — que só casa com controles de formulário e deixava o botão sem
    hover quando renderizado como link (`asChild` sobre `<a>`).
  - Geometria e estados conferidos contra o UIKIT no Figma (nó `15:17`).
  - **Padrão de variante:** `primary` (ajuste de DX; o DS trata primary como
    modificador sobre a base terciária).
  - **Acessibilidade:** nome acessível via conteúdo ou `aria-label` (obrigatório
    em botão só-ícone); spinner decorativo; suporte a `asChild`. Testes de
    comportamento + axe em `registry/new-york/ui/button.test.tsx`.
  - **Ciclo de instalação validado** num projeto Next.js limpo:
    `shadcn add @shadcn-govbr/button` → `tsc` + `next build` OK, com os tokens
    gov.br resolvidos no CSS final.


- **`theme` — Tema gov.br (geração 1).** Item de tema gerado a partir de
  `@govbr-ds/core@3.7.0` (`dist/core-tokens.min.css`) pelo script versionado
  `scripts/generate-theme.mjs`. Entrega um CSS autossuficiente
  (`app/theme-govbr.css`) com:
  - a **camada canônica completa** de tokens do gov.br em `:root` (1253 tokens,
    copiados verbatim — nenhum valor transcrito à mão);
  - uma **ponte semântica curada** shadcn ← gov.br, usando apenas referências
    `var(--token-govbr)` (ajuste, não reinterpretação). Mapeamentos de design
    adotados nesta geração:
    - `--radius` → `--surface-rounder-sm` (4px)
    - `--foreground` → `--color` (gray-80); `--background` e `--color` do gov.br
      são reaproveitados sem redefinição
    - `--primary` → `--interactive` (blue-warm-vivid-70, #1351b4);
      `--primary-foreground` → `--background` (branco)
    - `--secondary`/`--accent` → `--gray-10`; `--muted` → `--gray-5`;
      `--muted-foreground` → `--gray-60` (neutros de apoio)
    - `--destructive` → `--danger` (red-vivid-50)
    - `--border`/`--input` → `--border-color` (gray-20)
    - `--ring` → `--focus-color` (gold-vivid-40, foco dourado do gov.br)
  - um bloco `@theme inline` expondo esses tokens como utilitários Tailwind v4
    (`bg-primary`, `text-foreground`, `rounded-*`, `font-sans`…);
  - **18 `@font-face` da fonte Rawline** (pesos 100–900, normal + itálico),
    convertida de `.ttf` para `.woff2` (`scripts/convert-fonts.py`) e hospedada
    em `public/fonts/rawline/` (self-host, permitido pelo OFL — `OFL.txt` incluído).
    As URLs apontam para o GitHub Pages do projeto e são finalizadas no deploy
    (tarefa 4); sobrescrevíveis via `RAWLINE_BASE_URL` ao gerar.

### Observações

- A URL base das fontes (`https://juceza.github.io/shadcn-govbr/fonts/rawline`)
  aponta para o GitHub Pages do projeto (tarefa 4). Sobrescrevível via
  `RAWLINE_BASE_URL` ao gerar, caso o domínio final difira.
