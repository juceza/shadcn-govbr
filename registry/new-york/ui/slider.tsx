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
// Radix — nada disso é reimplementado aqui. `SliderInput` cobre a variante
// `type=composto` do UIKIT (o campo numérico editável ao lado da trilha) e
// reaproveita o `Input` do DS.
// Ver CHANGELOG.md (item "slider").
"use client"

import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Input } from "@/registry/new-york/ui/input"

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

/**
 * O contrato entre o `Slider` e o `SliderInput` quando os dois estão dentro de
 * um `SliderField`: o campo é o dono do valor e da faixa, as duas partes apenas
 * leem e escrevem. Sempre **opcional** para o `Slider` (ele funciona sozinho) e
 * sempre **obrigatório** para o `SliderInput` (que não existe sem um slider).
 */
type SliderFieldContextValue = {
  values: number[]
  setValues: (values: number[]) => void
  min: number
  max: number
  step: number
  /** Só para o aviso de uso: conta os sliders montados dentro do campo. */
  registerSlider: () => () => void
  registerInput: () => () => void
}

const SliderFieldContext = React.createContext<SliderFieldContextValue | null>(
  null
)

/**
 * Agrupa um `Slider` e um ou mais `SliderInput` em torno de um valor só. É
 * quem guarda `value`/`min`/`max`/`step`, para que a faixa não precise ser
 * repetida em cada parte — repetir é o caminho curto para o campo aceitar um
 * número que o slider recusa.
 *
 * Não impõe layout: renderiza uma `div` sem estilo próprio, e o `className`
 * decide se o campo fica ao lado, antes ou embaixo da trilha (o UIKIT desenha
 * as três composições).
 *
 * O `Slider` **não** depende deste wrapper — sozinho ele continua controlado
 * por `value`/`defaultValue` como qualquer componente do Radix. O
 * `SliderInput`, sim: ele só existe acompanhando um slider.
 *
 * ```tsx
 * <SliderField defaultValue={[40]} step={20} className="flex items-center gap-4">
 *   <Slider aria-label="Percentual" steps />
 *   <SliderInput aria-label="Percentual" />
 * </SliderField>
 * ```
 */
function SliderField({
  value,
  defaultValue = [0],
  min = 0,
  max = 100,
  step = 1,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** Valor controlado. Omita para o campo cuidar do estado. */
  value?: number[]
  defaultValue?: number[]
  min?: number
  max?: number
  step?: number
  onValueChange?: (values: number[]) => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const values = value ?? uncontrolled

  const sliders = React.useRef(0)
  const inputs = React.useRef(0)

  const setValues = React.useCallback(
    (next: number[]) => {
      if (value === undefined) setUncontrolled(next)
      onValueChange?.(next)
    },
    [value, onValueChange]
  )

  const registerSlider = React.useCallback(() => {
    sliders.current += 1
    return () => {
      sliders.current -= 1
    }
  }, [])
  const registerInput = React.useCallback(() => {
    inputs.current += 1
    return () => {
      inputs.current -= 1
    }
  }, [])

  // O efeito do pai roda depois do de todos os filhos, então aqui a contagem
  // já é final — é o único ponto da árvore onde dá para afirmar que há um
  // campo de valor sem trilha nenhuma para operar.
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "production" && inputs.current > 0 && sliders.current === 0) {
      console.error(
        "SliderField: há um SliderInput sem nenhum Slider no mesmo campo. O campo numérico é a alternativa por teclado ao arraste, não um substituto do controle."
      )
    }
  })

  const contexto = React.useMemo(
    () => ({ values, setValues, min, max, step, registerSlider, registerInput }),
    [values, setValues, min, max, step, registerSlider, registerInput]
  )

  return (
    <SliderFieldContext.Provider value={contexto}>
      <div data-slot="slider-field" className={className} {...props} />
    </SliderFieldContext.Provider>
  )
}

function Slider({
  className,
  defaultValue,
  value,
  min,
  max,
  step,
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
  // Dentro de um `SliderField`, o campo é a fonte do valor e da faixa; fora
  // dele o componente se vira sozinho, como antes. Props explícitas sempre
  // vencem o contexto — quem escreve `min={10}` na tag quis aquilo ali.
  const field = React.useContext(SliderFieldContext)
  const resolvedMin = min ?? field?.min ?? 0
  const resolvedMax = max ?? field?.max ?? 100
  const resolvedStep = step ?? field?.step ?? 1

  React.useEffect(() => field?.registerSlider(), [field])

  const [uncontrolledValues, setUncontrolledValues] = React.useState<number[]>(
    () =>
      Array.isArray(defaultValue)
        ? defaultValue
        : [resolvedMin, resolvedMax]
  )
  const controlledValues = value ?? field?.values
  const currentValues = Array.isArray(controlledValues)
    ? controlledValues
    : uncontrolledValues

  function handleValueChange(next: number[]) {
    if (!Array.isArray(controlledValues)) setUncontrolledValues(next)
    field?.setValues(next)
    onValueChange?.(next)
  }

  // Quantidade de passos desenhados na trilha. Só conta quando `steps` está
  // ligado; é um número puro (não é medida) e por isso viaja como custom
  // property, único jeito de a máscara saber em quantos pedaços cortar.
  const stepCount = Math.max(
    1,
    Math.round((resolvedMax - resolvedMin) / (resolvedStep || 1))
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={controlledValues}
      min={resolvedMin}
      max={resolvedMax}
      step={resolvedStep}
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

/**
 * O campo numérico da variante `type=composto` do UIKIT (nó `348:2333`): fica ao
 * lado da trilha, mostra o valor do manípulo e **também aceita digitação** — é
 * a alternativa por teclado ao arraste, e o único jeito de chegar a um valor
 * exato numa faixa longa. Reaproveita o `Input` do DS (item `input`), então
 * herda borda, foco e tamanhos do campo padrão.
 *
 * **Exige um `SliderField` em volta** (e um `Slider` dentro dele): sozinho, um
 * campo numérico não é um controle deslizante — é só um input, e o `role` que
 * anuncia mínimo, máximo e valor mora no manípulo. Fora do `SliderField` o
 * componente lança, em vez de renderizar um campo mudo.
 *
 * `index` diz qual manípulo este campo edita — `0` na faixa única, `0` e `1`
 * nos dois extremos da faixa dupla. Na faixa dupla o valor digitado também é
 * limitado pelo manípulo vizinho, para que os dois não se cruzem.
 *
 * Enquanto o campo está sendo editado o texto vive num rascunho local, senão os
 * estados intermediários da digitação ("", "1" a caminho de "12") virariam
 * valor do slider a cada tecla. O rascunho é confirmado no `blur` e no Enter —
 * aí o número é encaixado na faixa e arredondado para o `step` do campo — e
 * descartado no Escape.
 *
 * ```tsx
 * <SliderField defaultValue={[40, 80]} step={20} className="flex gap-4">
 *   <SliderInput aria-label="Início da faixa" />
 *   <Slider thumbLabels={["Valor mínimo", "Valor máximo"]} steps />
 *   <SliderInput aria-label="Fim da faixa" index={1} />
 * </SliderField>
 * ```
 */
function SliderInput({
  index = 0,
  inputSize = "small",
  className,
  onBlur,
  onKeyDown,
  ...props
}: Omit<
  React.ComponentProps<typeof Input>,
  "value" | "defaultValue" | "onChange" | "min" | "max" | "step"
> & {
  /** Qual manípulo este campo edita (`0` na faixa única). */
  index?: number
}) {
  const field = React.useContext(SliderFieldContext)
  if (!field) {
    throw new Error(
      "SliderInput precisa estar dentro de um SliderField, junto de um Slider — o campo numérico acompanha o controle deslizante, não o substitui."
    )
  }

  const { values, setValues, min, max, step } = field
  const value = values[index] ?? min
  // Na faixa dupla um extremo é o limite do outro: sem isso, digitar 90 no
  // início da faixa cruzaria os manípulos.
  const lowerBound = index > 0 ? (values[index - 1] ?? min) : min
  const upperBound = index < values.length - 1 ? (values[index + 1] ?? max) : max

  React.useEffect(() => field.registerInput(), [field])

  // `null` = não está sendo editado, o campo segue o slider.
  const [draft, setDraft] = React.useState<string | null>(null)

  function commit() {
    const parsed = Number(draft)
    if (draft !== null && draft.trim() !== "" && !Number.isNaN(parsed)) {
      const clamped = Math.min(upperBound, Math.max(lowerBound, parsed))
      const snapped = min + Math.round((clamped - min) / (step || 1)) * (step || 1)
      const next = [...values]
      next[index] = snapped
      setValues(next)
    }
    setDraft(null)
  }

  return (
    <Input
      data-slot="slider-input"
      inputSize={inputSize}
      inputMode="numeric"
      value={draft ?? String(value)}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={(event) => {
        commit()
        onBlur?.(event)
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault()
          commit()
        }
        if (event.key === "Escape") setDraft(null)
        onKeyDown?.(event)
      }}
      className={cn("w-[var(--spacing-scale-9x)] text-center", className)}
      {...props}
    />
  )
}

export {
  Slider,
  SliderField,
  SliderInput,
  SliderLabel,
  SliderScale,
  sliderVariants,
}
