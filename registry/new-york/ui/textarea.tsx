// Textarea — shadcn-govbr · geração 1
// Substitui o textarea-template padrão do shadcn pela versão do Design System
// gov.br (.br-textarea), preservando a API. Geometria e estados conferidos
// contra o UIKIT no Figma (nó 72:9 — estados default, hover, focused, disabled,
// success, danger, warning e info) e contra o core.css; estilo lastreado em
// token. Espelha o Input (fundo, borda, hover, foco com anel dourado, feedback)
// com padding por tamanho. Sem ícone → sem Font Awesome.
// Ver CHANGELOG (item "textarea").
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const textareaVariants = cva(
  [
    "block w-full min-h-16 field-sizing-content",
    // Como no .br-textarea, a paleta clara é reescopada; --color-rgb é o que
    // pinta a sobreposição de hover.
    "[--color-rgb:var(--color-light-rgb)]",
    "bg-[var(--background-light)] text-[var(--color-light)]",
    "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-medium)]",
    // O DS usa raio 6px (sem token exato entre sm=4px e md=8px).
    "rounded-[6px]",
    "[border-style:var(--border-style)] [border-width:var(--border-width)] [border-color:var(--border-color-alternative)]",
    // Placeholder do DS: itálico, um degrau abaixo (base) e em peso regular.
    "placeholder:text-[var(--color-light)] placeholder:italic",
    "placeholder:[font-size:var(--font-size-scale-base)] placeholder:[font-weight:var(--font-weight-regular)]",
    "transition-[background-image,border-color,box-shadow] [transition-duration:var(--duration-fast)]",
    // Hover por sobreposição, como no UIKIT (cinza escuro a 16%).
    "[&:not(:disabled):hover]:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
    // Foco: borda dourada + anel por box-shadow (padrão gov.br). O DS usa
    // :focus — e não :focus-visible — para o campo destacar também quando o
    // foco chega pelo clique.
    "outline-none",
    "focus:[border-color:var(--focus)]",
    "focus:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus)]",
    // Inválido: borda de perigo mais grossa
    "aria-invalid:[border-color:var(--danger)] aria-invalid:[border-width:var(--surface-width-md)]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  ].join(" "),
  {
    variants: {
      // --textarea-padding: base / baseh / 2x. O UIKIT mostra um único
      // exemplar (16px na horizontal e 8px na vertical); como ele não define a
      // escala de tamanhos, seguimos a do core.css, que é uniforme.
      textareaSize: {
        small: "p-[var(--spacing-scale-base)]",
        medium: "p-[var(--spacing-scale-baseh)]",
        large: "p-[var(--spacing-scale-2x)]",
      },
      // Estados semânticos do DS (.success/.danger/.warning/.info): borda de
      // 2px na cor do feedback. A mensagem correspondente é composta à parte.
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
      textareaSize: "medium",
    },
  }
)

function Textarea({
  className,
  textareaSize,
  status,
  ...props
}: React.ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>) {
  return (
    <textarea
      data-slot="textarea"
      data-status={status ?? undefined}
      className={cn(textareaVariants({ textareaSize, status, className }))}
      {...props}
    />
  )
}

export { Textarea, textareaVariants }
