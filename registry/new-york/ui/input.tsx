// Input — shadcn-govbr · geração 1
// Estende o Input do shadcn/ui (input estilizado; mesma API) com a anatomia do
// Design System gov.br (.br-input). Extraído do core.css; estilo lastreado em
// token. Campo "bare" (o rótulo é composto com o item `label` e ícones/botões
// são compostos à parte, como no shadcn). Sem ícone embutido → sem Font Awesome.
// Ver CHANGELOG.md (item "input").
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  [
    "block w-full min-w-0",
    "bg-[var(--background-light)] text-[var(--color-light)]",
    "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-medium)]",
    "rounded-[var(--surface-rounder-sm)]",
    "[border-style:var(--border-style)] [border-width:var(--border-width)] [border-color:var(--border-color-alternative)]",
    "px-[var(--spacing-scale-2x)]",
    "placeholder:text-[var(--gray-60)]",
    "transition-[border-color,box-shadow] [transition-duration:var(--duration-fast)]",
    // Foco: borda dourada + anel por box-shadow (padrão gov.br, não tracejado)
    "outline-none",
    "focus-visible:[border-color:var(--focus-color)]",
    "focus-visible:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus-color)]",
    // Inválido: borda de perigo mais grossa
    "aria-invalid:[border-color:var(--danger)] aria-invalid:[border-width:var(--surface-width-md)]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
    // file input
    "file:border-0 file:bg-transparent file:[font-weight:var(--font-weight-semi-bold)] file:text-[var(--interactive)]",
  ].join(" "),
  {
    variants: {
      inputSize: {
        small: "h-[var(--spacing-scale-4x)]",
        medium: "h-[var(--spacing-scale-5x)]",
        large: "h-[var(--spacing-scale-6x)]",
        highlight: "h-[var(--spacing-scale-7x)]",
      },
    },
    defaultVariants: {
      inputSize: "medium",
    },
  }
)

function Input({
  className,
  type,
  inputSize,
  ...props
}: React.ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(inputVariants({ inputSize, className }))}
      {...props}
    />
  )
}

export { Input, inputVariants }
