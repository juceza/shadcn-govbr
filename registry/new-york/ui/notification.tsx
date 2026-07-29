// Notification — shadcn-govbr · geração 1
// Painel de notificações do Design System gov.br (.br-notification). Extraído do
// core.css; estilo lastreado em token. É a superfície (surface) do painel —
// tipicamente ancorada a um gatilho (sino) e contendo abas (item `tab`, quando
// disponível) e itens (item `item`). Aqui entregamos o container + cabeçalho +
// corpo; o conteúdo é composto pelo consumidor. Sem ícone → sem Font Awesome.
// Ver CHANGELOG.md (item "notification").
import * as React from "react"

import { cn } from "@/lib/utils"

type NotificationProps = React.ComponentProps<"div"> & {
  /** Rótulo acessível do painel. */
  label?: string
}

function Notification({
  className,
  label = "Notificações",
  ...props
}: NotificationProps) {
  return (
    <div
      role="region"
      aria-label={label}
      data-slot="notification"
      // Largura/altura do DS (component-local): 50vw e viewport menos o header.
      className={cn(
        "overflow-auto bg-[var(--background)] [box-shadow:var(--surface-shadow-md)]",
        "max-w-[50vw] max-h-[calc(100vh-86px)]",
        "max-[576px]:max-w-[100vw]",
        className
      )}
      {...props}
    />
  )
}

function NotificationHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="notification-header"
      className={cn(
        "[border-bottom:var(--surface-width-sm)_solid_var(--border-color)]",
        "px-[var(--spacing-scale-4x)] py-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

function NotificationBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="notification-body"
      className={cn("px-[var(--spacing-scale-4x)] py-[var(--spacing-scale-2x)]", className)}
      {...props}
    />
  )
}

export { Notification, NotificationHeader, NotificationBody }
