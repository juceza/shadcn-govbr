// Textarea — shadcn-govbr · geração 1
// Substitui o textarea-template padrão do shadcn pela versão do Design System
// gov.br (.br-textarea), preservando a API. Extraído do core.css; estilo lastreado
// em token. Espelha o Input (fundo, borda, foco com anel dourado, inválido) com
// padding por tamanho. Sem ícone → sem Font Awesome. Ver CHANGELOG (item "textarea").
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const textareaVariants = cva(
  [
    "block w-full min-h-16 field-sizing-content",
    "bg-[var(--background-light)] text-[var(--color-light)]",
    "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-medium)]",
    // O DS usa raio 6px (sem token exato entre sm=4px e md=8px).
    "rounded-[6px]",
    "[border-style:var(--border-style)] [border-width:var(--border-width)] [border-color:var(--border-color-alternative)]",
    "placeholder:text-[var(--gray-60)]",
    "transition-[border-color,box-shadow] [transition-duration:var(--duration-fast)]",
    // Foco: borda dourada + anel por box-shadow (padrão gov.br)
    "outline-none",
    "focus-visible:[border-color:var(--focus-color)]",
    "focus-visible:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus-color)]",
    // Inválido: borda de perigo mais grossa
    "aria-invalid:[border-color:var(--danger)] aria-invalid:[border-width:var(--surface-width-md)]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  ].join(" "),
  {
    variants: {
      textareaSize: {
        small: "p-[var(--spacing-scale-base)]",
        medium: "p-[var(--spacing-scale-baseh)]",
        large: "p-[var(--spacing-scale-2x)]",
      },
    },
    defaultVariants: {
      textareaSize: "medium",
    },
  }
)

function Textarea({
  className,
  textareaSize,
  ...props
}: React.ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textareaVariants({ textareaSize, className }))}
      {...props}
    />
  )
}

export { Textarea, textareaVariants }
