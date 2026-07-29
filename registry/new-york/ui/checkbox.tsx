// Checkbox — shadcn-govbr · geração 1
// Estende o Checkbox do shadcn/ui (Radix + data-slot) com a anatomia do Design
// System gov.br (.br-checkbox). Extraído do core.css; estilo lastreado em token.
// A marca de seleção é desenhada como SVG inline (o DS a desenha via CSS, não
// com ícone) — por isso NÃO declara Font Awesome. O rótulo é composto à parte
// pelo consumidor (use o item `label`). Ver CHANGELOG.md (item "checkbox").
"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const checkboxVariants = cva(
  [
    "group peer inline-flex shrink-0 items-center justify-center",
    "rounded-[var(--surface-rounder-sm)]",
    "border [border-width:var(--surface-width-sm)] [border-color:var(--border-color)]",
    "bg-[var(--background-light)] text-[var(--background-light)] cursor-pointer",
    "transition-colors [transition-duration:var(--duration-fast)]",
    // Selecionado/indeterminado: caixa preenchida com --selected
    "data-[state=checked]:bg-[var(--selected)] data-[state=checked]:[border-color:var(--selected)]",
    "data-[state=indeterminate]:bg-[var(--selected)] data-[state=indeterminate]:[border-color:var(--selected)]",
    // Inválido (aria-invalid) → borda de perigo
    "aria-invalid:[border-color:var(--danger)]",
    // Foco visível: outline tracejado dourado
    "outline-none",
    "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
    "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
    "focus-visible:[outline-color:var(--focus-color)]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  ].join(" "),
  {
    variants: {
      size: {
        medium: "size-[var(--spacing-scale-3x)]",
        small: "size-[var(--spacing-scale-2xh)]",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  }
)

function Checkbox({
  className,
  size,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> &
  VariantProps<typeof checkboxVariants>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(checkboxVariants({ size, className }))}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current"
      >
        {/* Marca de seleção (decorativa) */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-[65%] hidden group-data-[state=checked]:block"
        >
          <path d="M5 12.5l5 5L19 7" />
        </svg>
        {/* Marca de estado indeterminado (decorativa) */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          aria-hidden="true"
          className="size-[65%] hidden group-data-[state=indeterminate]:block"
        >
          <path d="M6 12h12" />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox, checkboxVariants }
