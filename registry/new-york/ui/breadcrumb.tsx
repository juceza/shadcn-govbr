// Breadcrumb — shadcn-govbr · geração 1
// Estende o Breadcrumb do shadcn/ui (componentes semânticos nav/ol/li + Slot)
// com a anatomia do Design System gov.br (.br-breadcrumb). Extraído do core.css;
// estilo lastreado em token do @govbr-ds/core. Os separadores usam Font Awesome
// (angle-right, como o UIKIT desenha) no modo SVG — este item traz o FA como
// dependência.
// Ver CHANGELOG.md (item "breadcrumb").
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAngleRight, faEllipsisH } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      // Escala tipográfica e altura mínima vivem na raiz, como no .br-breadcrumb.
      className={cn(
        "relative inline-grid min-h-[var(--spacing-scale-7x)]",
        "[font-size:var(--font-size-scale-down-01)] [font-weight:var(--font-weight-medium)]",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      // `role="list"` porque `list-style: none` apaga a semântica de lista em
      // alguns leitores de tela (mesma marcação do exemplo do DS).
      role="list"
      className={cn(
        // A trilha do DS não quebra linha: rola na horizontal quando não cabe.
        "flex items-center overflow-x-auto overflow-y-hidden",
        "m-0 list-none pl-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

// `.crumb.home` do DS: só carrega o espaçamento e o recuo de foco; o botão
// circular (com ícone de casa e nome acessível) é composto pelo consumidor.
function BreadcrumbHome({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-home"
      className={cn(
        "inline-flex items-center h-[var(--spacing-scale-5x)]",
        "mr-[var(--spacing-scale-base)]",
        "[--focus-offset:calc(var(--spacing-scale-half)*-1)]",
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
      // O DS deixa a página atual focalizável (tabindex="0") com anel tracejado.
      tabIndex={0}
      className={cn(
        "mr-[var(--spacing-scale-2x)] ml-[var(--spacing-scale-base)] whitespace-nowrap",
        "text-[var(--color)] [font-weight:var(--font-weight-medium)]",
        "outline-none",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
        "focus-visible:[outline-color:var(--focus-color)]",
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
        // -6px é o `margin-right` que o DS aplica ao ícone do crumb, para
        // aproximá-lo do rótulo seguinte.
        "text-[var(--border-color)] [font-size:var(--icon-size-sm)] -mr-[6px]",
        className
      )}
      {...props}
    >
      {children ?? <FontAwesomeIcon icon={faAngleRight} />}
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
  BreadcrumbHome,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
