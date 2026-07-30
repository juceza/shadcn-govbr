# Decisão: entrega do Font Awesome (ícones)

> Registro de decisão. Contexto travado na `CLAUDE.md`/`TASKS.md`:
> **Font Awesome 5 Free Solid**, ativado só quando surgir o 1º componente que
> **embute** ícone. Este documento fecha o *como* entregar.

## Status

**Decidido e implementado.** O 1º componente a embutir ícone foi o **Accordion**
(geração 1) — a seta de expandir/recolher. Ele traz o Font Awesome como
`dependencies` do item no `registry.json`.

> **Revisão (2026-07-29): família passou de FA5 → FA7 (latest).**
> A decisão original fixava **FA5** por causa das classes `.fa-w-*` que o
> `@govbr-ds/core@3.7` referencia (v5-only). Ao implementar, surgiu evidência
> nova: **a linha FA5 no npm está deprecada/EOL** (`@fortawesome/react-fontawesome@0.2.x`
> emite "v0.2.x is no longer supported"; `fontawesome-svg-core@1.x` pede upgrade).
> No **modo SVG do React** as `.fa-w-*` **não são necessárias** para a renderização
> correta — o que importa é a regra base `.svg-inline--fa { height: 1em }`, presente
> em qualquer versão; as `.fa-w-*` são helpers de largura opcionais que **não usamos**.
> Logo, o motivo do pin em v5 não se sustenta, e o v7 dá manutenção/segurança aos
> projetos consumidores. **Decisão atualizada: usar o Font Awesome mais recente
> (v7).** Os glifos usados (ex.: `faAngleDown`) existem em todas as versões.

## Contexto

O `@govbr-ds/core@3.7.0`:

- **não empacota** o Font Awesome (não é dependência dele; não há fontes/CSS de FA
  no `dist/`);
- o `core.min.css` apenas **referencia classes que o FA em modo SVG emite**:
  `.svg-inline--fa`, `.fa-w-1`…`.fa-w-20`, `.fa-lg`, `.fa-sm`, `.fa-xs`.

Ou seja, o DS gov.br assume que o **consumidor** injeta o ícone como **SVG inline**
(o componente `<FontAwesomeIcon>`), e não via webfont/CDN com glifos `.fa-solid`.

As classes de largura `.fa-w-*` **só existem no Font Awesome 5** (o v6 as removeu) —
o que confirma que a família correta é a **v5**, não a v6.

## Decisão

1. **Modo SVG via npm, não CDN/webfont.**
   Entregar ícones com `@fortawesome/react-fontawesome` (SVG inline). Isso:
   - casa com o markup `.svg-inline--fa` que o `core` e o nosso `Button` já
     estilizam (ver `registry/new-york/ui/button.tsx`);
   - é *tree-shakeable* (só entra no bundle o ícone importado);
   - não exige `<link>`/CSS global no projeto consumidor.

2. **Font Awesome Free Solid, versão mais recente (v7).** (Ver a revisão no topo:
   o pin original em v5 foi abandonado porque a linha v5 está deprecada e as
   `.fa-w-*` não são necessárias no modo SVG do React.)

3. **Distribuição pelo registry = `dependencies` do item.**
   O item que embutir ícone declara os pacotes FA em `dependencies` no
   `registry.json`. O `shadcn add` instala essas deps no projeto do consumidor
   junto com o componente. **Nenhum item que não usa ícone carrega FA.**

4. **`components.json` `iconLibrary` fica `lucide`.**
   Esse campo controla apenas a troca de ícones dos componentes **first-party do
   shadcn** (que este registry não consome) e nem aceita `"font-awesome"` como
   valor. Trocá-lo seria um *no-op* inválido. Nossos ícones vêm por import
   explícito de `@fortawesome/*`, não por esse resolver.

## Receita (aplicar no 1º componente com ícone)

Pacotes (confirmar versões no momento da implementação; alvo é a linha v5):

```jsonc
// dependencies do item no registry.json (versões instaladas na geração 1)
"dependencies": [
  "@fortawesome/fontawesome-svg-core",   // 7.x
  "@fortawesome/free-solid-svg-icons",   // 7.x (Free Solid)
  "@fortawesome/react-fontawesome"       // 3.x (compatível com React 19)
]
```

Uso no componente (ícone **decorativo** → `aria-hidden` implícito pelo SVG; ícone
**semântico** → dar nome acessível no controle, não no ícone):

```tsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheck } from "@fortawesome/free-solid-svg-icons"

// dentro do componente (ícone decorativo → aria-hidden; tamanho via 1em/CSS,
// sem depender de .fa-w-*):
<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
```

O `Button` já cobre o layout: `[&_.svg-inline--fa]:pointer-events-none` e o
`gap`/`items-center` do slot de conteúdo.

## Créditos/licença a acrescentar quando FA for realmente distribuído

Font Awesome **Free**: ícones sob **CC BY 4.0**, código sob **MIT** (fontes sob
OFL, não usadas no modo SVG). Adicionar ao bloco "Créditos e licenças" do
`README.md` **no commit que introduzir o 1º componente com ícone** — não antes.

## Consequência para o roadmap

- **Input** e **Checkbox** só puxam FA se o design gov.br embutir ícone neles
  (ex.: toggle de senha, check do checkbox costuma ser CSS/`::before`, não FA).
  Reavaliar por componente — o default é **não** trazer FA.

---

## Revisão contra o UIKIT: a fundação **Icon** (2026-07-30)

Conferência do item **Icon** do checklist do `TASKS.md`, contra o nó
[`24:473`](https://www.figma.com/design/MJvR0VglcBeuENGDMkvmTj/UIKIT-GOVBR-V3---WEB--Community-?node-id=24-473)
do UIKIT (descrição do componente no Figma: "6.2.0").

### O que o nó mostrou (conclusivo)

O nó **não é um componente**: é um *component set* chamado `icon` cuja única
propriedade é `size`, e cada variante é **o mesmo glifo** (`fa-city`, família
`Font Awesome 5 Free: Solid`) desenhado como **texto**, em `font-size` diferente
e na cor `Pure/pure-100` (`#000000`). Não há moldura, fundo, `padding`, alvo de
toque, estado nem variante de cor. As nove variantes e a caixa medida:

| variante | `font-size` no Figma | caixa medida (l × a) | token |
| --- | --- | --- | --- |
| `padrão` | 16px | 20 × 16 | `--icon-size-base` |
| `xs` | 8px | 10 × 8 | `--icon-size-xs` |
| `sm` | 12px | 15 × 12 | `--icon-size-sm` |
| `base` | 16px | 20 × 16 | `--icon-size-base` |
| `lg` | 20px | 25 × 21 | `--icon-size-lg` |
| `2x` | 32px | 40 × 32 | `--icon-size-2x` |
| `3x` | 48px | 60 × 49 | `--icon-size-3x` |
| `4x` | 64px | 80 × 65 | `--icon-size-4x` |
| `5x` | 80px | 100 × 81 | `--icon-size-5x` |

A largura é sempre **1,25 × o `font-size`** porque `fa-city` é um glifo de 20/16
de largura (`fa-w-20`) — é a proporção do desenho, não respiro. A altura é o
próprio `font-size` (os +1px de `3x`/`4x`/`5x` são arredondamento da caixa do
glifo). Ou seja: **o UIKIT desenha exatamente a escala `--icon-size-*`, e o
"tamanho do ícone" é `font-size`, não `width`/`height`**.

Três coisas que o nó **não** define, e sobre as quais não se pode inventar
regra a partir dele: alvo de toque mínimo, distinção ícone decorativo × ícone
informativo, e regra de cor além do preto de amostra (o glifo é texto, então a
cor vem do contexto — `currentColor`).

O UIKIT para em `5x`; o `@govbr-ds/core` vai até `10x`. Não é divergência: o
Figma só desenhou a faixa usada nos componentes.

### Auditoria de token: o tema está correto

Os treze `--icon-size-*` de `registry/new-york/theme/theme.css` (linhas
1191–1203) reproduzem **literalmente** `@govbr-ds/core/dist/core-tokens.css`
(linhas 1057–1069): `base` 16, `xs` 8, `sm` 12, `lg` 20, `2x` 32, `3x` 48,
`4x` 64, `5x` 80, `6x` 96, `7x` 112, `8x` 128, `9x` 144, `10x` 160. Todos os
valores que o Figma desenha batem. **Nada a corrigir** em
`scripts/generate-theme.mjs`.

### O que o `core.css` faz com esses tokens

O DS não tem componente de ícone: tem uma **camada de CSS** sobre a marcação que
o Font Awesome em modo SVG emite (`core.css`, linhas 24333–24412):

```css
.svg-inline--fa, .fa, .fas /* … */ {
  --icon-size: var(--icon-size-base);
  display: inline-block;
  font-size: var(--icon-size);
  text-align: center;
  width: calc(var(--icon-size) + 8px);
}
.fa-lg, .svg-inline--fa.fa-lg { --icon-size: var(--icon-size-lg); vertical-align: -0.125em; }
/* … idem para xs, sm, 2x … 10x */
```

Duas leituras importantes:

1. **`--icon-size` é um gancho.** O ícone lê `--icon-size`; quem escolhe o
   tamanho é o componente ao redor (é assim que o `core.css` faz em `avatar`,
   `switch` e `message`). Escrever `[font-size:var(--icon-size-lg)]` no
   contêiner do ícone tem exatamente o mesmo efeito e é o que este registry usa.
2. **`width: calc(var(--icon-size) + 8px)`** dá ao ícone uma caixa 8px mais
   larga que o glifo — 4px de respiro de cada lado. Este registry **não**
   reproduz essa regra, de propósito: cada componente já teve o afastamento do
   ícone medido no UIKIT e resolvido com `gap`/`margin` em `--spacing-scale-*`;
   somar os 8px por cima duplicaria o espaço. Como não servimos o `core.css`, a
   regra também não vaza para o projeto consumidor.

Corolário prático: **não usar as classes de tamanho do próprio Font Awesome**
(`fa-lg`, `fa-2x`, a prop `size` do `<FontAwesomeIcon>`). Elas só caem na escala
do gov.br porque o `core.css` as reescreve — e o `core.css` não é distribuído
aqui; sozinhas, valem a escala do FA (`fa-lg` = `1.25em`), não a do DS.
Auditado: nenhum arquivo do registry ou da vitrine as usa.

### Auditoria dos componentes: como o ícone é tratado hoje

Levantamento em todos os `registry/new-york/ui/*.tsx`:

- **Tamanho sempre por token, nunca literal.** Onde o componente fixa o tamanho
  do ícone, ele vem de `--icon-size-*`: `breadcrumb` (`sm`), `message` (`lg`),
  `magic-button` (`lg`), `avatar` (`2x`/`5x`/`8x` via `--avatar-icon-size`),
  `switch` (`xs`/`sm`/`base` via `--switch-icon-size`), `tag` (`sm`), `empty`
  (`base`/`2x`). Não há nenhuma medida de ícone em pixel literal no registry.
- **Duas formas de aplicar, ambas corretas e não intercambiáveis.** SVG do Font
  Awesome (`.svg-inline--fa`) tem `height: 1em` e escala por **`font-size`** —
  daí `[font-size:var(--icon-size-lg)]`. SVG desenhado à mão (`checkbox`,
  `switch`, `tag`, `loading`) não tem `1em` e escala por **`size-[…]`**. A
  escolha acompanha a natureza do SVG, não é inconsistência.
- **Acessibilidade consistente.** Todo ícone do registry é decorativo e está
  coberto: ou tem `aria-hidden="true"` no próprio `<FontAwesomeIcon>`
  (accordion, carousel, datetimepicker, menu, modal, pagination, select, step,
  upload…), ou está dentro de um contêiner que já carrega `aria-hidden="true"`
  e/ou `role="presentation"` (breadcrumb, footer, message, wizard, o ellipsis
  do pagination, a seta do select). Nenhum ícone é a única indicação de estado:
  os que carregam informação vêm acompanhados de texto — `sr-only` no ellipsis
  do `breadcrumb`/`pagination`, `aria-label` no controle em `message`, `modal`,
  `wizard` e `pagination`, `srLabel` no `tag`, `SwitchStatus` no `switch`.
- **Ícone-agnóstico onde dá.** Componentes que não precisam de um glifo próprio
  recebem o ícone como **nó React** por prop/`children` e **não** declaram Font
  Awesome (`avatar`, `tabs`, `magic-button`, `sign-in`, as redes sociais do
  `footer`); os que desenham a marca do próprio controle usam SVG inline para
  não obrigar o consumidor a instalar FA (`checkbox`, `switch`, `tag`,
  `loading`). Só os itens que realmente embutem um glifo do catálogo declaram
  os três pacotes `@fortawesome/*` em `dependencies` no `registry.json`.

**Resultado: nenhuma divergência encontrada.** Nada a corrigir nos componentes.

### Decisão de escopo: **não** publicar um item `icon`

Escolhida a opção "auditar e documentar", sem novo item no registry:

- **Não há o que envolver.** O ícone do DS é um glifo de terceiro (Font
  Awesome) mais duas declarações CSS. Um `<Icon>` nosso seria um `<span>` que
  troca `size="lg"` por `font-size: var(--icon-size-lg)` — o consumidor já
  escreve isso direto, e é o que os próprios componentes do registry fazem.
- **Custaria a agnosticidade.** Um item `icon` na fundação empurraria os três
  pacotes `@fortawesome/*` para quem hoje passa o ícone por prop e não precisa
  deles — contrariando a decisão registrada acima e o desenho de `avatar`,
  `tabs`, `switch` e `tag`.
- **A regra de a11y é de contexto, não do ícone.** "Decorativo → `aria-hidden`;
  informativo → nome acessível **no controle**" não é uma decisão que um wrapper
  possa tomar: quem sabe se o ícone carrega informação é o componente ao redor.
  Um `<Icon aria-hidden>` por padrão só daria a impressão de resolver.

O que a fundação **Icon** entrega, então, é o que já estava entregue e agora
está conferido e documentado: os treze tokens `--icon-size-*` no tema, mais as
convenções desta seção.

### Receita para o consumidor

```tsx
// decorativo (o caso comum): o contexto dá o tamanho e a cor
<span className="[font-size:var(--icon-size-lg)] text-[var(--interactive)]">
  <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
</span>

// informativo: o nome acessível vai no controle, e o ícone segue decorativo
<button aria-label="Fechar" className="[font-size:var(--icon-size-base)]">
  <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
</button>

// SVG próprio (sem Font Awesome): escala por size-, não por font-size
<svg viewBox="0 0 16 16" aria-hidden="true" className="size-[var(--icon-size-sm)]" />
```
