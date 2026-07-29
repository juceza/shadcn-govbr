// Card — shadcn-govbr · geração 1
// Estende o Card do shadcn/ui (divs + data-slot; mesma API) com a anatomia do
// Design System gov.br (.br-card). Extraído do core.css; estilo lastreado em
// token do @govbr-ds/core. O card gov.br usa sombra (--surface-shadow-sm), sem
// borda nem cantos arredondados, com padding --spacing-scale-2x. Não embute
// ícone — não declara Font Awesome. Ver CHANGELOG.md (item "card").
import * as React from "react"

import { cn } from "@/lib/utils"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex flex-col",
        "bg-[var(--background)] text-[var(--color)]",
        "[box-shadow:var(--surface-shadow-sm)]",
        "mb-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      // Cabeçalho do DS: padding em cima/laterais, sem padding embaixo.
      className={cn(
        "grid auto-rows-min items-start gap-[var(--spacing-scale-half)]",
        "px-[var(--spacing-scale-2x)] pt-[var(--spacing-scale-2x)]",
        "has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "leading-none [font-weight:var(--font-weight-semi-bold)]",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-[var(--muted-foreground)] [font-size:var(--font-size-scale-down-01)]",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("p-[var(--spacing-scale-2x)]", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      // Rodapé do DS: padding embaixo/laterais, sem padding em cima.
      className={cn(
        "flex items-center",
        "px-[var(--spacing-scale-2x)] pb-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
