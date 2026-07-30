// Slider — shadcn-govbr · geração 1
// Estende o Slider do shadcn/ui (Radix) com a anatomia do controle deslizante
// do UIKIT gov.br. ATENÇÃO: o `@govbr-ds/core` desta versão **não tem** o
// componente `slider` (nem em `dist/components/`, nem uma única ocorrência de
// "slider" no `core.css`), então o **Figma é a única fonte de verdade** — nós
// `348:2333` (slider: type=simples|composto × position=horizontal|vertical ×
// steps=true|false) e `355:2301` (slider-control: density=high|medium|low ×
// states=default|hover|pressed). Todos os tokens component-local foram
// cunhados aqui e estão justificados no CHANGELOG.md (item "slider").
// A raiz **serve** os tokens (--slider-thumb-size, --slider-track-size,
// --slider-step-gap, --slider-fill-opacity, --slider-steps); trilha,
// preenchimento e manípulo apenas **consomem**.
// O arrastar, o teclado (setas/Home/End/PageUp/PageDown) e a faixa dupla vêm do
// Radix — nada disso é reimplementado aqui.
// Ver CHANGELOG.md (item "slider").
"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const sliderVariants = cva(
  [
    // A raiz serve os tokens component-local do slider. O core não tem
    // `slider.css`, então os nomes foram cunhados seguindo a nomenclatura do
    // DS e os valores vieram medidos do UIKIT (ver CHANGELOG.md).
    "[--slider-thumb-high:var(--spacing-scale-2x)]",
    "[--slider-thumb-medium:var(--spacing-scale-2xh)]",
    "[--slider-thumb-low:var(--spacing-scale-3x)]",
    "[--slider-track-size:var(--spacing-scale-half)]",
    "[--slider-step-gap:var(--surface-width-sm)]",
    // O UIKIT pinta o trecho preenchido com --selected a 50%. A escala
    // --surface-opacity-* do tema não tem 0.5 (vai de 0.45 a 0.65), então o
    // valor fica declarado aqui, como token do componente.
    "[--slider-fill-opacity:0.5]",
    "relative flex touch-none select-none items-center",
    // A raiz reserva exatamente a altura (ou a largura) do manípulo: é assim
    // que o UIKIT centraliza a trilha de 4px na faixa do controle.
    "data-[orientation=horizontal]:w-full",
    "data-[orientation=horizontal]:h-[var(--slider-thumb-size)]",
    "data-[orientation=vertical]:flex-col",
    "data-[orientation=vertical]:h-full",
    "data-[orientation=vertical]:w-[var(--slider-thumb-size)]",
    "data-[disabled]:[opacity:var(--disabled)]",
  ].join(" "),
  {
    variants: {
      // `density` é o nome que o UIKIT dá à variante do `slider-control`:
      // quanto maior a densidade, menor o manípulo (16 / 20 / 24 px).
      density: {
        high: "[--slider-thumb-size:var(--slider-thumb-high)]",
        medium: "[--slider-thumb-size:var(--slider-thumb-medium)]",
        low: "[--slider-thumb-size:var(--slider-thumb-low)]",
      },
    },
    defaultVariants: { density: "medium" },
  }
)

const sliderTrackVariants = cva(
  [
    "relative grow overflow-hidden",
    "rounded-[var(--surface-rounder-pill)]",
    "bg-[var(--off)]",
    "data-[orientation=horizontal]:h-[var(--slider-track-size)]",
    "data-[orientation=horizontal]:w-full",
    "data-[orientation=vertical]:w-[var(--slider-track-size)]",
    "data-[orientation=vertical]:h-full",
  ].join(" ")
)

// Variante `steps=true` do UIKIT: a trilha é recortada por vãos de 1px em cada
// passo. É uma máscara (não um desenho por cima), então o vão deixa passar o
// fundo da página em vez de pintar uma cor — exatamente o que o Figma faz com
// o `maskImage` do grupo "steps". A máscara é 1 vão mais larga que a trilha
// (--slider-step-gap) para que o último vão caia fora da área visível e os dois
// extremos fiquem inteiros.
const sliderStepsMask = [
  "[mask-repeat:no-repeat]",
  "data-[orientation=horizontal]:[mask-size:calc(100%_+_var(--slider-step-gap))_100%]",
  "data-[orientation=horizontal]:[mask-image:repeating-linear-gradient(to_right,#000_0,#000_calc(100%/var(--slider-steps)_-_var(--slider-step-gap)),transparent_calc(100%/var(--slider-steps)_-_var(--slider-step-gap)),transparent_calc(100%/var(--slider-steps)))]",
  "data-[orientation=vertical]:[mask-size:100%_calc(100%_+_var(--slider-step-gap))]",
  "data-[orientation=vertical]:[mask-image:repeating-linear-gradient(to_bottom,#000_0,#000_calc(100%/var(--slider-steps)_-_var(--slider-step-gap)),transparent_calc(100%/var(--slider-steps)_-_var(--slider-step-gap)),transparent_calc(100%/var(--slider-steps)))]",
].join(" ")

const sliderRangeVariants = cva(
  [
    "absolute",
    "bg-[var(--selected)]",
    "[opacity:var(--slider-fill-opacity)]",
    "data-[orientation=horizontal]:h-full",
    "data-[orientation=vertical]:w-full",
  ].join(" ")
)

const sliderThumbVariants = cva(
  [
    "block shrink-0",
    "size-[var(--slider-thumb-size)]",
    "rounded-[var(--surface-rounder-pill)]",
    "bg-[var(--selected)]",
    // Cursores de arrastar do DS (tokens --draggable-cursor / --ondrag-cursor).
    "cursor-[var(--draggable-cursor)]",
    "active:cursor-[var(--ondrag-cursor)]",
    // Só o véu de hover/pressed é animado: o anel de foco tem de aparecer na
    // hora (uma transição de 0,3s no box-shadow atrasa o indicador de foco).
    "transition-[background-image] [transition-duration:var(--duration-fast)]",
    // Hover e pressionado: o UIKIT sobrepõe um véu branco ao manípulo —
    // 16% (--hover) no hover e 65% (--pressed-dark) no pressionado.
    "[&:not([data-disabled]):hover]:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--hover)),rgba(var(--color-dark-rgb),var(--hover)))]",
    "[&:not([data-disabled]):active]:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--pressed-dark)),rgba(var(--color-dark-rgb),var(--pressed-dark)))]",
    // O UIKIT não desenha o estado de foco do manípulo (só default/hover/
    // pressed). Como foco visível é requisito, usamos o padrão de foco do
    // próprio DS: anel por box-shadow na cor --focus.
    "outline-none",
    "focus-visible:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus)]",
    "data-[disabled]:cursor-not-allowed",
  ].join(" ")
)

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  step = 1,
  orientation = "horizontal",
  // O UIKIT desenha a régua vertical com o mínimo em cima e o máximo embaixo —
  // o inverso do padrão do Radix. `inverted` já resolve a geometria e o
  // teclado (a seta para cima anda para o topo, ou seja, para o mínimo).
  // Passe `inverted={false}` para voltar ao padrão do Radix.
  inverted = orientation === "vertical",
  density,
  steps = false,
  thumbLabels,
  formatValue,
  onValueChange,
  style,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> &
  VariantProps<typeof sliderVariants> & {
    /**
     * Variante `steps=true` do UIKIT: recorta a trilha em passos, um vão de
     * 1px a cada `step`. Puramente decorativo.
     */
    steps?: boolean
    /**
     * Nome acessível de cada manípulo, na ordem. Obrigatório na faixa dupla
     * (ex.: `["Valor mínimo", "Valor máximo"]`). Na faixa única, se omitido,
     * o `aria-label`/`aria-labelledby` da raiz é repassado ao manípulo — que é
     * quem carrega o `role="slider"`.
     */
    thumbLabels?: string[]
    /**
     * Traduz o valor cru para texto (`aria-valuetext`) quando o número sozinho
     * não é compreensível — "R$ 1.200", "3 de 5", "20%".
     */
    formatValue?: (value: number, index: number) => string
  }) {
  const [uncontrolledValues, setUncontrolledValues] = React.useState<number[]>(
    () => (Array.isArray(defaultValue) ? defaultValue : [min, max])
  )
  const currentValues = Array.isArray(value) ? value : uncontrolledValues

  function handleValueChange(next: number[]) {
    if (!Array.isArray(value)) setUncontrolledValues(next)
    onValueChange?.(next)
  }

  // Quantidade de passos desenhados na trilha. Só conta quando `steps` está
  // ligado; é um número puro (não é medida) e por isso viaja como custom
  // property, único jeito de a máscara saber em quantos pedaços cortar.
  const stepCount = Math.max(1, Math.round((max - min) / (step || 1)))

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      step={step}
      orientation={orientation}
      inverted={inverted}
      onValueChange={handleValueChange}
      className={cn(sliderVariants({ density, className }))}
      style={
        steps
          ? ({ ...style, "--slider-steps": stepCount } as React.CSSProperties)
          : style
      }
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(sliderTrackVariants(), steps && sliderStepsMask)}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(sliderRangeVariants())}
        />
      </SliderPrimitive.Track>
      {currentValues.map((thumbValue, index) => (
        <SliderPrimitive.Thumb
          key={index}
          data-slot="slider-thumb"
          aria-label={thumbLabels?.[index] ?? ariaLabel}
          aria-labelledby={thumbLabels?.[index] ? undefined : ariaLabelledby}
          aria-valuetext={
            formatValue ? formatValue(thumbValue, index) : undefined
          }
          className={cn(sliderThumbVariants())}
        />
      ))}
    </SliderPrimitive.Root>
  )
}

/**
 * O rótulo do bloco "font-type / Label" que o UIKIT desenha acima do controle.
 * Não é um `<label>`: o `role="slider"` mora no manípulo, então a associação é
 * feita por `aria-labelledby` apontando para o `id` deste elemento.
 */
function SliderLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="slider-label"
      className={cn(
        "block",
        "[font-size:var(--font-size-scale-base)]",
        "[font-weight:var(--font-weight-semi-bold)]",
        "text-[var(--color)]",
        "pb-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

/**
 * A régua de referência do UIKIT (0 · 20 · 40 · 60 · 80 · 100): fica embaixo da
 * trilha na horizontal e à direita dela na vertical. É decorativa — quem anuncia
 * o valor é o manípulo — e por isso sai da árvore de acessibilidade.
 */
function SliderScale({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <div
      data-slot="slider-scale"
      data-orientation={orientation}
      aria-hidden="true"
      className={cn(
        "flex",
        "[font-size:var(--font-size-scale-base)]",
        "[font-weight:var(--font-weight-regular)]",
        "text-[var(--color)]",
        "data-[orientation=horizontal]:w-full",
        "data-[orientation=horizontal]:justify-between",
        "data-[orientation=vertical]:h-full",
        "data-[orientation=vertical]:flex-col",
        "data-[orientation=vertical]:items-start",
        "data-[orientation=vertical]:justify-between",
        className
      )}
      {...props}
    />
  )
}

export { Slider, SliderLabel, SliderScale, sliderVariants }
