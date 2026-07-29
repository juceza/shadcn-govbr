// Item — shadcn-govbr · geração 1
// Primitivo de linha de lista do Design System gov.br (.br-item). Extraído do
// core.css; estilo lastreado em token. É a unidade base usada por List, Menu e
// afins. Composável via `asChild` (renderize como <li>, <a> ou <button>) e com a
// prop `interactive` (cursor + sobreposição no hover + foco visível interno).
// Sem ícone → sem Font Awesome. Ver CHANGELOG.md (item "item").
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"

type ItemProps = React.ComponentProps<"div"> & {
  asChild?: boolean
  /** Linha interativa (data-toggle do DS): cursor, hover e foco visível. */
  interactive?: boolean
}

function Item({
  className,
  asChild = false,
  interactive = false,
  ...props
}: ItemProps) {
  const Comp = asChild ? Slot : "div"
  return (
    <Comp
      data-slot="item"
      data-interactive={interactive || undefined}
      className={cn(
        "block w-full text-left",
        "bg-[var(--background)] text-[var(--color)]",
        "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-base)]",
        interactive && [
          "cursor-pointer",
          "transition-[background-image] [transition-duration:var(--duration-fast)]",
          // Sobreposição sutil no hover (rgba de --color-rgb), padrão do DS
          "hover:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
          // Foco visível: outline tracejado dourado com offset interno (DS)
          "outline-none",
          "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
          "focus-visible:[outline-width:var(--focus-width)]",
          "focus-visible:[outline-offset:calc(var(--focus-width)*-1)]",
          "focus-visible:[outline-color:var(--focus-color)]",
        ],
        className
      )}
      {...props}
    />
  )
}

export { Item }
