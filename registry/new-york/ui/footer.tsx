// Footer — shadcn-govbr · geração 1
// Rodapé de página do Design System gov.br (.br-footer). Extraído do core.css;
// estilo lastreado em token. É "chrome de página": compõe logo, colunas de links
// (colapsáveis no mobile via <details> nativo — acessível, sem JS), redes sociais
// (icon-agnóstico: os ícones vêm por children), faixa de assinaturas e info
// central, com o divisor superior embutido. Sem ícone próprio → sem Font Awesome
// (a marca social é fornecida pelo consumidor). Ver CHANGELOG.md (item "footer").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type FooterProps = React.ComponentProps<"footer"> & {
  // Paleta invertida (fundo claro) — mapeia .br-footer.inverted.
  inverted?: boolean
  // Remove a borda/padding superior — mapeia .br-footer.no-divider.
  noDivider?: boolean
}

function Footer({
  className,
  inverted = false,
  noDivider = false,
  ...props
}: FooterProps) {
  return (
    <footer
      data-slot="footer"
      // .br-footer aplica paleta "dark" por padrão (fundo escuro) e "light"
      // quando invertido — ambas vêm de token, nada de cor literal.
      data-inverted={inverted ? "true" : undefined}
      className={cn(
        "block",
        // Cores da paleta (dark = padrão do DS; light = invertido).
        inverted
          ? "bg-[var(--background-light)] text-[var(--color-light)]"
          : "bg-[var(--background-dark)] text-[var(--color-dark)]",
        // Divisor superior + padding topo (var(--spacing-scale-6x) 0 0).
        noDivider
          ? "pt-0"
          : "border-t border-[var(--border-color)] pt-[var(--spacing-scale-6x)]",
        className
      )}
      {...props}
    />
  )
}

// Marca/logo do órgão. Limita a altura como o DS (--footer-logo-height: 48px).
function FooterLogo({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="footer-logo"
      className={cn(
        "pb-[var(--spacing-scale-6x)]",
        // .br-footer .logo img { max-height: 48px; max-width: 180px }
        "[&_img]:max-h-[48px] [&_img]:max-w-[180px]",
        className
      )}
      {...props}
    />
  )
}

// Grade de colunas de links. Empilha no mobile e distribui no desktop.
function FooterColumns({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="footer-columns"
      className={cn(
        "grid grid-cols-1 gap-[var(--spacing-scale-3x)]",
        "pb-[var(--spacing-scale-6x)]",
        "md:grid-cols-2 lg:grid-cols-4",
        className
      )}
      {...props}
    />
  )
}

type FooterColumnProps = Omit<React.ComponentProps<"details">, "title"> & {
  title: React.ReactNode
}

// Coluna de links colapsável. Usa <details>/<summary> nativos: acessível por
// teclado, sem JS. `open` por padrão (o consumidor pode fechar no mobile).
function FooterColumn({
  className,
  title,
  children,
  open = true,
  ...props
}: FooterColumnProps) {
  return (
    <details
      data-slot="footer-column"
      open={open}
      className={cn("group", className)}
      {...props}
    >
      <summary
        data-slot="footer-column-title"
        className={cn(
          "flex cursor-pointer list-none items-center justify-between",
          "[font-weight:var(--font-weight-semi-bold)]",
          "py-[var(--spacing-scale-base)]",
          // Foco tracejado do DS.
          "outline-none focus-visible:[outline:var(--focus-width)_dashed_var(--focus-color)] focus-visible:[outline-offset:var(--focus-offset)]",
          // Esconde o marcador nativo (usamos o chevron via ::-webkit-details-marker).
          "[&::-webkit-details-marker]:hidden"
        )}
      >
        {title}
      </summary>
      <ul
        data-slot="footer-column-links"
        className="m-0 flex list-none flex-col gap-[var(--spacing-scale-base)] p-0"
      >
        {children}
      </ul>
    </details>
  )
}

// Item de link de uma coluna. Composável: por padrão um <li><a>.
function FooterLink({
  className,
  children,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <li className="m-0">
      <a
        data-slot="footer-link"
        className={cn(
          "inline-block py-[var(--spacing-scale-half)]",
          "text-[color:var(--interactive)] no-underline hover:underline",
          "outline-none focus-visible:[outline:var(--focus-width)_dashed_var(--focus-color)] focus-visible:[outline-offset:var(--focus-offset)]",
          className
        )}
        {...props}
      >
        {children}
      </a>
    </li>
  )
}

type FooterSocialProps = React.ComponentProps<"div"> & {
  title?: React.ReactNode
}

// Seção de redes sociais. Icon-agnóstico: os links com ícones/marcas são
// fornecidos por children (evita forçar @fortawesome/free-brands).
function FooterSocial({
  className,
  title = "Redes sociais",
  children,
  ...props
}: FooterSocialProps) {
  return (
    <div
      data-slot="footer-social"
      className={cn("border-0", className)}
      {...props}
    >
      <p
        data-slot="footer-social-title"
        className={cn(
          // .social-network-title: up-01, extra-bold, uppercase.
          "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-extra-bold)]",
          "mb-[var(--spacing-scale-3x)] uppercase"
        )}
      >
        {title}
      </p>
      <div className="flex items-center [&_a:not(:last-of-type)]:mr-[var(--spacing-scale-2x)]">
        {children}
      </div>
    </div>
  )
}

// Faixa de assinaturas (logos de parceria). Limita altura/largura como o DS.
function FooterAssigns({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="footer-assigns"
      className={cn(
        // .assigns img { max-height: 46px; max-width: 180px }
        "[&_img]:max-h-[46px] [&_img]:max-w-[180px]",
        className
      )}
      {...props}
    />
  )
}

// Bloco de informação central (texto legal, endereço etc.).
function FooterInfo({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="footer-info"
      className={cn(
        "text-center pb-[var(--spacing-scale-6x)]",
        className
      )}
      {...props}
    />
  )
}

export {
  Footer,
  FooterLogo,
  FooterColumns,
  FooterColumn,
  FooterLink,
  FooterSocial,
  FooterAssigns,
  FooterInfo,
}
