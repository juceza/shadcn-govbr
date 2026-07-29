// Header — shadcn-govbr · geração 1
// Cabeçalho de página do Design System gov.br (.br-header). Extraído do core.css;
// estilo lastreado em token. É o maior "chrome de página": um shell estrutural
// que organiza header-top (ações) e header-bottom (logo/assinatura + gatilho de
// menu + título), com busca opcional. Compõe os primitivos já prontos — Menu
// (drawer), Input (busca), SignIn/Avatar (login) — que o consumidor encaixa nos
// slots. Sem ícone próprio → sem Font Awesome (os ícones vêm dos componentes
// encaixados ou por children). Ver CHANGELOG.md (item "header").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type HeaderProps = React.ComponentProps<"header"> & {
  // Densidade do cabeçalho (mapeia .small/.medium/.large → --header-padding).
  size?: "small" | "medium" | "large"
  // Fixa no topo ao rolar (mapeia [data-sticky]).
  sticky?: boolean
}

const headerPadding = {
  // --header-padding-*: base / 2x / 3x (tokens de espaçamento do DS).
  small: "py-[var(--spacing-scale-base)]",
  medium: "py-[var(--spacing-scale-2x)]",
  large: "py-[var(--spacing-scale-3x)]",
} as const

function Header({
  className,
  size = "medium",
  sticky = false,
  ...props
}: HeaderProps) {
  return (
    <header
      data-slot="header"
      data-sticky={sticky ? "true" : undefined}
      className={cn(
        "relative block",
        "bg-[var(--background)] [box-shadow:var(--surface-shadow-sm)]",
        headerPadding[size],
        sticky &&
          "sticky top-0 z-[var(--z-index-layer-2)] [transition:all_150ms_ease]",
        className
      )}
      {...props}
    />
  )
}

// .header-top: linha superior, ações alinhadas à direita.
function HeaderTop({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="header-top"
      className={cn("flex items-center justify-end", className)}
      {...props}
    />
  )
}

// .header-bottom: linha inferior, logo à esquerda e menu/título à direita.
function HeaderBottom({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="header-bottom"
      className={cn(
        "flex items-center justify-between",
        "mt-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

// .header-logo: marca (img/svg) + assinatura, alinhadas com gap.
function HeaderLogo({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="header-logo"
      className={cn(
        "flex flex-1 items-center gap-[var(--spacing-scale-2x)]",
        // .header-logo img/svg { max-height: 40px } (--header-logo-large).
        "[&_img]:max-h-[40px] [&_svg]:max-h-[40px]",
        className
      )}
      {...props}
    />
  )
}

// .header-sign: assinatura textual (aparece a partir de ≥576px no DS).
function HeaderSign({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="header-sign"
      className={cn(
        "hidden overflow-hidden text-[color:var(--color)] font-medium sm:block",
        className
      )}
      {...props}
    />
  )
}

// .header-actions: grupo de ações (links, funções, login) à direita.
function HeaderActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="header-actions"
      className={cn(
        "flex items-center justify-end gap-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

// .header-menu: gatilho do menu (drawer) + info (título/subtítulo).
function HeaderMenu({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="header-menu"
      className={cn(
        "flex flex-1 items-center gap-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

// .header-info: agrupa título e subtítulo.
function HeaderInfo({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="header-info" className={cn(className)} {...props} />
}

// .header-title: título do site/órgão. Renderiza um <p> por padrão para não
// competir com o <h1> de conteúdo; passe asChild via className se precisar.
function HeaderTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="header-title"
      className={cn(
        "m-0 text-[color:var(--color)]",
        // ≥1280px o DS usa up-03; mantemos up-02 como base legível.
        "[font-size:var(--font-size-scale-up-02)]",
        className
      )}
      {...props}
    />
  )
}

// .header-subtitle: subtítulo (aparece a partir de ≥576px no DS).
function HeaderSubtitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="header-subtitle"
      className={cn(
        "m-0 hidden text-[color:var(--color)] font-medium sm:block",
        "mt-[var(--spacing-scale-half)] [font-size:var(--font-size-scale-down-01)]",
        className
      )}
      {...props}
    />
  )
}

// .header-search: área de busca. Encaixe o Input aqui; rotule por
// `aria-label`/`role="search"`. No DS o fundo do campo sem foco usa --gray-2.
function HeaderSearch({
  className,
  role = "search",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="header-search"
      role={role}
      className={cn(
        "flex items-center gap-[var(--spacing-scale-base)]",
        "[&_input:not(:focus)]:bg-[var(--gray-2)]",
        className
      )}
      {...props}
    />
  )
}

export {
  Header,
  HeaderTop,
  HeaderBottom,
  HeaderLogo,
  HeaderSign,
  HeaderActions,
  HeaderMenu,
  HeaderInfo,
  HeaderTitle,
  HeaderSubtitle,
  HeaderSearch,
}
