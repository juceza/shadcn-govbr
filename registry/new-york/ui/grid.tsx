// Grid — shadcn-govbr · geração 1
// Fundação de layout do Design System gov.br. O shadcn/ui não tem componente
// equivalente (não há o que estender): o grid do gov.br é um sistema de layout
// à la Bootstrap (.container/.row/.col-*) e no Tailwind v4 quase tudo disso já
// existe como utilitário. Por isso publicamos só as duas peças que o consumidor
// NÃO consegue escrever com utilitário — as que dependem de trocar valor por
// faixa de viewport:
//   - `Container`: margem lateral e largura máxima por faixa;
//   - `Row`: número de colunas e calha (gutter) por faixa.
// O vão de coluna continua sendo o utilitário nativo (`col-span-*`), então não
// reimplementamos `.col-1..12`.
//
// Faixas do UIKIT (nó 542:2594, variantes 4col/8col/12col/tv12col) — conferidas
// uma a uma contra os tokens `--grid-*` do tema:
//   | faixa    | viewport     | margem | calha | colunas |
//   | portrait | < 576px      |   8px  |  16px |    4    |
//   | tablet   | 576–1279px   |  40px  |  24px |    8    |
//   | desktop  | 1280–1599px  |  40px  |  24px |   12    |
//   | tv       | >= 1600px    |  40px  |  40px |   12    |
// Ou seja: a densidade do grid muda em 576px e em 1280px. O breakpoint de
// 992px (`--grid-breakpoint-md`) não muda densidade nenhuma — no core.css ele
// só mexe no degrau de largura máxima do `.container`.
//
// Divergência conhecida e deliberada: o `.container` do core.css trava a
// largura em degraus (536/952/1240/1560px), o que faria o conteúdo ocupar
// 536px numa viewport de 768px. O UIKIT não desenha isso — desenha sempre
// "viewport menos as margens", com o conteúdo limitado a
// --grid-desktop-maxwidth (1200px) e --grid-tv-maxwidth (1520px). Seguimos o
// UIKIT. Ver CHANGELOG.md (item "grid").
//
// Estilo lastreado em token: nenhuma medida literal. Sem ícone → sem Font
// Awesome.
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"

/**
 * Calha e número de colunas por faixa. Servidos como custom properties para que
 * o consumidor possa consumi-los em qualquer utilitário
 * (ex.: `gap-y-[var(--grid-gutter)]`).
 */
const densityVars = [
  "[--grid-gutter:var(--grid-portrait-gutter)]",
  "min-[576px]:[--grid-gutter:var(--grid-tablet-gutter)]",
  "min-[1280px]:[--grid-gutter:var(--grid-desktop-gutter)]",
  "min-[1600px]:[--grid-gutter:var(--grid-tv-gutter)]",
  "[--grid-columns:var(--grid-portrait-columns)]",
  "min-[576px]:[--grid-columns:var(--grid-tablet-columns)]",
  "min-[1280px]:[--grid-columns:var(--grid-desktop-columns)]",
  "min-[1600px]:[--grid-columns:var(--grid-tv-columns)]",
]

type ContainerProps = React.ComponentProps<"div"> & {
  /**
   * `.container-fluid` do DS: mantém as margens laterais da faixa, mas não
   * limita a largura — o conteúdo acompanha a viewport.
   */
  fluid?: boolean
  /** Renderiza no elemento filho (`<main>`, `<section>`…) em vez de `<div>`. */
  asChild?: boolean
}

function Container({
  className,
  fluid = false,
  asChild = false,
  ...props
}: ContainerProps) {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      data-slot="container"
      data-fluid={fluid ? "" : undefined}
      className={cn(
        "mx-auto w-full",
        // Margem lateral por faixa (`--grid-margin` é o nome que o próprio
        // core.css usa).
        "[--grid-margin:var(--grid-portrait-margin)]",
        "min-[576px]:[--grid-margin:var(--grid-tablet-margin)]",
        "min-[1280px]:[--grid-margin:var(--grid-desktop-margin)]",
        "min-[1600px]:[--grid-margin:var(--grid-tv-margin)]",
        "[padding-left:var(--grid-margin)] [padding-right:var(--grid-margin)]",
        densityVars,
        // Largura máxima do CONTEÚDO por faixa. Como a caixa é border-box, a
        // trava soma as duas margens — assim o conteúdo fica exatamente com
        // --grid-*-maxwidth, como o UIKIT desenha.
        !fluid && [
          "[--grid-maxwidth:var(--grid-portrait-maxwidth)]",
          "min-[576px]:[--grid-maxwidth:var(--grid-tablet-maxwidth)]",
          "min-[1280px]:[--grid-maxwidth:var(--grid-desktop-maxwidth)]",
          "min-[1600px]:[--grid-maxwidth:var(--grid-tv-maxwidth)]",
          "[max-width:calc(var(--grid-maxwidth)_+_2_*_var(--grid-margin))]",
        ],
        className
      )}
      {...props}
    />
  )
}

type RowProps = React.ComponentProps<"div"> & {
  /** Renderiza no elemento filho em vez de `<div>`. */
  asChild?: boolean
}

/**
 * Linha do grid: `display: grid` com o número de colunas e a calha da faixa
 * atual. Os filhos usam o utilitário nativo do Tailwind para o vão
 * (`col-span-*`) — lembrando que abaixo de 576px só existem 4 colunas e entre
 * 576px e 1279px só existem 8, então vãos maiores precisam ser responsivos
 * (ex.: `col-span-4 min-[1280px]:col-span-6`).
 *
 * Ao contrário do `.row` do core.css não usamos margem negativa + padding nas
 * colunas: `gap` faz o mesmo sem vazar para fora da linha. A ordem do DOM é a
 * ordem de leitura — nada de `order-*` aqui.
 */
function Row({ className, asChild = false, ...props }: RowProps) {
  const Comp = asChild ? Slot : "div"

  return (
    <Comp
      data-slot="row"
      className={cn(
        "grid",
        densityVars,
        "[grid-template-columns:repeat(var(--grid-columns),minmax(0,1fr))]",
        "[column-gap:var(--grid-gutter)]",
        className
      )}
      {...props}
    />
  )
}

export { Container, Row }
export type { ContainerProps, RowProps }
