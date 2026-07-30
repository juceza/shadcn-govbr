# Decisão: tipografia (Rawline e os papéis do gov.br)

> Registro de decisão do item **Font Type** do checklist "Revisar e ajustar
> componentes/blocks/tokens de acordo com o figma" (`TASKS.md`).
> Conferido contra o nó
> [`20:824`](https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=20-824)
> do UIKIT (descrição do componente no Figma: "7.2.1").

## Status

**Decidido e implementado (2026-07-30).** Nenhum item novo no registry: a
tipografia passou a ser entregue pelo **item de tema** (`theme`), que agora
reproduz o `body` e os papéis `h1`–`h6`/`p` do `@govbr-ds/core`.
Geração do tema: **2**.

## O que o nó do Figma mostrou (conclusivo)

O nó `20:824` é um *component set* chamado `font-type` com **20 variantes** — os
papéis tipográficos do DS, cada um em duas colunas: a coluna larga (desktop) e
a coluna **`-4col`**, que é o retrato (a grade de 4 colunas do gov.br, isto é,
abaixo de 576px). Toda variante é Rawline, `line-height` em *auto* e cor
`Pure/pure-100` (`#000000`) — o preto é amostra, a tinta vem do contexto.

| papel | retrato (`-4col`) | ≥ 576px | token de tamanho (retrato → largo) |
| --- | --- | --- | --- |
| `h1` | Medium 29,03px | Light 41,8px | `up-04` → `up-06` |
| `h2` | SemiBold 24,19px | Regular 34,84px | `up-03` → `up-05` |
| `h3` | Bold 20,16px | Medium 29,3px¹ | `up-02` → `up-04` |
| `h4` | Bold 16,8px | SemiBold 24,19px | `up-01` → `up-03` |
| `h5` | ExtraBold 14px CAIXA ALTA | Bold 20,16px CAIXA ALTA | `base` → `up-02` |
| `h6` | ExtraBold 11,67px CAIXA ALTA | ExtraBold 16,8px CAIXA ALTA | `down-01` → `up-01` |
| `paragraph` | Regular 14px | Regular 16,8px | `base` → `up-01` (ver divergência) |
| `legend` | — | SemiBold 20,16px | `up-02` |
| `input` | — | Medium 16,8px | `up-01` |
| `label` | — | SemiBold 14px | `base` |
| `placeholder` | — | Italic (Regular) 14px | `base` |
| `mark` | — | Regular 14px, fundo `Red Vivid/red-vivid-10` | `base` |
| `code` | — | Medium 14px, fundo `Gray/gray-05`, `padding` 4px | `base` |

¹ O `29,3px` do `h3` é arredondamento do Figma sobre `--font-size-scale-up-04`
(29,036px) — 0,26px de diferença, não é divergência de token.

**Cada medida do Figma cai exatamente num `--font-size-scale-*` e cada peso num
`--font-weight-*`.** O único ponto que o nó **não** define é a **entrelinha**:
todas as variantes estão com `line-height` automático. Quem define entrelinha é
o `core.css` (`--font-line-height-low` nos cabeçalhos, `--font-line-height-medium`
no corpo), e foi de lá que a tiramos.

`get_variable_defs` no nó devolve **só as quatro cores** (`pure-100`, `gray-80`,
`red-vivid-10`, `gray-05`): no UIKIT tamanho e peso são *text styles*, não
variáveis de tipografia. Não há, portanto, nome de variável de tipografia a
espelhar — os nomes canônicos são os do `core-tokens.css`.

## Auditoria 1 — tema × `core-tokens.css` × UIKIT: **sem divergência**

`registry/new-york/theme/theme.css` (linhas 1286–1312) reproduz **literalmente**
`@govbr-ds/core/dist/core-tokens.css` (linhas 1152–1178):

- 9 `--font-weight-*` (`thin` 100 → `black` 900);
- 15 `--font-size-scale-*` (`down-03` 8,106px → `base` 14px → `up-11` 104,02px);
- 3 `--font-line-height-*` (`low` 1,15 · `medium` 1,45 · `high` 1,85);
- `--font-family-base: Rawline,Raleway,sans-serif` (linha 1110 ≡ core 970).

Todos os tamanhos e pesos desenhados no UIKIT existem nessa escala. O UIKIT usa
a faixa `down-01`…`up-06`; o tema vai até `up-11` — o Figma só desenhou a faixa
em uso, como no item **Icon**.

### Mas o tema não *aplicava* nada disso (corrigido)

O tema tinha os tokens e **não tinha as regras**. O `@layer base` só definia
`font-family`, `color` e `background-color` no `body`. Consequência real, medida
no navegador antes da correção: o corpo do texto renderizava a **16px/1.5** (o
padrão do navegador com o *preflight* do Tailwind), não os **14px/1.45** do
gov.br; e um `<h1>` do consumidor não recebia papel nenhum.

Duas correções em `scripts/generate-theme.mjs` (o `theme.css` é **gerado** —
`corepack pnpm theme:build`):

1. **`body` completo**, como o `core.css` (linhas 16333–16352): os três aliases
   contextuais `--font-size` / `--font-weight` / `--line-height` **mais** as três
   propriedades que os consomem. Os aliases não são decoração: o DS os lê nos
   componentes, e `registry/new-york/ui/pagination.tsx` (linhas 60 e 270) já
   escrevia `[font-weight:var(--font-weight)]` — que, sem o alias, era uma
   declaração inválida, silenciosamente descartada pelo navegador.
2. **Papéis `h1`–`h6` e `p`**, transcritos do `core.css` (linhas 16407–16513),
   com a media query em 576px. As classes **`.h1`–`.h6`** acompanham os
   elementos, como no DS.

Medido no navegador depois (vitrine, viewport 1280 e 400):

| | ≥ 576px | < 576px |
| --- | --- | --- |
| `h1` | 41,804px / 300 | 29,036px / 500 |
| `h2` | 34,832px / 400 | 24,192px / 600 |
| `h3` | 29,036px / 500 | 20,16px / 700 |
| `h4` | 24,192px / 600 | 16,8px / 700 |
| `h5` | 20,16px / 700 CAIXA ALTA | 14px / 800 CAIXA ALTA |
| `h6` | 16,8px / 800 CAIXA ALTA | 11,662px / 800 CAIXA ALTA |
| `body`/`p` | 14px / 400 / 1,45 | idem |

Bate casa a casa com a tabela do Figma acima.

### Divergência registrada: `paragraph` largo

O UIKIT desenha `paragraph` em **16,8px** (`up-01`) na coluna larga e 14px no
retrato. O `core.css` define `p { font-size: var(--font-size-scale-base) }`
(14px) **sem media query**. Seguimos o **`core.css`**: é a implementação oficial
que roda em produção no gov.br, é coerente com o `body` (14px) e com todos os
componentes deste registry, que já foram alinhados em `--font-size-scale-base`
nos itens anteriores do checklist. Subir o parágrafo para 16,8px em telas largas
desalinharia o corpo de texto de tudo o que já foi conferido. Fica anotado como
divergência conhecida entre UIKIT e código do DS.

## Auditoria 2 — uso nos componentes: 2 correções

Levantamento em todos os `registry/new-york/ui/*.tsx`, `components/` e `app/`,
procurando medida literal de tipografia (`text-[14px]`, `text-sm`, `font-bold`,
`leading-*`, `tracking-*`):

- **A vitrine está limpa.** Nenhum literal tipográfico em `components/` ou
  `app/`; os títulos de seção usam `[font-size:var(--font-size-scale-*)]`.
- **Hierarquia de cabeçalho correta**: `h1` → `h2` → `h3`, sem salto de nível.
- **Corrigido — `registry/new-york/ui/label.tsx`.** Era o único arquivo ainda com
  o CSS bruto do shadcn: `text-sm leading-none font-medium`. O UIKIT define
  `label` como **SemiBold (600) em 14px**; `font-medium` é 500, e `text-sm` é
  `0,875rem` — que só dá 14px por coincidência do `font-size` raiz de 16px, e
  não é o token. Passou a `[font-size:var(--font-size-scale-base)]` +
  `[font-weight:var(--font-weight-semi-bold)]`. (`leading-none` foi mantido: é o
  ajuste de alinhamento do rótulo com o controle, não uma escolha de escala.)
- **Corrigido — `registry/new-york/ui/datetimepicker.tsx`** (linha 174): o
  `weekday` trazia `font-normal` (peso 400 literal) na mesma classe que
  `[font-weight:var(--font-weight-medium)]` — duas declarações concorrentes para
  a mesma propriedade, com o resultado dependendo da ordem de emissão do
  Tailwind. O comentário logo acima diz "peso medium" e o `.flatpickr-weekday`
  do DS confirma; o literal foi removido.
- **Tudo o mais já usa token.** Os `[font-size:var(--font-size-scale-*)]` e
  `[font-weight:var(--font-weight-*)]` de `accordion`, `avatar`, `breadcrumb`,
  `button`, `card`, `cookiebar`, `empty`, `footer`, `header`, `input`,
  `magic-button`, `message`, `modal`, `pagination`, `select`, `skip-link`,
  `slider`, `step`, `switch`, `table`, `tabs`, `tag`, `textarea`, `tooltip` e
  `upload` estão todos na escala.
- **Os papéis de formulário do UIKIT já estavam certos**: `input`/`textarea` em
  `up-01` + `medium` (Figma: Medium 16,8px) e o *placeholder* em `base` +
  `regular` + itálico (Figma: Italic 14px).
- **`leading-none` em `tabs.tsx` (linha 178) é fiel ao DS**, não literal indevido:
  `.br-tab .tab-item button` traz `line-height: 1` no `core.css`.

Não há papel `legend`, `mark` ou `code` implementado — o registry ainda não tem
componente que os use. Ficam para quando surgir o consumidor.

## Auditoria 3 — Rawline: **sem divergência**

Comparando os `@font-face` do tema com `public/fonts/rawline/`:

- **18 `@font-face` declarados, 18 arquivos `.woff2` presentes, correspondência
  exata** — pesos 100 a 900, cada um em `normal` e `italic`. Nenhum peso
  declarado sem arquivo, nenhum arquivo órfão, nenhum arquivo vazio/truncado.
- Todos com `font-display: swap` e URL absoluta para
  `https://juceza.github.io/shadcn-govbr/fonts/rawline` — as fontes não passam
  pelo mecanismo `files` do registry, porque o `shadcn build` inlina conteúdo
  como UTF-8 e corromperia binário (decisão fundacional; ver `TASKS.md`).
- **Todos os pesos usados existem.** Os componentes usam `regular` (400),
  `medium` (500), `semi-bold` (600), `bold` (700) e `extra-bold` (800); os papéis
  do tema acrescentam `light` (300). `thin` (100), `extra-light` (200) e `black`
  (900) ficam declarados e disponíveis, sem uso — como manda a escala do DS.
- O itálico é usado em `input`/`textarea` (*placeholder*) e `upload`, e é
  atendido pelos arquivos `-*i.woff2`; não há síntese de itálico pelo navegador.

## Decisão de escopo: **não** publicar um item `typography`

Escolhida a opção "auditar, corrigir o tema e documentar" — sem componente novo,
como no item **Icon**, mas por um motivo diferente e mais forte:

- **O gov.br entrega tipografia como CSS de elemento, não como componente.** O
  `core.css` estiliza `h1`…`h6` e `p` diretamente. O lugar fiel para isso no
  nosso registry é o **item de tema**, que é justamente o CSS que o consumidor
  importa. Um `<Heading>`/`<Text>` seria uma tradução desnecessária de algo que
  o navegador já resolve.
- **Cabeçalho é semântica, não aparência — e um componente convida ao erro.** Um
  `<Heading level={2} size="h4">` transforma "que nível é este cabeçalho" numa
  escolha visual, que é exatamente como se cria salto de nível (um `h2` → `h4`
  desse tipo já foi corrigido na vitrine durante o item **Empty**). Com CSS de
  elemento, quem precisa de "parece `h2`, mas o nível correto é `h3`" escreve
  `<h3 className="h2">` — a classe `.h2` existe para isso e vem do próprio DS,
  sem mexer na árvore de cabeçalhos.
- **Funciona com o que o consumidor já escreve.** Markdown renderizado, conteúdo
  de CMS, `dangerouslySetInnerHTML`, HTML de terceiro — nada disso passa por um
  componente React, mas tudo recebe o papel certo por CSS de elemento.
- **`@layer base` mantém a precedência sã.** As regras ficam na camada base, então
  qualquer utilitário Tailwind do consumidor as sobrescreve sem `!important`, e
  os componentes deste registry (que já trazem `[font-size:…]` próprio) seguem
  mandando no que é deles.

## Receita para o consumidor

```tsx
// O papel vem do elemento: nada de classe.
<h1>Título da página</h1>
<p>Corpo do texto em 14px/1,45, Rawline Regular.</p>

// Nível correto, aparência de outro nível (NÃO troque a tag por causa do tamanho):
<h3 className="h2">Subtítulo que precisa pesar como um h2</h3>

// Fora dos papéis, use os tokens — nunca um literal:
<span className="[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-semi-bold)]">
  Destaque
</span>
```

Regras que se aplicam aqui e valem repetir: o corpo do texto **nunca** desce
abaixo de `--font-size-scale-base` (14px), e **peso ou cor sozinhos nunca
comunicam significado** — o que a tipografia distingue visualmente precisa estar
também na estrutura (nível de cabeçalho, `<strong>`, texto acessível).
