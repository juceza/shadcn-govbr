// Tabs — shadcn-govbr · geração 1
// Estende o Tabs do shadcn/ui (Radix Tabs) com a anatomia do Design System
// gov.br (.br-tab). Extraído do core.css; estilo lastreado em token. A navegação
// tem borda inferior; a aba ativa ganha borda inferior de 4px e cor --active.
// Tamanhos small/medium/large. Sem ícone → sem Font Awesome. Ver CHANGELOG
// (item "tabs").
"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const TabsSizeContext = React.createContext<"small" | "medium" | "large">(
  "medium"
)

function Tabs({
  className,
  size = "medium",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root> & {
  size?: "small" | "medium" | "large"
}) {
  return (
    <TabsSizeContext.Provider value={size}>
      <TabsPrimitive.Root
        data-slot="tabs"
        className={cn("flex flex-col", className)}
        {...props}
      />
    </TabsSizeContext.Provider>
  )
}

function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "flex w-full items-stretch overflow-x-auto",
        "[border-bottom:var(--surface-width-sm)_solid_var(--border-color)]",
        className
      )}
      {...props}
    />
  )
}

const triggerPadding = cva("", {
  variants: {
    size: {
      small: "py-[var(--spacing-scale-base)]",
      medium: "py-[var(--spacing-scale-2x)]",
      large: "py-[var(--spacing-scale-3x)]",
    },
  },
  defaultVariants: { size: "medium" },
})

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger> &
  VariantProps<typeof triggerPadding>) {
  const size = React.useContext(TabsSizeContext)
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap cursor-pointer",
        "border-0 bg-transparent px-[var(--spacing-scale-3x)]",
        triggerPadding({ size }),
        "[font-size:var(--font-size-scale-up-02)] [font-weight:var(--font-weight-medium)] leading-none",
        "text-[var(--color)]",
        // Indicador: borda inferior de 4px (transparente → --active quando ativa)
        "[border-bottom:var(--spacing-scale-half)_solid_transparent]",
        "data-[state=active]:[border-bottom-color:var(--active)] data-[state=active]:text-[var(--active)]",
        "transition-[color,border-color,background-image] [transition-duration:var(--duration-fast)]",
        // Hover por sobreposição
        "enabled:hover:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
        // Foco visível: outline tracejado dourado interno
        "outline-none",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:calc(var(--focus-width)*-1)]",
        "focus-visible:[outline-color:var(--focus-color)]",
        "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "text-[var(--color)] pt-[var(--spacing-scale-2x)]",
        "outline-none",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
