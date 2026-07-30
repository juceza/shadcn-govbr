// Pagination — shadcn-govbr · geração 1
// Estende o Pagination do shadcn/ui (nav/ul/li semânticos) com a anatomia do
// Design System gov.br (.br-pagination). Extraído do core.css; estilo lastreado
// em token. As páginas são circulares; a ativa usa --active. Prev/next usam
// setas do Font Awesome → este item traz o Font Awesome. Ver CHANGELOG
// (item "pagination").
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faAngleLeft,
  faAngleRight,
  faEllipsisH,
} from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

// Bloco de tokens do .br-pagination: tamanhos das páginas, o afastamento entre
// elas e a largura do seletor de itens por página.
const paginationTokens = [
  "[--pagination-margin:var(--spacing-scale-base)]",
  "[--pagination-select-width:88px]",
  "[--pagination-small:24px]",
  "[--pagination-medium:32px]",
  "[--pagination-large:40px]",
].join(" ")

const pageSize = {
  small: "[--pagination-size:var(--pagination-small)]",
  medium: "[--pagination-size:var(--pagination-medium)]",
  large: "[--pagination-size:var(--pagination-large)]",
} as const

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="Paginação"
      data-slot="pagination"
      className={cn(
        paginationTokens,
        "flex flex-wrap justify-center text-[var(--color)]",
        "[font-weight:var(--font-weight)]",
        className
      )}
      {...props}
    />
  )
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("m-0 flex list-none items-center p-0", className)}
      {...props}
    />
  )
}

function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" className="p-0" {...props} />
}

// Base circular de cada "página" (link ou controle).
const pageBase = cn(
  "inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer",
  "rounded-full border [border-color:transparent] no-underline",
  "mx-[calc(var(--pagination-margin)*0.5)] px-[var(--spacing-scale-base)]",
  // O tamanho da página vem de --pagination-size (24/32/40px do DS).
  "min-h-[var(--pagination-size)] min-w-[var(--pagination-size)]",
  "text-[var(--interactive)]",
  "transition-[background-image] [transition-duration:var(--duration-fast)]",
  // O DS aplica o hover em `:not(:disabled)`; como a página costuma ser <a>,
  // também respeitamos aria-disabled.
  "[&:not(:disabled):not([aria-disabled=true]):hover]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
  "outline-none",
  "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
  "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
  "focus-visible:[outline-color:var(--focus-color)]",
  "aria-disabled:cursor-not-allowed aria-disabled:[opacity:var(--disabled)]",
  "[&_.svg-inline--fa]:pointer-events-none"
)

type PaginationLinkProps = React.ComponentProps<"a"> & {
  asChild?: boolean
  isActive?: boolean
  size?: keyof typeof pageSize
}

function PaginationLink({
  className,
  asChild = false,
  isActive = false,
  size = "medium",
  ...props
}: PaginationLinkProps) {
  const Comp = asChild ? Slot : "a"
  return (
    <Comp
      data-slot="pagination-link"
      aria-current={isActive ? "page" : undefined}
      data-active={isActive || undefined}
      className={cn(
        pageBase,
        pageSize[size],
        isActive &&
          "bg-[var(--active)] text-[var(--color-dark)] [font-weight:var(--font-weight-semi-bold)]",
        className
      )}
      {...props}
    />
  )
}

function PaginationPrevious({
  className,
  label = "Página anterior",
  ...props
}: PaginationLinkProps & { label?: string }) {
  return (
    <PaginationLink
      aria-label={label}
      size="medium"
      className={cn("gap-[var(--spacing-scale-half)]", className)}
      {...props}
    >
      <FontAwesomeIcon icon={faAngleLeft} aria-hidden="true" />
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  label = "Próxima página",
  ...props
}: PaginationLinkProps & { label?: string }) {
  return (
    <PaginationLink
      aria-label={label}
      size="medium"
      className={cn("gap-[var(--spacing-scale-half)]", className)}
      {...props}
    >
      <FontAwesomeIcon icon={faAngleRight} aria-hidden="true" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "mx-[calc(var(--pagination-margin)*0.5)] inline-flex items-center justify-center",
        "min-h-[var(--pagination-size,var(--pagination-medium))]",
        "min-w-[var(--pagination-size,var(--pagination-medium))]",
        "text-[var(--interactive)]",
        className
      )}
      {...props}
    >
      <FontAwesomeIcon icon={faEllipsisH} />
      <span className="sr-only">Mais páginas</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
}
