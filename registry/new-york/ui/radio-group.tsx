// Radio Group — shadcn-govbr · geração 1
// Estende o RadioGroup do shadcn/ui (Radix) com a anatomia do Design System
// gov.br (.br-radio). Extraído do core.css e conferido contra o UIKIT no Figma
// (nós 78:1239, 78:1210 e 78:1174, este com os sete estados do control-radio);
// estilo lastreado em token. A bolinha interna (bullet) é desenhada em CSS (o DS
// a desenha com ::after, não com ícone) → NÃO declara Font Awesome. O rótulo é
// composto à parte pelo consumidor (item `label`).
// Ver CHANGELOG.md (item "radio-group").
"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const radioGroupItemVariants = cva(
  [
    // A raiz do item serve --radio-size/--radio-bullet-size (como o .br-radio
    // faz) e a bolinha apenas consome.
    "peer inline-flex shrink-0 items-center justify-center rounded-full",
    "size-[var(--radio-size)]",
    "border [border-width:var(--surface-width-sm)] [border-color:var(--border-color)]",
    "bg-[var(--background)] cursor-pointer",
    "transition-colors [transition-duration:var(--duration-fast)]",
    // Hover: sobreposição sutil sobre o anel, como no DS (--hover-effect é o
    // gradiente que o core aplica no ::before).
    "[&:not(:disabled):hover]:[background-image:var(--hover-effect)]",
    // Inválido (aria-invalid) e válido (`valid`): o DS troca o token
    // --border-color, então a cor do estado sobrevive ao estado marcado — é o
    // que o UIKIT desenha (anel vermelho/verde com a bolinha azul dentro).
    "aria-invalid:[--border-color:var(--danger)]",
    "data-[valid]:[--border-color:var(--success)]",
    // Foco: borda --focus e anel por box-shadow (padrão do DS para o radio, não
    // tracejado) — é o que o core.css e o UIKIT mostram.
    "outline-none",
    "focus-visible:[border-color:var(--focus)]",
    "focus-visible:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus)]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  ].join(" "),
  {
    variants: {
      size: {
        // Anel 24px com bolinha 16px (.br-radio)
        medium: [
          "[--radio-size:var(--spacing-scale-3x)]",
          "[--radio-bullet-size:var(--spacing-scale-2x)]",
        ].join(" "),
        // Anel 20px com bolinha 10px (.br-radio.is-small) — a bolinha é metade
        // do anel, derivada do mesmo token em vez de um valor literal.
        small: [
          "[--radio-size:var(--spacing-scale-2xh)]",
          "[--radio-bullet-size:calc(var(--spacing-scale-2xh)/2)]",
        ].join(" "),
      },
    },
    defaultVariants: {
      size: "medium",
    },
  }
)

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn(
        // Empilhamento vertical com o afastamento do `.br-radio + .br-radio`.
        "flex flex-col gap-[var(--spacing-scale-base)]",
        // `orientation="horizontal"` (o Radix já muda a navegação por teclado e
        // marca o aria-orientation): as opções passam a ficar em linha, com o
        // afastamento horizontal que o UIKIT desenha entre elas.
        "[&[aria-orientation=horizontal]]:flex-row",
        "[&[aria-orientation=horizontal]]:flex-wrap",
        "[&[aria-orientation=horizontal]]:gap-x-[var(--spacing-scale-4x)]",
        className
      )}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  size,
  valid,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> &
  VariantProps<typeof radioGroupItemVariants> & {
    /** `.br-radio.is-valid` do DS: borda em --success. */
    valid?: boolean
  }) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      data-valid={valid ? "" : undefined}
      className={cn(radioGroupItemVariants({ size, className }))}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center"
      >
        {/* Bolinha interna preenchida (--selected), decorativa */}
        <span
          aria-hidden="true"
          className="block size-[var(--radio-bullet-size)] rounded-full bg-[var(--selected)]"
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem, radioGroupItemVariants }
