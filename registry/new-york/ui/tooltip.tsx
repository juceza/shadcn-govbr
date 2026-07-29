// Tooltip — shadcn-govbr · geração 1
// Estende o Tooltip do shadcn/ui (Radix Tooltip) com a anatomia do Design System
// gov.br (.br-tooltip). Extraído do core.css; estilo lastreado em token. Balão
// colorido (info/success/warning/danger) com seta, texto claro e sombra. Sem
// ícone → sem Font Awesome. Ver CHANGELOG.md (item "tooltip").
"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"
import { cva, type VariantProps } from "class-variance-authority"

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

// Cor do balão por variante (a seta herda via currentColor do fill).
const tooltipVariants = cva(
  [
    "z-[999] flex max-w-[240px] flex-wrap items-start justify-start",
    "text-[var(--color-dark)] [font-size:var(--font-size-scale-down-01)] [font-weight:var(--font-weight-medium)]",
    "rounded-[var(--surface-rounder-sm)] p-[var(--spacing-scale-2x)]",
    "[box-shadow:var(--surface-shadow-sm)]",
    "data-[state=delayed-open]:animate-in data-[state=closed]:animate-out",
    "data-[state=delayed-open]:fade-in-0 data-[state=closed]:fade-out-0",
  ].join(" "),
  {
    variants: {
      variant: {
        info: "bg-[var(--info)] fill-[var(--info)]",
        success: "bg-[var(--success)] fill-[var(--success)]",
        warning: "bg-[var(--warning)] fill-[var(--warning)]",
        danger: "bg-[var(--danger)] fill-[var(--danger)]",
      },
    },
    defaultVariants: { variant: "info" },
  }
)

function TooltipContent({
  className,
  sideOffset = 8,
  variant,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> &
  VariantProps<typeof tooltipVariants>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(tooltipVariants({ variant }), className)}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="fill-inherit" width={12} height={6} />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
