// Pagination — shadcn-govbr · geração 2
// Estende o Pagination do shadcn/ui (nav/ul/li semânticos) com a anatomia do
// Design System gov.br (.br-pagination). Geometria, estados e composição
// conferidos contra o UIKIT no Figma (nós 75:1399 — variantes default e
// contextual — e 75:1302 — pagination-page nos estados default/hover/pressed/
// actived) e contra `components/pagination/pagination.css` + `examples/` do
// core. Todo estilo é lastreado em token — nenhum valor literal de cor/medida.
// A ellipsis interativa reaproveita o Popover (Radix/shadcn) como painel.
// Ver CHANGELOG.md (item "pagination").
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faAngleLeft,
  faAngleRight,
  faEllipsisH,
} from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

// Bloco de tokens do .br-pagination: tamanhos das páginas, o afastamento entre
// elas e a largura do seletor (itens por página / ir para a página).
// `--pagination-list-*` não existem no DS — são nomes que este item cunha para
// os literais que o core traz inline na lista da ellipsis (220px / 4em), para
// que o consumidor possa sobrescrevê-los por className.
const paginationTokens = [
  "[--pagination-margin:var(--spacing-scale-base)]",
  "[--pagination-select-width:88px]",
  "[--pagination-small:24px]",
  "[--pagination-medium:32px]",
  "[--pagination-large:40px]",
  "[--pagination-list-max-height:220px]",
  "[--pagination-list-min-width:4em]",
].join(" ")

// No DS o modificador de tamanho é do nav (.br-pagination.small|medium|large),
// que serve --pagination-size para todas as partes.
const paginationSize = {
  small: "[--pagination-size:var(--pagination-small)]",
  medium: "[--pagination-size:var(--pagination-medium)]",
  large: "[--pagination-size:var(--pagination-large)]",
} as const

type PaginationProps = React.ComponentProps<"nav"> & {
  size?: keyof typeof paginationSize
}

function Pagination({ className, size = "medium", ...props }: PaginationProps) {
  return (
    <nav
      role="navigation"
      aria-label="Paginação"
      data-slot="pagination"
      data-size={size}
      className={cn(
        paginationTokens,
        paginationSize[size],
        "flex flex-wrap items-center justify-center text-[var(--color)]",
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
  // O tamanho da página vem de --pagination-size (24/32/40px do DS), servido
  // pela raiz.
  "min-h-[var(--pagination-size)] min-w-[var(--pagination-size)]",
  "[font-size:var(--font-size-scale-up-01)]",
  "text-[var(--interactive)]",
  "transition-[background-image] [transition-duration:var(--duration-fast)]",
  // O DS aplica o hover em `:not(:disabled)`; como a página costuma ser <a>,
  // também respeitamos aria-disabled.
  "[&:not(:disabled):not([aria-disabled=true]):hover]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
  "[&:not(:disabled):not([aria-disabled=true]):active]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--pressed)),rgba(var(--interactive-rgb),var(--pressed)))]",
  "outline-none",
  "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
  "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
  "focus-visible:[outline-color:var(--focus-color)]",
  "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  "aria-disabled:cursor-not-allowed aria-disabled:[opacity:var(--disabled)]",
  "[&_.svg-inline--fa]:pointer-events-none"
)

// Prev/next/ellipsis são botões circulares no DS (.br-button.circle): sem
// padding lateral e com largura travada no tamanho da paginação.
const controlBase = cn(
  pageBase,
  "px-0 h-[var(--pagination-size)] w-[var(--pagination-size)]"
)

type PaginationLinkProps = React.ComponentProps<"a"> & {
  asChild?: boolean
  isActive?: boolean
}

function PaginationLink({
  className,
  asChild = false,
  isActive = false,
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
      className={cn(controlBase, className)}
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
      className={cn(controlBase, className)}
      {...props}
    >
      <FontAwesomeIcon icon={faAngleRight} aria-hidden="true" />
    </PaginationLink>
  )
}

type PaginationEllipsisProps = React.ComponentProps<"span"> & {
  /** Rótulo do gatilho quando a ellipsis é interativa. */
  label?: string
}

/**
 * Ellipsis do DS. Sem filhos é decorativa (só indica que há páginas omitidas);
 * com filhos vira o botão que abre a lista das páginas escondidas, como no
 * markup do core (`li.pagination-ellipsis > button[data-toggle=dropdown]` +
 * `div.br-list[role=menu]`). Use `PaginationEllipsisItem` para cada página.
 */
function PaginationEllipsis({
  className,
  children,
  label = "Abrir ou fechar a lista de paginação",
  ...props
}: PaginationEllipsisProps) {
  const base = cn(
    "mx-[calc(var(--pagination-margin)*0.5)] inline-flex items-center justify-center",
    "min-h-[var(--pagination-size)] min-w-[var(--pagination-size)]",
    "text-[var(--interactive)]"
  )

  if (!children) {
    return (
      <span
        data-slot="pagination-ellipsis"
        role="presentation"
        aria-hidden="true"
        className={cn(base, className)}
        {...props}
      >
        <FontAwesomeIcon icon={faEllipsisH} />
        <span className="sr-only">Mais páginas</span>
      </span>
    )
  }

  return (
    <PopoverPrimitive.Root>
      <span
        data-slot="pagination-ellipsis"
        className={cn("relative", base, className)}
        {...props}
      >
        <PopoverPrimitive.Trigger asChild>
          <button type="button" aria-label={label} className={controlBase}>
            <FontAwesomeIcon icon={faEllipsisH} aria-hidden="true" />
          </button>
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            data-slot="pagination-ellipsis-list"
            role="menu"
            align="center"
            sideOffset={4}
            className={cn(
              "z-[var(--z-index-layer-1)] overflow-y-auto",
              "max-h-[var(--pagination-list-max-height)]",
              "min-w-[var(--pagination-list-min-width)]",
              "bg-[var(--background)] [box-shadow:var(--surface-shadow-md)]",
              "rounded-[var(--surface-rounder-sm)]",
              "[&::-webkit-scrollbar]:h-[var(--spacing-scale-base)]",
              "[&::-webkit-scrollbar]:w-[var(--spacing-scale-base)]",
              "[&::-webkit-scrollbar-track]:bg-[var(--gray-10)]",
              "[&::-webkit-scrollbar-thumb]:bg-[var(--gray-30)]",
              "[&:hover::-webkit-scrollbar-thumb]:bg-[var(--gray-40)]",
              "data-[state=open]:animate-in data-[state=closed]:animate-out",
              "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
            )}
          >
            {children}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </span>
    </PopoverPrimitive.Root>
  )
}

type PaginationEllipsisItemProps = React.ComponentProps<"a"> & {
  asChild?: boolean
}

/** Página escondida dentro da lista da ellipsis (.br-item[role=menuitem]). */
function PaginationEllipsisItem({
  className,
  asChild = false,
  ...props
}: PaginationEllipsisItemProps) {
  const Comp = asChild ? Slot : "a"
  return (
    <Comp
      data-slot="pagination-ellipsis-item"
      role="menuitem"
      className={cn(
        "block w-full cursor-pointer text-left no-underline",
        "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-base)]",
        "text-[var(--interactive)] [font-weight:var(--font-weight)]",
        "[--focus-offset:calc(var(--focus-width)*-1)]",
        "[&:not([aria-disabled=true]):hover]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
        "outline-none",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
        "focus-visible:[outline-color:var(--focus-color)]",
        "aria-disabled:cursor-not-allowed aria-disabled:[opacity:var(--disabled)]",
        className
      )}
      {...props}
    />
  )
}

// ——— Paginação contextual ————————————————————————————————————————————————
// O DS compõe o nav com blocos ao redor das setas: "Exibir" (itens por página),
// a informação do intervalo, o atalho "Página" e o par de setas. Os blocos são
// só layout + tokens: o controle de dentro é o Select/Input do próprio
// registry, e o divisor vertical é o item `divider`.

// Estilo comum dos blocos com seletor: rótulo à esquerda e o controle na
// largura --pagination-select-width. Alcançamos o controle por data-slot para
// não travar nada em style inline.
const selectBlock = cn(
  "flex items-center",
  "[&_label]:mb-0 [&_label]:pb-0 [&_label]:mr-[var(--spacing-scale-base)]",
  "[&_label]:[font-weight:var(--font-weight-regular)]",
  "[&_[data-slot=select-trigger]]:w-[var(--pagination-select-width)]",
  "[&_[data-slot=select-trigger]]:h-[var(--pagination-medium)]",
  "[&_[data-slot=input]]:w-[var(--pagination-select-width)]",
  "[&_[data-slot=input]]:h-[var(--pagination-medium)]",
  "[&_[data-slot=input]]:text-right"
)

function PaginationPerPage({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="pagination-per-page"
      className={cn(selectBlock, className)}
      {...props}
    />
  )
}

/**
 * Atalho "Página". No DS este bloco só aparece do breakpoint sm (576px) para
 * cima (`d-none d-sm-flex`).
 */
function PaginationGoToPage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="pagination-go-to-page"
      className={cn("hidden min-[576px]:flex", selectBlock, className)}
      {...props}
    />
  )
}

/**
 * Informação do intervalo ("1-10 de 100 itens"). Como no DS, só aparece de
 * 576px para cima.
 */
function PaginationInformation({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="pagination-information"
      className={cn(
        "hidden items-center min-[576px]:flex",
        "[font-size:var(--font-size-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

function PaginationArrows({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="pagination-arrows"
      className={cn("flex items-center", className)}
      {...props}
    />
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
  PaginationEllipsisItem,
  PaginationPerPage,
  PaginationGoToPage,
  PaginationInformation,
  PaginationArrows,
}
