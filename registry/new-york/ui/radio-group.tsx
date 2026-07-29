// Radio Group — shadcn-govbr · geração 1
// Estende o RadioGroup do shadcn/ui (Radix) com a anatomia do Design System
// gov.br (.br-radio). Extraído do core.css; estilo lastreado em token. A bolinha
// interna (bullet) é desenhada em CSS/SVG (o DS usa CSS, não ícone) → NÃO declara
// Font Awesome. O rótulo é composto à parte pelo consumidor (item `label`).
// Ver CHANGELOG.md (item "radio-group").
"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"

import { cn } from "@/lib/utils"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-[var(--spacing-scale-base)]", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        // Anel externo 24px (--spacing-scale-3x) — sempre --border-color
        "size-[var(--spacing-scale-3x)]",
        "border [border-width:var(--surface-width-sm)] [border-color:var(--border-color)]",
        "bg-[var(--background)] cursor-pointer",
        "transition-[border-color] [transition-duration:var(--duration-fast)]",
        // Inválido → borda de perigo
        "aria-invalid:[border-color:var(--danger)]",
        // Foco visível: outline tracejado dourado
        "outline-none",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
        "focus-visible:[outline-color:var(--focus-color)]",
        // Desabilitado
        "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center"
      >
        {/* Bolinha interna preenchida (--selected), 16px (--spacing-scale-2x) */}
        <span
          aria-hidden="true"
          className="block size-[var(--spacing-scale-2x)] rounded-full bg-[var(--selected)]"
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
