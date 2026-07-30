// Card — shadcn-govbr · geração 1
// Estende o Card do shadcn/ui (divs + data-slot; mesma API) com a anatomia do
// Design System gov.br (.br-card). Extraído do core.css; estilo lastreado em
// token do @govbr-ds/core. O card gov.br usa sombra (--surface-shadow-sm), sem
// borda nem cantos arredondados, com padding --card-padding. Não embute
// ícone — não declara Font Awesome. Ver CHANGELOG.md (item "card").
import * as React from "react"

import { cn } from "@/lib/utils"

function Card({
  className,
  hFixed,
  ...props
}: React.ComponentProps<"div"> & {
  /**
   * `.br-card.h-fixed` do DS: limita o conteúdo a `--card-height-fixed` (250px)
   * com rolagem vertical, e devolve o padding de cima ao rodapé.
   */
  hFixed?: boolean
}) {
  return (
    <div
      data-slot="card"
      data-h-fixed={hFixed ? "" : undefined}
      // --card-padding e --card-height-fixed são os tokens que o .br-card
      // declara na raiz; as áreas abaixo só os consomem, então o consumidor pode
      // retunar o card inteiro sobrescrevendo-os.
      className={cn(
        "flex flex-col",
        "[--card-padding:var(--spacing-scale-2x)] [--card-height-fixed:250px]",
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
        "px-[var(--card-padding)] pt-[var(--card-padding)]",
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
      // UIKIT: Rawline Bold em --font-size-scale-up-02 (20,16px).
      className={cn(
        "leading-none",
        "[font-size:var(--font-size-scale-up-02)] [font-weight:var(--font-weight-bold)]",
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
      // UIKIT: o subtítulo é Rawline Regular em --font-size-scale-down-01 e
      // herda a mesma tinta do título — a hierarquia vem do tamanho e do peso,
      // não de uma cor esmaecida.
      className={cn(
        "[font-size:var(--font-size-scale-down-01)] [font-weight:var(--font-weight-regular)]",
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
      className={cn(
        "p-[var(--card-padding)]",
        // O DS zera a margem inferior do último descendente do conteúdo.
        "[&_*:last-child]:mb-0",
        // Em `h-fixed`, o conteúdo para em --card-height-fixed e rola, com a
        // barra de rolagem nos tons do DS.
        "[[data-h-fixed]_&]:max-h-[var(--card-height-fixed)]",
        "[[data-h-fixed]_&]:overflow-y-auto",
        "[&::-webkit-scrollbar]:size-[var(--spacing-scale-base)]",
        "[&::-webkit-scrollbar-track]:bg-[var(--gray-10)]",
        "[&::-webkit-scrollbar-thumb]:bg-[var(--gray-30)]",
        "hover:[&::-webkit-scrollbar-thumb]:bg-[var(--gray-40)]",
        className
      )}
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
        "px-[var(--card-padding)] pb-[var(--card-padding)]",
        // Em `h-fixed` o rodapé recupera o padding de cima, porque o conteúdo
        // rolável não empurra mais o espaço.
        "[[data-h-fixed]_&]:pt-[var(--card-padding)]",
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
