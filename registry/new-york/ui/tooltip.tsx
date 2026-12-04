// Tooltip — shadcn-govbr · geração 2
// DESENCORAJADO pelo gov.br (dez/2026): mantido só para compatibilidade; o DS
// vai removê-lo numa versão futura e ainda não publicou o substituto.
// Estende o Tooltip do shadcn/ui (Radix Tooltip) com a anatomia do Design
// System gov.br (`.br-tooltip`). Geometria, densidades e ênfases conferidas
// contra o UIKIT no Figma (nó 75:673 — props `state` info/danger/sucess/warning
// × `density` high/medium/low × os quatro `showArrow*` × `showLabel`) e contra
// o `tooltip.css` do @govbr-ds/core.
//
// O posicionamento (as quatro posições e a seta apontando para o gatilho) é do
// Radix/Floating UI — o DS resolve o mesmo com Popper.js, então não há nada a
// reimplementar aqui. Sem ícone → sem Font Awesome.
// Ver CHANGELOG.md (item "tooltip").
"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "@/lib/utils"

function TooltipProvider({
  delayDuration = 300,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  )
}

function TooltipTrigger(
  props: React.ComponentProps<typeof TooltipPrimitive.Trigger>
) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

// O balão é uma superfície colorida: o DS não repinta o texto na mão, troca o
// bloco de tinta para as versões `-dark` (mesma tática do `sign-in`, do `item`
// e do `select`). O amarelo do `warning` é uma superfície clara — lá vale o
// bloco `-light`, que é como o core pinta `--color-secondary-08` no aviso.
const inkDarkTokens = [
  "[--color:var(--color-dark)] [--color-rgb:var(--color-dark-rgb)]",
  "[--interactive:var(--interactive-dark)]",
  "[--interactive-rgb:var(--interactive-dark-rgb)]",
  "[--visited:var(--visited-dark)]",
  "[--hover:var(--hover-dark)] [--pressed:var(--pressed-dark)]",
  "[--focus-color:var(--focus-color-dark)] [--focus:var(--focus-color-dark)]",
].join(" ")

const inkLightTokens = [
  "[--color:var(--color-light)] [--color-rgb:var(--color-light-rgb)]",
  "[--interactive:var(--interactive-light)]",
  "[--interactive-rgb:var(--interactive-light-rgb)]",
  "[--visited:var(--visited-light)]",
  "[--hover:var(--hover-light)] [--pressed:var(--pressed-light)]",
  "[--focus-color:var(--focus-color-light)] [--focus:var(--focus-color-light)]",
].join(" ")

type TooltipVariant = "info" | "success" | "warning" | "danger"
type TooltipSize = "small" | "medium" | "large"

// Ênfases do UIKIT (`state`) / atributos do core (`info`, `success`, `error`,
// `warning`). O nome `danger` segue o UIKIT e o resto do registry.
const variantTokens: Record<TooltipVariant, string> = {
  info: `[--tooltip-background:var(--info)] ${inkDarkTokens}`,
  success: `[--tooltip-background:var(--success)] ${inkDarkTokens}`,
  warning: `[--tooltip-background:var(--warning)] ${inkLightTokens}`,
  danger: `[--tooltip-background:var(--danger)] ${inkDarkTokens}`,
}

// Densidades do UIKIT: high = 8px, medium = 12px, low = 16px. O `tooltip.css`
// do core só tem a de 16px (`--spacing-scale-2x`) — que aqui é `large`.
const sizeTokens: Record<TooltipSize, string> = {
  small: "[--tooltip-padding:var(--spacing-scale-base)]",
  medium: "[--tooltip-padding:var(--spacing-scale-baseh)]",
  large: "[--tooltip-padding:var(--spacing-scale-2x)]",
}

// Geometria da seta do UIKIT (13.856 × 6). São props numéricas do Radix (ele
// desenha um <svg>), não estilo — não há token de DS para elas.
const TOOLTIP_ARROW_WIDTH = 13.856
const TOOLTIP_ARROW_HEIGHT = 6

type TooltipContentProps = React.ComponentProps<
  typeof TooltipPrimitive.Content
> & {
  /** Ênfase do DS (`state` do UIKIT). */
  variant?: TooltipVariant
  /** Densidade do UIKIT: `small` = high, `medium` = medium, `large` = low. */
  size?: TooltipSize
}

function TooltipContent({
  className,
  sideOffset = TOOLTIP_ARROW_HEIGHT,
  variant = "info",
  size = "medium",
  children,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        data-variant={variant}
        sideOffset={sideOffset}
        className={cn(
          // O balão sai num portal, fora da cascata do gatilho: é ele quem
          // serve o bloco de tokens do `.br-tooltip`; as partes só consomem.
          "[--tooltip-max-width:240px]",
          "[--tooltip-radius:var(--surface-rounder-sm)]",
          "[--tooltip-gap:var(--spacing-scale-half)]",
          "[--tooltip-shadow:var(--surface-shadow-sm)]",
          variantTokens[variant],
          sizeTokens[size],
          // Camada: o core usa z-index 999; aqui vale a camada nomeada do tema,
          // a mesma do painel da paginação.
          "z-[var(--z-index-layer-1)]",
          "flex max-w-[var(--tooltip-max-width)] flex-col flex-wrap items-center",
          "justify-center gap-[var(--tooltip-gap)] text-center [word-break:break-word]",
          "rounded-[var(--tooltip-radius)] p-[var(--tooltip-padding)]",
          "bg-[var(--tooltip-background)] text-[var(--color)]",
          "[box-shadow:var(--tooltip-shadow)]",
          "[font-size:var(--font-size-scale-down-01)]",
          "[font-weight:var(--font-weight-medium)]",
          // O `.br-tooltip[data-show]` do core é um fade de 0.5s ease-in-out.
          "data-[state=delayed-open]:animate-in data-[state=instant-open]:animate-in",
          "data-[state=closed]:animate-out",
          "data-[state=delayed-open]:fade-in-0 data-[state=instant-open]:fade-in-0",
          "data-[state=closed]:fade-out-0",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow
          className="fill-[var(--tooltip-background)]"
          width={TOOLTIP_ARROW_WIDTH}
          height={TOOLTIP_ARROW_HEIGHT}
        />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

// `.br-tooltip .text` — o "Texto principal" do UIKIT (corpo base, semibold).
function TooltipText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tooltip-text"
      className={cn(
        "block w-full min-w-0 max-w-full",
        "[font-size:var(--font-size-scale-base)]",
        "[font-weight:var(--font-weight-semi-bold)]",
        className
      )}
      {...props}
    />
  )
}

// `.br-tooltip .subtext` — o "Texto auxiliar" do UIKIT.
function TooltipSubtext({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tooltip-subtext"
      className={cn(
        "block w-full min-w-0 max-w-full",
        "[font-size:var(--font-size-scale-down-01)]",
        "[font-weight:var(--font-weight-medium)]",
        className
      )}
      {...props}
    />
  )
}

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  TooltipText,
  TooltipSubtext,
}
