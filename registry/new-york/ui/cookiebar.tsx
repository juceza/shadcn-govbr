// Cookiebar — shadcn-govbr · geração 1
// Aviso de cookies do Design System gov.br (.br-cookiebar), na forma de barra
// fixa (.default): banner ancorado no rodapé com título, texto e ações
// (aceitar/configurar). Extraído do core.css; estilo lastreado em token. O
// gerenciador completo de grupos (com Switch/List num Modal) é composto pelo
// consumidor com os itens `modal`, `switch` e `list`. Sem ícone → sem Font
// Awesome. Ver CHANGELOG.md (item "cookiebar").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type CookiebarProps = React.ComponentProps<"div"> & {
  /** Controla a exibição da barra. */
  open?: boolean
  label?: string
}

function Cookiebar({
  className,
  open = true,
  label = "Aviso de cookies",
  children,
  ...props
}: CookiebarProps) {
  if (!open) return null
  return (
    <div
      role="region"
      aria-label={label}
      data-slot="cookiebar"
      // --cookiebar-shadow e --cookiebar-layer são os tokens que o .br-cookiebar
      // declara; ficam servidos aqui e consumidos abaixo. A escala tipográfica
      // cai para down-01 abaixo de 576px, como no DS.
      className={cn(
        "[--cookiebar-shadow:var(--surface-shadow-lg-up)]",
        "[--cookiebar-layer:var(--z-index-layer-4)]",
        "fixed inset-x-0 bottom-0 z-[var(--cookiebar-layer)]",
        "bg-[var(--background)] text-[var(--color-secondary-08)]",
        "[box-shadow:var(--cookiebar-shadow)]",
        "[font-size:var(--font-size-scale-down-01)]",
        "min-[576px]:[font-size:var(--font-size-scale-up-01)]",
        "p-[var(--spacing-scale-3x)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function CookiebarTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="cookiebar-title"
      className={cn(
        "m-0 [font-weight:var(--font-weight-semi-bold)] [font-size:var(--font-size-scale-up-02)]",
        className
      )}
      {...props}
    />
  )
}

function CookiebarBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="cookiebar-body"
      // .info-text do DS: entrelinha --font-line-height-medium.
      className={cn(
        "mt-[var(--spacing-scale-base)] [line-height:var(--font-line-height-medium)]",
        "[&_a]:[font-weight:var(--font-weight-bold)] [&_a]:underline",
        className
      )}
      {...props}
    />
  )
}

function CookiebarActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="cookiebar-actions"
      // No UIKIT as ações ficam à direita da barra. O DS afasta os botões em
      // --spacing-scale-5x a partir de 576px e, no mobile, em --spacing-scale-2xh
      // com eles empilhados.
      className={cn(
        "mt-[var(--spacing-scale-2x)] flex flex-wrap items-center justify-end",
        "gap-[var(--spacing-scale-2xh)] min-[576px]:gap-[var(--spacing-scale-5x)]",
        className
      )}
      {...props}
    />
  )
}

export { Cookiebar, CookiebarTitle, CookiebarBody, CookiebarActions }
