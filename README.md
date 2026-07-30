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

| Item     | Tipo            | Descrição                                                                 |
| -------- | --------------- | ------------------------------------------------------------------------- |
| `theme`  | `registry:theme`| Tokens do `@govbr-ds/core@3.7.0` como tema shadcn (camada canônica + ponte semântica + utilitários Tailwind v4), 18 `@font-face` da Rawline e os papéis tipográficos do gov.br (`body`, `p`, `h1`–`h6` e as classes `.h1`–`.h6`, responsivos em 576px). |
| `button` | `registry:ui`   | Botão gov.br: variantes `primary`/`secondary`/`tertiary`/`danger`/`success`/`warning`/`info`; densidades `xsmall`–`large`; formas `block`/`circle`; estados `loading`, `disabled` e foco tracejado. |
| `accordion` | `registry:ui` | Sanfona gov.br: itens expansíveis (`single`/`multiple`, `collapsible`) com seta que gira ao abrir, título semibold quando ativo e foco tracejado. Estende o Accordion do shadcn (Radix). Traz o Font Awesome (SVG) como dependência. |
| `avatar` | `registry:ui`  | Avatar gov.br: imagem, iniciais ou ícone em círculo; tamanhos `small`/`medium`/`large`; cores e tipografia via token. Estende o Avatar do shadcn (Radix). |
| `breadcrumb` | `registry:ui` | Trilha de navegação gov.br: `nav > ol` semântico, links truncados, página atual com `aria-current` e separadores em chevron (Font Awesome). Estende o Breadcrumb do shadcn. |
| `card` | `registry:ui`  | Cartão gov.br: superfície com sombra, sem borda; `Header`/`Title`/`Description`/`Action`/`Content`/`Footer`. Estende o Card do shadcn. |
| `carousel` | `registry:ui` | Carrossel gov.br: slideshow com fade, setas laterais (Font Awesome), dots de passo e navegação por teclado. Estende o Carousel do shadcn (embla). |
| `checkbox` | `registry:ui` | Caixa de seleção gov.br: tamanhos `medium`/`small`, estados marcado/indeterminado/inválido, marca em SVG, foco tracejado. Estende o Checkbox do shadcn (Radix). |
| `datetimepicker` | `registry:ui` | Seletor de data/hora gov.br: campo + calendário em popover, modos `date`/`datetime`, locale pt-BR. Fundação react-day-picker + Popover (Radix) com tokens do DS. Embute ícone (Font Awesome). |
| `divider` | `registry:ui` | Divisor gov.br: horizontal/vertical, espessuras `sm`/`md`/`lg`, sólido ou tracejado, e variante com rótulo central. Estende o Separator do shadcn (Radix). |
| `header` | `registry:ui`  | Cabeçalho de página gov.br: shell estrutural (banner) com header-top (ações), header-bottom (logo/assinatura + menu + título) e busca. Compõe `menu`/`input`/`sign-in`/`avatar`. |
| `input` | `registry:ui`  | Campo de entrada gov.br: tamanhos `small`/`medium`/`large`/`highlight`, foco com anel dourado e estado inválido via `aria-invalid`. Estende o Input do shadcn. |
| `item` | `registry:ui`  | Linha de lista gov.br: unidade base (`.br-item`) composável via `asChild` (li/a/button) e com estado interativo (hover, foco). Usada por List/Menu. |
| `list` | `registry:ui`  | Lista gov.br: container semântico (`<ul>`) com cabeçalho opcional e orientação horizontal. Compõe `item` e `divider`. |
| `loading` | `registry:ui` | Indicador de carregamento gov.br: spinner indeterminado (`sm`/`md`) e progresso circular determinado (0–100%). `role=status`/`progressbar`. |
| `magic-button` | `registry:ui` | Botão de ação flutuante (FAB) gov.br: anel de suporte + botão circular com ícone; tamanhos `small`/`medium`/`large`. |
| `menu` | `registry:ui`  | Menu de navegação gov.br: painel de tela cheia (fiel ao DS) com scrim, foco preso e Escape; itens (`asChild`) e pastas colapsáveis (`<details>`). Estende o Dialog do shadcn (Radix). Embute ícones (Font Awesome). |
| `message` | `registry:ui` | Mensagem de feedback gov.br: `role=alert` com ícone de status, título, corpo e fechar; variantes `success`/`danger`/`warning`/`info`. |
| `modal` | `registry:ui`  | Modal/diálogo gov.br: overlay (scrim), foco preso, Escape; tamanhos `xsmall`–`large`/`auto`; cabeçalho/corpo/rodapé. Estende o Dialog do shadcn (Radix). |
| `notification` | `registry:ui` | Painel de notificações gov.br: superfície (`role=region`) com cabeçalho e corpo roláveis, para ancorar a um gatilho. Compõe `tab`/`item`. |
| `pagination` | `registry:ui` | Paginação gov.br: páginas circulares, ativa com `aria-current`, prev/next em setas (Font Awesome) e ellipsis. Estende o Pagination do shadcn. |
| `radio-group` | `registry:ui` | Opções exclusivas gov.br: anel com bolinha interna, estado inválido, foco tracejado e teclado. Estende o RadioGroup do shadcn (Radix). |
| `scrim` | `registry:ui`  | Sobreposição utilitária gov.br: `foco` (backdrop), `inibicao` (esmaece área) e `legibilidade` (faixa de texto sobre imagem). |
| `select` | `registry:ui` | Seleção gov.br: gatilho tipo input + seta, painel com sombra e opção selecionada com check. Estende o Select do shadcn (Radix). |
| `sign-in` | `registry:ui` | Botão de login gov.br: botão "Entrar" (transparente, pill, semibold) com tamanhos, `block`, `asChild` e slot de ícone/marca. |
| `skip-link` | `registry:ui` | Barra de atalhos de navegação gov.br: `menubar` de links oculto até o foco, desliza do topo; tecla de acesso em etiqueta, variante `full` e empilhada (a11y de teclado). |
| `step` | `registry:ui`  | Indicador de etapas gov.br: círculos numerados (concluída/ativa/futura), linha conectora, horizontal/vertical, marcadores navegáveis. |
| `switch` | `registry:ui` | Interruptor gov.br: trilha com thumb que desliza mudando de cor (off/on); tamanhos `small`/`medium`/`large`, foco e teclado. Estende o Switch do shadcn (Radix). |
| `tabs` | `registry:ui`  | Abas gov.br: navegação com borda inferior e aba ativa em `--active` (borda 4px); tamanhos e teclado. Estende o Tabs do shadcn (Radix). |
| `table` | `registry:ui` | Tabela gov.br: cabeçalho com fundo alternativo, hover por sobreposição, linha selecionada e rolagem horizontal. Estende o Table do shadcn. |
| `tag` | `registry:ui`  | Etiqueta/chip gov.br: variantes `default`/`interactive` (removível)/`count`; tamanhos `small`/`medium`/`large`. |
| `textarea` | `registry:ui` | Área de texto gov.br: espelha o Input (foco com anel dourado, inválido), padding por tamanho. Estende o Textarea do shadcn. |
| `tooltip` | `registry:ui` | Dica gov.br: balão colorido com seta e variantes `info`/`success`/`warning`/`danger`; hover/foco/Escape. Estende o Tooltip do shadcn (Radix). |
| `upload` | `registry:ui` | Envio de arquivos gov.br: área tracejada com clique e arrastar-e-soltar + lista com remover; `multiple`/`disabled`. Embute ícones (Font Awesome). |
| `wizard` | `registry:ui` | Fluxo multi-etapas gov.br: progresso navegável, painéis (só o ativo visível) e navegação Voltar/Avançar/Concluir. |
| `cookiebar` | `registry:ui` | Aviso de cookies gov.br: barra fixa no rodapé com título, corpo e ações. Gerenciador de grupos composto com `modal`/`switch`/`list`. |
| `footer` | `registry:ui` | Rodapé de página gov.br: logo, colunas de links colapsáveis no mobile (`<details>`), redes sociais (icon-agnóstico), assinaturas e info central; paleta invertida opcional. |

Cada item carrega um marcador de **geração** no cabeçalho do arquivo e uma entrada
no [CHANGELOG.md](./CHANGELOG.md) — assim dá para saber qual versão de um item um
projeto consumidor possui.

Roadmap da 1ª leva: **Input** e **Checkbox** (ver [TASKS.md](./TASKS.md)).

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
