// List — shadcn-govbr · geração 1
// Primitivo de lista do Design System gov.br (.br-list). Extraído do core.css;
// estilo lastreado em token. Container semântico (<ul> por padrão) que agrupa
// itens (use o item `item`), com cabeçalho opcional (ListHeader) e suporte a
// orientação horizontal. Divisores entre itens: use o item `divider`.
// Sem ícone → sem Font Awesome. Ver CHANGELOG.md (item "list").
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"

type ListProps = React.ComponentProps<"ul"> & {
  asChild?: boolean
  horizontal?: boolean
}

function List({
  className,
  asChild = false,
  horizontal = false,
  ...props
}: ListProps) {
  const Comp = asChild ? Slot : "ul"
  return (
    <Comp
      data-slot="list"
      data-orientation={horizontal ? "horizontal" : "vertical"}
      className={cn(
        "m-0 list-none p-0 bg-[var(--background)]",
        horizontal && "flex flex-wrap items-stretch",
        className
      )}
      {...props}
    />
  )
}

function ListHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-header"
      className={cn(
        "flex items-center justify-between",
        "[font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-bold)]",
        "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

export { List, ListHeader }
