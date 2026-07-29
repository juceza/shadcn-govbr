// Breadcrumb — shadcn-govbr · geração 1
// Estende o Breadcrumb do shadcn/ui (componentes semânticos nav/ol/li + Slot)
// com a anatomia do Design System gov.br (.br-breadcrumb). Extraído do core.css;
// estilo lastreado em token do @govbr-ds/core. Os separadores usam Font Awesome
// (chevron) no modo SVG — este item traz o FA como dependência.
// Ver CHANGELOG.md (item "breadcrumb").
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronRight, faEllipsisH } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center",
        "[font-size:var(--font-size-scale-down-01)] [font-weight:var(--font-weight-medium)]",
        "pl-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn(
        "inline-flex items-center h-[var(--spacing-scale-5x)]",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "a"
  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "mx-[var(--spacing-scale-base)] max-w-[180px] truncate no-underline",
        "text-[var(--interactive)]",
        // Hover: sobreposição sutil (padrão gov.br para interativos)
        "transition-colors [transition-duration:var(--duration-fast)]",
        "hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
        // Foco visível: outline tracejado dourado
        "outline-none rounded-[var(--surface-rounder-sm)]",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
        "focus-visible:[outline-color:var(--focus-color)]",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(
        "mr-[var(--spacing-scale-2x)] ml-[var(--spacing-scale-base)] whitespace-nowrap",
        "text-[var(--color)] [font-weight:var(--font-weight-medium)]",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex items-center",
        "text-[var(--border-color)] [font-size:var(--icon-size-sm)]",
        className
      )}
      {...props}
    >
      {children ?? <FontAwesomeIcon icon={faChevronRight} />}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex items-center justify-center", className)}
      {...props}
    >
      <FontAwesomeIcon icon={faEllipsisH} />
      <span className="sr-only">Mais</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
