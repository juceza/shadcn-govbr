// Button — shadcn-govbr · geração 1
// Estende o Button do shadcn/ui (cva + Slot + data-slot) com a anatomia e o
// comportamento do Design System gov.br (.br-button). Geometria e estados vêm do
// DS oficial; todo estilo é lastreado em token do @govbr-ds/core — nenhum valor
// literal de cor/medida. Ver CHANGELOG.md (item "button").
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    // Estrutura e tipografia
    "relative inline-flex items-center justify-center overflow-hidden align-middle",
    "whitespace-nowrap cursor-pointer select-none border-0",
    "rounded-[var(--surface-rounder-pill)]",
    "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-semi-bold)]",
    "px-[var(--spacing-scale-3x)] gap-[var(--spacing-scale-base)]",
    "text-[var(--interactive)]",
    // Transição
    "transition-[background-image,background-color,color,border-color] [transition-duration:var(--duration-fast)]",
    // Foco visível: outline tracejado dourado com offset (padrão gov.br)
    "outline-none",
    "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
    "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
    "focus-visible:[outline-color:var(--focus-color)]",
    // Hover/active por camada de sobreposição (rgba de --interactive-rgb)
    "enabled:hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
    "enabled:active:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--pressed)),rgba(var(--interactive-rgb),var(--pressed)))]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
    // Ícones (Lucide via <svg> ou Font Awesome via .svg-inline--fa)
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_.svg-inline--fa]:pointer-events-none",
  ].join(" "),
  {
    variants: {
      variant: {
        // Base transparente (botão de texto/terciário do DS)
        tertiary: "bg-transparent",
        primary:
          "bg-[var(--interactive-light)] text-[var(--color-dark)] [--interactive-rgb:var(--color-dark-rgb)]",
        secondary:
          "bg-[var(--background-light)] text-[var(--interactive)] border [border-width:var(--surface-width-sm)] [border-color:var(--interactive)]",
        danger:
          "bg-[var(--danger)] text-[var(--color-dark)] [--interactive-rgb:var(--color-dark-rgb)]",
        success:
          "bg-[var(--success)] text-[var(--color-dark)] [--interactive-rgb:var(--color-dark-rgb)]",
        warning:
          "bg-[var(--warning)] text-[var(--color-light)] [--interactive-rgb:var(--color-light-rgb)]",
        info: "bg-[var(--info)] text-[var(--color-dark)] [--interactive-rgb:var(--color-dark-rgb)]",
      },
      size: {
        xsmall: "h-[var(--spacing-scale-3x)]",
        small: "h-[var(--spacing-scale-4x)]",
        medium: "h-[var(--spacing-scale-5x)]",
        large: "h-[var(--spacing-scale-6x)]",
      },
      block: { true: "w-full" },
      circle: { true: "aspect-square px-0 rounded-full" },
    },
    defaultVariants: {
      variant: "primary",
      size: "medium",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Exibe spinner, marca aria-busy e bloqueia interação. */
    loading?: boolean
  }

function Button({
  className,
  variant,
  size,
  block,
  circle,
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"
  const classes = cn(
    buttonVariants({ variant, size, block, circle, className }),
    loading && "cursor-progress [&>[data-slot=button-content]]:opacity-0"
  )

  // asChild: delega o elemento; não injetamos spinner (Slot exige filho único).
  if (asChild) {
    return (
      <Comp data-slot="button" className={classes} {...props}>
        {children}
      </Comp>
    )
  }

  return (
    <button
      data-slot="button"
      className={classes}
      disabled={disabled ?? loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span
          data-slot="button-spinner"
          aria-hidden="true"
          className="absolute size-[1em] animate-spin rounded-full border-current border-t-transparent [border-width:var(--surface-width-md)]"
        />
      )}
      <span data-slot="button-content" className="inline-flex items-center gap-[var(--spacing-scale-base)]">
        {children}
      </span>
    </button>
  )
}

export { Button, buttonVariants }
