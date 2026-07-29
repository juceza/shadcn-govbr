// Divider — shadcn-govbr · geração 1
// Estende o Separator do shadcn/ui (Radix) com a anatomia do Design System
// gov.br (.br-divider). Extraído do core.css; estilo lastreado em token. Suporta
// orientação horizontal/vertical, espessuras sm/md/lg, traço sólido/tracejado e
// a variante "content" (linha com rótulo no centro). Sem ícone → sem Font
// Awesome. Ver CHANGELOG.md (item "divider").
"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"

import { cn } from "@/lib/utils"

type DividerSize = "sm" | "md" | "lg"

const sizeToken: Record<DividerSize, string> = {
  sm: "var(--surface-width-sm)",
  md: "var(--surface-width-md)",
  lg: "var(--surface-width-lg)",
}

type DividerProps = {
  orientation?: "horizontal" | "vertical"
  size?: DividerSize
  dashed?: boolean
}

function Divider({
  className,
  orientation = "horizontal",
  size = "sm",
  dashed = false,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & DividerProps) {
  const cssVars = {
    "--divider-size": sizeToken[size],
    "--divider-border-style": dashed ? "dashed" : "solid",
    ...style,
  } as React.CSSProperties
  const isVertical = orientation === "vertical"

  // Variante "content": linhas dos dois lados de um rótulo central
  // (.br-divider.content). As linhas vêm de ::before/::after.
  if (children != null) {
    return (
      <div
        role="separator"
        aria-orientation={orientation}
        className={cn(
          "flex items-center justify-center text-[var(--color)]",
          isVertical ? "flex-col self-stretch" : "w-full",
          "before:content-[''] after:content-[''] before:flex-1 after:flex-1",
          "before:[border-color:var(--border-color)] after:[border-color:var(--border-color)]",
          isVertical
            ? [
                "before:[border-left-width:var(--divider-size)] after:[border-left-width:var(--divider-size)]",
                "before:[border-left-style:var(--divider-border-style)] after:[border-left-style:var(--divider-border-style)]",
                "before:mb-[var(--spacing-scale-base)] after:mt-[var(--spacing-scale-base)]",
              ]
            : [
                "before:[border-top-width:var(--divider-size)] after:[border-top-width:var(--divider-size)]",
                "before:[border-top-style:var(--divider-border-style)] after:[border-top-style:var(--divider-border-style)]",
                "before:mr-[var(--spacing-scale-base)] after:ml-[var(--spacing-scale-base)]",
              ],
          className
        )}
        style={cssVars}
        {...props}
      >
        {children}
      </div>
    )
  }

  return (
    <SeparatorPrimitive.Root
      data-slot="divider"
      decorative
      orientation={orientation}
      className={cn(
        "shrink-0 border-0 [border-color:var(--border-color)]",
        isVertical
          ? "h-full self-stretch [border-right-style:var(--divider-border-style)] [border-right-width:var(--divider-size)]"
          : "w-full [border-top-style:var(--divider-border-style)] [border-top-width:var(--divider-size)]",
        className
      )}
      style={cssVars}
      {...props}
    />
  )
}

export { Divider }
