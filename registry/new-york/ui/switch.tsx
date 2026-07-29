// Switch — shadcn-govbr · geração 1
// Estende o Switch do shadcn/ui (Radix) com a anatomia do Design System gov.br
// (.br-switch). Extraído do core.css; estilo lastreado em token. A trilha
// permanece clara com borda; o thumb desliza e muda de cor (--off cinza → --on
// azul) — fiel ao DS (a trilha não é preenchida). Tamanhos small/medium/large.
// Sem ícone → sem Font Awesome. O rótulo é composto à parte (item `label`).
// Ver CHANGELOG.md (item "switch").
"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Dimensões do DS (component-local, sem token semântico):
// small 40x24 (thumb 16), medium 52x30 (thumb 22), large 64x36 (thumb 28).
const switchTrack = cva(
  [
    "peer relative inline-flex shrink-0 items-center rounded-full px-[4px] cursor-pointer",
    "bg-[var(--background-light)]",
    "border [border-width:var(--surface-width-sm)] [border-color:var(--border-color)]",
    "transition-colors [transition-duration:var(--duration-fast)]",
    "outline-none",
    "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
    "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
    "focus-visible:[outline-color:var(--focus-color)]",
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  ].join(" "),
  {
    variants: {
      size: {
        small: "h-[24px] w-[40px]",
        medium: "h-[30px] w-[52px]",
        large: "h-[36px] w-[64px]",
      },
    },
    defaultVariants: { size: "medium" },
  }
)

const switchThumb = cva(
  [
    "pointer-events-none block rounded-full",
    "bg-[var(--off)] data-[state=checked]:bg-[var(--on)]",
    "transition-transform duration-300 ease-in-out",
    "data-[state=unchecked]:translate-x-0",
  ].join(" "),
  {
    variants: {
      size: {
        small: "size-[16px] data-[state=checked]:translate-x-[16px]",
        medium: "size-[22px] data-[state=checked]:translate-x-[22px]",
        large: "size-[28px] data-[state=checked]:translate-x-[28px]",
      },
    },
    defaultVariants: { size: "medium" },
  }
)

function Switch({
  className,
  size,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> &
  VariantProps<typeof switchTrack>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(switchTrack({ size, className }))}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(switchThumb({ size }))}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
