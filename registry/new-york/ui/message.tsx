// Message — shadcn-govbr · geração 1
// Mensagem de feedback (alerta) do Design System gov.br (.br-message). Estende a
// ideia do Alert do shadcn (container + título + corpo) com a anatomia do DS.
// Extraído do core.css; estilo lastreado em token. As variantes success/danger/
// warning/info trazem fundo tingido e um ícone de status (Font Awesome) → este
// item traz o Font Awesome. Ver CHANGELOG (item "message").
"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCheckCircle,
  faTimesCircle,
  faExclamationTriangle,
  faInfoCircle,
  faXmark,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

const messageVariants = cva(
  [
    // O .br-message é uma caixa tingida, sem faixa colorida e sem borda: o
    // --feedback-background só é usado como fundo pelo `.feedback` (o chip inline
    // de campo), não como listra aqui.
    "flex items-stretch mb-[var(--spacing-scale-2x)]",
    "bg-[var(--message-background)] text-[var(--message-text)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "[--message-background:var(--background)]",
          "[--message-text:var(--color)]",
          "[--message-color-icon:var(--color)]",
          "[--feedback-background:var(--background)]",
        ].join(" "),
        success: [
          "[--message-background:var(--success-alternative)]",
          "[--message-text:var(--color)]",
          "[--message-color-icon:var(--success)]",
          "[--feedback-background:var(--success)]",
          "[--interactive:var(--message-color-icon)] [--interactive-rgb:var(--success-rgb)]",
        ].join(" "),
        danger: [
          "[--message-background:var(--danger-alternative)]",
          "[--message-text:var(--color)]",
          "[--message-color-icon:var(--danger)]",
          "[--feedback-background:var(--danger)]",
          "[--interactive:var(--message-color-icon)] [--interactive-rgb:var(--danger-rgb)]",
        ].join(" "),
        // No warning o DS **não** tinge o ícone: ele fica em --color, porque
        // amarelo sobre amarelo não se lê. É o que o UIKIT desenha.
        warning: [
          "[--message-background:var(--warning-alternative)]",
          "[--message-text:var(--color)]",
          "[--message-color-icon:var(--color)]",
          "[--feedback-background:var(--warning)]",
          "[--interactive:var(--color)] [--interactive-rgb:var(--color-rgb)]",
        ].join(" "),
        info: [
          "[--message-background:var(--info-alternative)]",
          "[--message-text:var(--color)]",
          "[--message-color-icon:var(--info)]",
          "[--feedback-background:var(--info)]",
          "[--interactive:var(--message-color-icon)] [--interactive-rgb:var(--info-rgb)]",
        ].join(" "),
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const variantIcon: Record<string, IconDefinition> = {
  success: faCheckCircle,
  danger: faTimesCircle,
  warning: faExclamationTriangle,
  info: faInfoCircle,
}

type MessageProps = React.ComponentProps<"div"> &
  VariantProps<typeof messageVariants> & {
    /** Rótulo do botão de fechar; se ausente, nenhum botão é exibido. */
    onClose?: () => void
    closeLabel?: string
    /** Oculta o ícone de status automático. */
    hideIcon?: boolean
  }

function Message({
  className,
  variant = "default",
  onClose,
  closeLabel = "Fechar mensagem",
  hideIcon = false,
  children,
  ...props
}: MessageProps) {
  const icon = variant ? variantIcon[variant] : undefined
  return (
    <div
      role="alert"
      data-slot="message"
      className={cn(messageVariants({ variant }), className)}
      {...props}
    >
      {!hideIcon && icon && (
        <div
          data-slot="message-icon"
          aria-hidden="true"
          className="flex items-center justify-center text-[var(--message-color-icon)] px-[var(--spacing-scale-2x)] [font-size:var(--icon-size-lg)]"
        >
          <FontAwesomeIcon icon={icon} />
        </div>
      )}
      <div
        data-slot="message-content"
        // .content do DS: padding 3x/base/3x/2x, mas o padding esquerdo é zerado
        // quando existe ícone (`.icon + .content`), e o último filho não empurra
        // margem inferior.
        className={cn(
          "flex-1 [font-size:var(--font-size-scale-up-01)]",
          "py-[var(--spacing-scale-3x)] pr-[var(--spacing-scale-base)]",
          !hideIcon && icon ? "pl-0" : "pl-[var(--spacing-scale-2x)]",
          "[&_*:last-child]:mb-0"
        )}
      >
        {children}
      </div>
      {onClose && (
        <button
          type="button"
          data-slot="message-close"
          onClick={onClose}
          aria-label={closeLabel}
          className={cn(
            // O DS só afasta o fechar à direita e no topo.
            "mr-[var(--spacing-scale-base)] mt-[var(--spacing-scale-base)]",
            "inline-flex size-[var(--spacing-scale-4x)] shrink-0 items-center justify-center",
            "rounded-full border-0 bg-transparent cursor-pointer text-[var(--interactive)]",
            "transition-[background-image] [transition-duration:var(--duration-fast)]",
            "[&:not(:disabled):hover]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
            "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
            "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
            "focus-visible:[outline-color:var(--focus-color)]",
            "[&_.svg-inline--fa]:pointer-events-none"
          )}
        >
          <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

function MessageTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="message-title"
      className={cn("[font-weight:var(--font-weight-semi-bold)] m-0", className)}
      {...props}
    />
  )
}

function MessageBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-body"
      className={cn(
        "[&_a]:[font-weight:var(--font-weight-bold)] [&_a]:underline",
        className
      )}
      {...props}
    />
  )
}

export { Message, MessageTitle, MessageBody, messageVariants }
