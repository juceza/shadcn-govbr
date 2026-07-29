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
        "fixed inset-0 z-50 grid place-items-center overflow-y-auto p-[var(--spacing-scale-2x)]",
        "bg-[var(--surface-overlay-scrim)]",
        "data-[state=open]:animate-in data-[state=closed]:animate-out",
        "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

// Larguras do DS (component-local, sem token semântico).
const modalSize = {
  xsmall: "max-w-[220px]",
  small: "max-w-[300px]",
  medium: "max-w-[500px]",
  large: "max-w-[640px]",
  auto: "max-w-fit",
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
          className={cn(
            "relative z-50 flex w-full flex-col",
            modalSize[size],
            "max-h-[calc(100vh-var(--spacing-scale-4x))]",
            "bg-[var(--background)] [box-shadow:var(--surface-shadow-sm)]",
            "rounded-[var(--surface-rounder-sm)]",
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
        "mr-[var(--spacing-scale-6x)] [font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-bold)]",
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
        "my-[var(--spacing-scale-3x)]",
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
        "flex flex-wrap items-center gap-[var(--spacing-scale-2x)] p-[var(--spacing-scale-2x)]",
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
