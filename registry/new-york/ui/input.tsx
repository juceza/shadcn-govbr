// Input — shadcn-govbr · geração 1
// Estende o Input do shadcn/ui (input estilizado; mesma API) com a anatomia do
// Design System gov.br (.br-input). Geometria e estados conferidos contra o
// UIKIT no Figma (nó 20:1025 — tipos input/input small × estados default,
// hover, focused, disabled, success, danger, warning e info) e contra o
// core.css; estilo lastreado em token. Campo "bare" (o rótulo é composto com o
// item `label`, e ícones/botões internos são compostos à parte, como no
// shadcn). Sem ícone embutido → sem Font Awesome.
// Ver CHANGELOG.md (item "input").
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  [
    "block w-full min-w-0",
    // O .br-input reescopa a paleta para a clara; --color-rgb é o que pinta a
    // sobreposição de hover.
    "[--color-rgb:var(--color-light-rgb)]",
    "bg-[var(--background-light)] text-[var(--color-light)]",
    "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-medium)]",
    "rounded-[var(--surface-rounder-sm)]",
    "[border-style:var(--border-style)] [border-width:var(--border-width)] [border-color:var(--border-color-alternative)]",
    "px-[var(--spacing-scale-2x)]",
    // Placeholder do DS: itálico, um degrau abaixo (base) e em peso regular.
    "placeholder:text-[var(--color-light)] placeholder:italic",
    "placeholder:[font-size:var(--font-size-scale-base)] placeholder:[font-weight:var(--font-weight-regular)]",
    "transition-[background-image,border-color,box-shadow] [transition-duration:var(--duration-fast)]",
    // Hover por sobreposição, como no UIKIT (cinza escuro a 16%).
    "[&:not(:disabled):hover]:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
    // Foco: borda dourada + anel por box-shadow (padrão gov.br, não tracejado).
    // O DS usa :focus — e não :focus-visible — para o campo destacar também
    // quando o foco chega pelo clique.
    "outline-none",
    "focus:[border-color:var(--focus)] focus:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus)]",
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
        // .input-highlight: campo de destaque — fundo cinza, sem borda e com
        // recuo maior (é o da busca do cabeçalho).
        highlight: [
          "h-[var(--spacing-scale-7x)]",
          "bg-[var(--gray-2)] [border-color:transparent]",
          "px-[var(--spacing-scale-3x)]",
        ].join(" "),
      },
      // Estados semânticos do DS (.success/.danger/.warning/.info): borda de
      // 2px na cor do feedback. A mensagem correspondente é composta à parte,
      // com o item `message` / `feedback`.
      status: {
        success:
          "[border-color:var(--success)] [border-width:var(--surface-width-md)]",
        danger:
          "[border-color:var(--danger)] [border-width:var(--surface-width-md)]",
        warning:
          "[border-color:var(--warning)] [border-width:var(--surface-width-md)]",
        info: "[border-color:var(--info)] [border-width:var(--surface-width-md)]",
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
  status,
  ...props
}: React.ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-status={status ?? undefined}
      className={cn(inputVariants({ inputSize, status, className }))}
      {...props}
    />
  )
}

export { Input, inputVariants }
