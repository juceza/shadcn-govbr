// Accordion — shadcn-govbr · geração 1
// DESENCORAJADO pelo gov.br (dez/2026): para conteúdo novo, use o padrão
// Collapse (utilitário JS Accordion). Mantido para compatibilidade.
// Estende o Accordion do shadcn/ui (Radix + data-slot) com a anatomia e o
// comportamento do Design System gov.br (.br-accordion). Geometria, cores e
// estados foram extraídos do core.css (.br-accordion), não da documentação; todo
// estilo é lastreado em token do @govbr-ds/core — nenhum valor literal.
// O gov.br mostra/esconde o conteúdo (display none/block), sem animação de slide:
// mantemos esse comportamento. A seta (Font Awesome) fica à esquerda do título e
// gira ao abrir. Ver CHANGELOG.md (item "accordion").
"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAngleDown } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn(
        "block bg-[var(--background)]",
        "[border-top:var(--surface-width-sm)_solid_var(--color-secondary-04)]",
        className
      )}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "flex flex-col",
        "[border-bottom:var(--surface-width-sm)_solid_var(--color-secondary-04)]",
        // Item aberto encosta no conteúdo: a borda passa a ser do conteúdo (DS).
        "data-[state=open]:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          // Estrutura: seta + título ocupando a linha inteira
          "flex w-full flex-1 items-center border-0 bg-transparent text-left",
          "cursor-pointer select-none",
          "text-[var(--interactive)] [font-size:var(--font-size-scale-up-01)]",
          "px-0 py-[var(--spacing-scale-2x)]",
          // Aberto: título em semibold (DS)
          "data-[state=open]:[font-weight:var(--font-weight-semi-bold)]",
          // Transição da seta e do overlay
          "transition-[background-color,background-image] [transition-duration:var(--duration-fast)]",
          // Hover: camada de sobreposição via rgba de --interactive-rgb (DS)
          "enabled:hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
          // Foco visível: outline tracejado dourado (padrão gov.br)
          "outline-none",
          "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
          "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
          "focus-visible:[outline-color:var(--focus-color)]",
          // Desabilitado
          "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
          // Seta gira 180° quando o item abre
          "[&[data-state=open]_.svg-inline--fa]:rotate-180",
          className
        )}
        {...props}
      >
        <FontAwesomeIcon
          icon={faAngleDown}
          aria-hidden="true"
          className={cn(
            "shrink-0 pointer-events-none",
            "ml-[var(--spacing-scale-baseh)] mr-[var(--spacing-scale-2x)]",
            "transition-transform [transition-duration:var(--duration-fast)]"
          )}
        />
        <span data-slot="accordion-trigger-title" className="flex-1">
          {children}
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className={cn(
        "text-[var(--color)] [font-size:var(--font-size-scale-base)]",
        "mx-[var(--spacing-scale-base)]",
        "px-[var(--spacing-scale-8x)] pt-[var(--spacing-scale-base)] pb-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    >
      {children}
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
