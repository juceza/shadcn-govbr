// Notification — shadcn-govbr · geração 1
// Painel de notificações do Design System gov.br (.br-notification). Extraído do
// core.css; estilo lastreado em token. É a superfície (surface) do painel —
// tipicamente ancorada a um gatilho (sino) e contendo abas (item `tab`) e itens
// (item `item`). Aqui entregamos o container + cabeçalho + corpo + o marcador de
// status das linhas; o conteúdo é composto pelo consumidor. Sem ícone → sem Font
// Awesome. Ver CHANGELOG.md (item "notification").
import * as React from "react"

import { cn } from "@/lib/utils"

// Bloco de tokens do .br-notification: largura, altura e o padding que o
// cabeçalho e as linhas consomem.
const notificationTokens = [
  "[--notification-width:50vw]",
  "[--notification-height:calc(100vh-86px)]",
  "[--notification-padding:var(--spacing-scale-2x)_var(--spacing-scale-4x)]",
].join(" ")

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
      className={cn(
        notificationTokens,
        "overflow-auto bg-[var(--background)] [box-shadow:var(--surface-shadow-md)]",
        "z-[1]",
        "max-w-[var(--notification-width)] max-h-[var(--notification-height)]",
        // Até 576px o painel toma a tela toda, o padding das linhas encolhe para
        // o do item e a altura vira mínima, com o corpo controlando a rolagem.
        "max-[576px]:[--notification-width:100vw]",
        "max-[576px]:[--notification-padding:var(--spacing-scale-base)_var(--spacing-scale-2x)]",
        "max-[576px]:min-h-[var(--notification-height)] max-[576px]:overflow-hidden",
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
        "p-[var(--notification-padding)]",
        "[&_*:last-child]:mb-0",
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
      // O corpo não tem padding próprio: no DS ele fica nas linhas, que também
      // ganham posicionamento (para o marcador de status), quebra de linha normal
      // e a sobreposição de hover em --rgb-secondary-08.
      className={cn(
        "[&_[data-slot=item]]:relative",
        "[&_[data-slot=item]]:p-[var(--notification-padding)]",
        "[&_[data-slot=item]]:whitespace-normal",
        "[&_[data-slot=item]]:[--interactive-rgb:var(--rgb-secondary-08)]",
        className
      )}
      {...props}
    />
  )
}

// .status: o marcador de "não lida" que o UIKIT desenha à esquerda da linha.
// Decorativo — o estado deve estar também no texto da notificação.
function NotificationStatus({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="notification-status"
      aria-hidden="true"
      className={cn(
        "absolute left-[var(--spacing-scale-base)] top-[var(--spacing-scale-3x)]",
        // Até 576px o DS reposiciona o marcador.
        "max-[576px]:left-[var(--spacing-scale-half)] max-[576px]:top-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

export {
  Notification,
  NotificationHeader,
  NotificationBody,
  NotificationStatus,
}
