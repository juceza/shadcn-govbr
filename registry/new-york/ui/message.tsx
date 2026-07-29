// Message — shadcn-govbr · geração 1
// Mensagem de feedback (alerta) do Design System gov.br (.br-message). Estende a
// ideia do Alert do shadcn (container + título + corpo) com a anatomia do DS.
// Extraído do core.css; estilo lastreado em token. As variantes success/danger/
// warning/info trazem fundo tingido, faixa colorida à esquerda e um ícone de
// status (Font Awesome) → este item traz o Font Awesome. Ver CHANGELOG (item
// "message").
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
    "flex items-stretch mb-[var(--spacing-scale-2x)]",
    "bg-[var(--message-background)] text-[var(--message-text)]",
    // Faixa colorida à esquerda (feedback-background do DS)
    "[border-left:var(--spacing-scale-half)_solid_var(--message-feedback)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "[--message-background:var(--background)]",
          "[--message-text:var(--color)]",
          "[--message-icon:var(--color)]",
          "[--message-feedback:var(--border-color)]",
        ].join(" "),
        success: [
          "[--message-background:var(--success-alternative)]",
          "[--message-text:var(--color)] [--message-icon:var(--success)]",
          "[--message-feedback:var(--success)]",
        ].join(" "),
        danger: [
          "[--message-background:var(--danger-alternative)]",
          "[--message-text:var(--color)] [--message-icon:var(--danger)]",
          "[--message-feedback:var(--danger)]",
        ].join(" "),
        warning: [
          "[--message-background:var(--warning-alternative)]",
          "[--message-text:var(--color)] [--message-icon:var(--warning)]",
          "[--message-feedback:var(--warning)]",
        ].join(" "),
        info: [
          "[--message-background:var(--info-alternative)]",
          "[--message-text:var(--color)] [--message-icon:var(--info)]",
          "[--message-feedback:var(--info)]",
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
          className="flex items-center justify-center text-[var(--message-icon)] px-[var(--spacing-scale-2x)] [font-size:var(--icon-size-lg)]"
        >
          <FontAwesomeIcon icon={icon} />
        </div>
      )}
      <div
        data-slot="message-content"
        className="flex-1 [font-size:var(--font-size-scale-up-01)] py-[var(--spacing-scale-3x)] pr-[var(--spacing-scale-base)] pl-[var(--spacing-scale-2x)]"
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
            "m-[var(--spacing-scale-base)] inline-flex size-[var(--spacing-scale-4x)] shrink-0 items-center justify-center",
            "rounded-full border-0 bg-transparent cursor-pointer text-[var(--message-icon)]",
            "transition-[background-image] [transition-duration:var(--duration-fast)]",
            "hover:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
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
