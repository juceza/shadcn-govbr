// Select — shadcn-govbr · geração 1
// Estende o Select do shadcn/ui (Radix Select) com a anatomia do Design System
// gov.br (.br-select). Extraído do core.css; estilo lastreado em token. O gatilho
// tem a aparência de um Input com seta; a lista abre num painel com sombra e as
// opções marcam a selecionada com um check. As setas/check usam Font Awesome →
// este item traz o Font Awesome. Ver CHANGELOG.md (item "select").
"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faAngleDown,
  faAngleUp,
  faCheck,
} from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup(
  props: React.ComponentProps<typeof SelectPrimitive.Group>
) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue(
  props: React.ComponentProps<typeof SelectPrimitive.Value>
) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        // Aparência de Input do gov.br
        "flex h-[var(--spacing-scale-5x)] w-full items-center justify-between gap-[var(--spacing-scale-base)]",
        "bg-[var(--background-light)] text-[var(--color-light)]",
        "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-medium)]",
        "rounded-[var(--surface-rounder-sm)] px-[var(--spacing-scale-2x)]",
        "[border-style:var(--border-style)] [border-width:var(--border-width)] [border-color:var(--border-color-alternative)]",
        "cursor-pointer text-left",
        "data-[placeholder]:text-[var(--gray-60)]",
        "transition-[border-color,box-shadow] [transition-duration:var(--duration-fast)]",
        "outline-none",
        "focus-visible:[border-color:var(--focus-color)]",
        "focus-visible:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus-color)]",
        "aria-invalid:[border-color:var(--danger)] aria-invalid:[border-width:var(--surface-width-md)]",
        "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
        "[&_.svg-inline--fa]:pointer-events-none [&[data-state=open]_.svg-inline--fa]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <FontAwesomeIcon
          icon={faAngleDown}
          aria-hidden="true"
          className="shrink-0 text-[var(--interactive)] transition-transform [transition-duration:var(--duration-fast)]"
        />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position={position}
        className={cn(
          "relative z-50 max-h-[404px] min-w-[var(--radix-select-trigger-width)] overflow-hidden",
          "bg-[var(--background)] [box-shadow:var(--surface-shadow-md)]",
          "rounded-[var(--surface-rounder-sm)]",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
          position === "popper" && "translate-y-[var(--spacing-scale-half)]",
          className
        )}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport className="p-0">
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-base)] [font-weight:var(--font-weight-semi-bold)] text-[var(--color)]",
        className
      )}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center justify-between",
        "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-base)]",
        "text-[var(--color)] outline-none",
        "data-[highlighted]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
        "data-[state=checked]:[font-weight:var(--font-weight-semi-bold)] data-[state=checked]:text-[var(--interactive)]",
        "data-[disabled]:cursor-not-allowed data-[disabled]:[opacity:var(--disabled)]",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator asChild>
        <FontAwesomeIcon
          icon={faCheck}
          aria-hidden="true"
          className="shrink-0 text-[var(--interactive)]"
        />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "my-[var(--spacing-scale-half)] h-px bg-[var(--border-color)]",
        className
      )}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "flex cursor-default items-center justify-center py-[var(--spacing-scale-half)] text-[var(--interactive)]",
        className
      )}
      {...props}
    >
      <FontAwesomeIcon icon={faAngleUp} aria-hidden="true" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "flex cursor-default items-center justify-center py-[var(--spacing-scale-half)] text-[var(--interactive)]",
        className
      )}
      {...props}
    >
      <FontAwesomeIcon icon={faAngleDown} aria-hidden="true" />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
}
