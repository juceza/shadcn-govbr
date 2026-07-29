// Magic Button — shadcn-govbr · geração 1
// Botão de ação flutuante (FAB) do Design System gov.br (.br-magic-button):
// um anel de "suporte" (cinza, sombra, pill) envolvendo um botão circular com
// ícone. Extraído do core.css; estilo lastreado em token. O ícone vem como
// children (icon-agnóstico) → NÃO declara Font Awesome. Como é só-ícone, exige
// nome acessível via aria-label. Ver CHANGELOG.md (item "magic-button").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type MagicSize = "small" | "medium" | "large"

// Tamanhos do DS: suporte (anel) e botão interno, ambos via spacing tokens.
const sizeVars: Record<MagicSize, { support: string; magic: string }> = {
  small: { support: "var(--spacing-scale-7x)", magic: "var(--spacing-scale-4xh)" },
  medium: { support: "var(--spacing-scale-8x)", magic: "var(--spacing-scale-5xh)" },
  large: { support: "var(--spacing-scale-9x)", magic: "var(--spacing-scale-6xh)" },
}

type MagicButtonProps = React.ComponentProps<"button"> & {
  size?: MagicSize
}

function MagicButton({
  className,
  size = "medium",
  children,
  ...props
}: MagicButtonProps) {
  const v = sizeVars[size]
  return (
    <span
      data-slot="magic-button"
      className="inline-flex items-center justify-center rounded-full bg-[var(--gray-5)] [box-shadow:var(--surface-shadow-md)]"
      style={{ width: v.support, height: v.support }}
    >
      <button
        type="button"
        data-slot="magic-button-control"
        className={cn(
          "inline-flex items-center justify-center rounded-full border-0 cursor-pointer",
          "bg-[var(--interactive-alternative)] text-[var(--color-dark)]",
          "[font-size:var(--icon-size-lg)]",
          "transition-[background-image] [transition-duration:var(--duration-fast)]",
          // Hover por sobreposição (rgba de --color-dark)
          "enabled:hover:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--hover)),rgba(var(--color-dark-rgb),var(--hover)))]",
          // Foco visível: outline tracejado dourado
          "outline-none",
          "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
          "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
          "focus-visible:[outline-color:var(--focus-color)]",
          // Desabilitado
          "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
          "[&_.svg-inline--fa]:pointer-events-none",
          className
        )}
        style={{ width: v.magic, height: v.magic }}
        {...props}
      >
        {children}
      </button>
    </span>
  )
}

export { MagicButton }
