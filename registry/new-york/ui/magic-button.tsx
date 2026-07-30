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

// Bloco de tokens do .br-magic-button: o componente serve os valores e as partes
// só os consomem — inclusive a camada do FAB.
const magicTokens = [
  "[--magic-small:var(--spacing-scale-4xh)]",
  "[--magic-medium:var(--spacing-scale-5xh)]",
  "[--magic-large:var(--spacing-scale-6xh)]",
  "[--magic-support-small:var(--spacing-scale-7x)]",
  "[--magic-support-medium:var(--spacing-scale-8x)]",
  "[--magic-support-large:var(--spacing-scale-9x)]",
  "[--magic-z-index:var(--z-index-layer-1)]",
].join(" ")

const sizeTokens: Record<MagicSize, string> = {
  small: "[--magic-size:var(--magic-small)] [--magic-support-size:var(--magic-support-small)]",
  medium:
    "[--magic-size:var(--magic-medium)] [--magic-support-size:var(--magic-support-medium)]",
  large: "[--magic-size:var(--magic-large)] [--magic-support-size:var(--magic-support-large)]",
}

// O anel de suporte é feito de padding: (suporte - botão) / 2, como no DS.
const supportPadding =
  "p-[calc((var(--magic-support-size)-var(--magic-size))*0.5)]"

type MagicButtonProps = React.ComponentProps<"button"> & {
  size?: MagicSize
  /**
   * Só-ícone (o `.br-button.circle` do DS, padrão). Passe `false` para o formato
   * pílula com rótulo ao lado do ícone, que o UIKIT também desenha.
   */
  circle?: boolean
}

function MagicButton({
  className,
  size = "medium",
  circle = true,
  children,
  ...props
}: MagicButtonProps) {
  return (
    <span
      data-slot="magic-button"
      className={cn(
        magicTokens,
        sizeTokens[size],
        "inline-flex items-center justify-center rounded-full",
        "z-[var(--magic-z-index)]",
        "h-[var(--magic-support-size)]",
        supportPadding,
        "bg-[var(--gray-5)] [box-shadow:var(--surface-shadow-md)]"
      )}
    >
      <button
        type="button"
        data-slot="magic-button-control"
        className={cn(
          "inline-flex items-center justify-center rounded-full border-0 cursor-pointer",
          // Altura pelo --magic-size; a largura só é travada no formato circular,
          // para o rótulo poder crescer na pílula.
          "h-[var(--magic-size)]",
          circle
            ? "w-[var(--magic-size)] p-0"
            : [
                "min-w-[var(--magic-size)] gap-[var(--spacing-scale-base)]",
                "px-[var(--spacing-scale-3x)]",
              ],
          "bg-[var(--interactive-alternative)] text-[var(--color-dark)]",
          // Rótulo na escala do DS; o ícone tem o tamanho próprio (--icon-size-lg).
          "[font-size:var(--font-size-scale-up-02)] [font-weight:var(--font-weight-semi-bold)]",
          "[&_.svg-inline--fa]:[font-size:var(--icon-size-lg)]",
          "transition-[background-image] [transition-duration:var(--duration-fast)]",
          // Hover e pressed por sobreposição (rgba de --color-dark). O seletor é
          // :not(:disabled) — e não `enabled:` — pelo mesmo motivo do Button.
          "[&:not(:disabled):hover]:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--hover)),rgba(var(--color-dark-rgb),var(--hover)))]",
          "[&:not(:disabled):active]:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--pressed)),rgba(var(--color-dark-rgb),var(--pressed)))]",
          // Foco visível: o DS empurra o anel para fora do suporte.
          "[--focus-offset:calc((var(--magic-support-size)-var(--magic-size))*0.5+4px)]",
          "outline-none",
          "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
          "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
          "focus-visible:[outline-color:var(--focus-color)]",
          // Desabilitado
          "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
          "[&_.svg-inline--fa]:pointer-events-none",
          className
        )}
        {...props}
      >
        {children}
      </button>
    </span>
  )
}

export { MagicButton }
