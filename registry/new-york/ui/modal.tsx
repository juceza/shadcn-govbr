// Modal — shadcn-govbr · geração 1
// Estende o Dialog do shadcn/ui (Radix Dialog) com a anatomia do Design System
// gov.br (.br-modal + scrim). Extraído do core.css; estilo lastreado em token.
// O overlay usa o token --surface-overlay-scrim do DS. O botão de fechar embute
// ícone (Font Awesome) → este item traz o Font Awesome. Ver CHANGELOG (item
// "modal").
"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faXmark } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

function Modal(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="modal" {...props} />
}

function ModalTrigger(
  props: React.ComponentProps<typeof DialogPrimitive.Trigger>
) {
  return <DialogPrimitive.Trigger data-slot="modal-trigger" {...props} />
}

function ModalClose(
  props: React.ComponentProps<typeof DialogPrimitive.Close>
) {
  return <DialogPrimitive.Close data-slot="modal-close" {...props} />
}

function ModalOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="modal-overlay"
      className={cn(
        "fixed inset-0 z-[var(--z-index-layer-4)] grid place-items-center",
        "overflow-y-auto p-[var(--spacing-scale-2x)]",
        "bg-[var(--surface-overlay-scrim)]",
        "data-[state=open]:animate-in data-[state=closed]:animate-out",
        "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

// Bloco de tokens do .br-modal: o componente serve as larguras e o conteúdo só
// consome --modal-size.
const modalTokens = [
  "[--modal-xsmall:220px]",
  "[--modal-small:300px]",
  "[--modal-medium:500px]",
  "[--modal-large:640px]",
  "[--modal-auto:auto]",
].join(" ")

const modalSize = {
  xsmall: "[--modal-size:var(--modal-xsmall)]",
  small: "[--modal-size:var(--modal-small)]",
  medium: "[--modal-size:var(--modal-medium)]",
  large: "[--modal-size:var(--modal-large)]",
  auto: "[--modal-size:var(--modal-auto)]",
} as const

type ModalContentProps = React.ComponentProps<
  typeof DialogPrimitive.Content
> & {
  size?: keyof typeof modalSize
  /** Exibe o botão de fechar no cabeçalho (padrão: true). */
  showClose?: boolean
  closeLabel?: string
}

function ModalContent({
  className,
  children,
  size = "medium",
  showClose = true,
  closeLabel = "Fechar",
  ...props
}: ModalContentProps) {
  return (
    <DialogPrimitive.Portal data-slot="modal-portal">
      <ModalOverlay>
        <DialogPrimitive.Content
          data-slot="modal-content"
          // O .br-modal não arredonda os cantos — e o UIKIT desenha a caixa
          // reta —, então nada de border-radius aqui.
          className={cn(
            modalTokens,
            modalSize[size],
            "relative z-[var(--z-index-layer-4)] flex w-full flex-col",
            "max-w-[var(--modal-size)]",
            "max-h-[calc(100vh-var(--spacing-scale-4x))]",
            "bg-[var(--background)] [box-shadow:var(--surface-shadow-sm)]",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95",
            className
          )}
          {...props}
        >
          {children}
          {showClose && (
            <DialogPrimitive.Close
              aria-label={closeLabel}
              className={cn(
                "absolute right-[var(--spacing-scale-base)] top-[var(--spacing-scale-base)]",
                "inline-flex size-[var(--spacing-scale-4x)] items-center justify-center",
                "rounded-full border-0 bg-transparent cursor-pointer text-[var(--interactive)]",
                "transition-[background-image] [transition-duration:var(--duration-fast)]",
                "hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
                "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
                "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
                "focus-visible:[outline-color:var(--focus-color)]",
                "[&_.svg-inline--fa]:pointer-events-none"
              )}
            >
              <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Content>
      </ModalOverlay>
    </DialogPrimitive.Portal>
  )
}

function ModalHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="modal-header"
      className={cn(
        "relative px-[var(--spacing-scale-2x)] pt-[var(--spacing-scale-2x)]",
        "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-bold)]",
        className
      )}
      {...props}
    />
  )
}

function ModalTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="modal-title"
      className={cn(
        // O DS reserva 40px para o fechar e trunca o título em três linhas.
        "mr-[40px] [font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-bold)]",
        "max-h-[calc(var(--font-size-scale-up-01)*3)] overflow-hidden text-ellipsis",
        className
      )}
      {...props}
    />
  )
}

function ModalDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="modal-description"
      className={cn("text-[var(--muted-foreground)]", className)}
      {...props}
    />
  )
}

function ModalBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="modal-body"
      className={cn(
        "flex-1 overflow-auto px-[var(--spacing-scale-2x)]",
        "mt-[var(--spacing-scale-3x)] mb-[var(--spacing-scale-2x)]",
        "[&>*:last-child]:mb-0",
        // Barra de rolagem nos tons do DS.
        "[&::-webkit-scrollbar]:size-[var(--spacing-scale-base)]",
        "[&::-webkit-scrollbar-track]:bg-[var(--gray-10)]",
        "[&::-webkit-scrollbar-thumb]:bg-[var(--gray-30)]",
        "hover:[&::-webkit-scrollbar-thumb]:bg-[var(--gray-40)]",
        className
      )}
      {...props}
    />
  )
}

function ModalFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="modal-footer"
      className={cn(
        // No UIKIT as ações do rodapé ficam à direita.
        "flex flex-wrap items-center justify-end",
        "gap-[var(--spacing-scale-2x)] p-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

export {
  Modal,
  ModalTrigger,
  ModalClose,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
}
