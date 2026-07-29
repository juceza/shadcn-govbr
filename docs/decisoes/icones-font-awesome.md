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
