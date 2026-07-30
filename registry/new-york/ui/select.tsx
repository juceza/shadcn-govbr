// Select — shadcn-govbr · geração 1
// Estende o Select do shadcn/ui (Radix Select) com a anatomia do Design System
// gov.br (.br-select). Geometria e estados conferidos contra o UIKIT no Figma
// (nó 24:393 — default, focused/aberto, danger, success, disabled e multiselect)
// e contra o `.br-select` do @govbr-ds/core; estilo lastreado em token.
// No DS o select é composto de `.br-input` (gatilho) + `.br-list`/`.br-item`
// (painel), então o gatilho reusa o `inputVariants` do item `input` e as opções
// consomem os tokens do item `item` (--item-padding-x/y, --focus-offset,
// selected/hover por --color-rgb). A seta usa Font Awesome → este item traz o
// Font Awesome. Ver CHANGELOG.md (item "select").
"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faAngleDown,
  faAngleUp,
} from "@fortawesome/free-solid-svg-icons"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { inputVariants } from "@/registry/new-york/ui/input"

// O `.br-select` reescopa as linhas para a paleta clara (texto escuro sobre
// fundo branco) e, na linha selecionada, troca o bloco inteiro para as versões
// `-dark` — é assim que o DS pinta texto claro sobre o azul --selected, sem
// repintar o texto na mão.
const inkLightTokens = [
  "[--color:var(--color-light)] [--color-rgb:var(--color-light-rgb)]",
  "[--interactive:var(--interactive-light)]",
  "[--interactive-rgb:var(--interactive-light-rgb)]",
  "[--visited:var(--visited-light)]",
  "[--hover:var(--hover-light)] [--pressed:var(--pressed-light)]",
  "[--focus-color:var(--focus-color-light)] [--focus:var(--focus-color-light)]",
].join(" ")

const inkDarkTokensWhenChecked = [
  "data-[state=checked]:[--color:var(--color-dark)]",
  "data-[state=checked]:[--color-rgb:var(--color-dark-rgb)]",
  "data-[state=checked]:[--interactive:var(--interactive-dark)]",
  "data-[state=checked]:[--interactive-rgb:var(--interactive-dark-rgb)]",
  "data-[state=checked]:[--visited:var(--visited-dark)]",
  "data-[state=checked]:[--hover:var(--hover-dark)]",
  "data-[state=checked]:[--pressed:var(--pressed-dark)]",
  "data-[state=checked]:[--focus-color:var(--focus-color-dark)]",
  "data-[state=checked]:[--focus:var(--focus-color-dark)]",
].join(" ")

// Foco tracejado dourado com o recuo interno que o `.br-select .br-item` pede.
const itemFocusRing = [
  "outline-none",
  "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
  "focus-visible:[outline-width:var(--focus-width)]",
  "focus-visible:[outline-offset:var(--focus-offset)]",
  "focus-visible:[outline-color:var(--focus)]",
].join(" ")

function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup(
  props: React.ComponentProps<typeof SelectPrimitive.Group>
) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      // O DS corta o valor com reticências (`text-overflow: ellipsis`).
      className={cn("min-w-0 truncate", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  children,
  inputSize,
  status,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> &
  VariantProps<typeof inputVariants>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-status={status ?? undefined}
      className={cn(
        // O gatilho *é* o campo do DS: reusa o `.br-input` já resolvido
        // (tamanhos, hover por sobreposição, foco dourado, feedback, disabled).
        inputVariants({ inputSize, status }),
        // …mas como botão ele distribui valor ↔ seta numa linha.
        "flex items-center justify-between gap-[var(--spacing-scale-base)]",
        "cursor-pointer overflow-hidden text-left",
        // A seta ocupa um slot de 32px encostado na borda, como o botão
        // `.br-button.circle.small` que o DS coloca dentro do campo.
        "pl-[var(--spacing-scale-2x)] pr-[var(--spacing-scale-half)]",
        // Placeholder do DS: itálico, um degrau abaixo e em peso regular
        // (o mesmo tratamento do item `input`).
        "data-[placeholder]:italic",
        "data-[placeholder]:[font-size:var(--font-size-scale-base)]",
        "data-[placeholder]:[font-weight:var(--font-weight-regular)]",
        // Aberto, o Radix leva o foco para o painel — o campo mantém a moldura
        // dourada, como o UIKIT desenha o estado "focused".
        "data-[state=open]:[border-color:var(--focus)]",
        "data-[state=open]:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus)]",
        "[&_.svg-inline--fa]:pointer-events-none",
        "[&[data-state=open]_.svg-inline--fa]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <span
          aria-hidden="true"
          className={cn(
            "flex size-[var(--spacing-scale-4x)] shrink-0 items-center justify-center",
            "text-[var(--interactive)]"
          )}
        >
          <FontAwesomeIcon
            icon={faAngleDown}
            className="transition-transform [transition-duration:var(--duration-fast)]"
          />
        </span>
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
          // Tokens do `.br-select`: como o Root do Radix não renderiza DOM, é o
          // painel que serve o bloco — as partes só consomem.
          "[--select-divider:var(--border-width)_var(--border-style)_var(--color-secondary-04)]",
          "[--select-shadow:var(--surface-shadow-md)]",
          "[--select-max-height:404px]",
          // Tokens de linha (o `.br-select` engrossa o padding vertical do item
          // para --spacing-scale-2x) e o recuo do foco tracejado.
          "[--item-padding-x:var(--spacing-scale-2x)]",
          "[--item-padding-y:var(--spacing-scale-2x)]",
          "[--focus-offset:calc(var(--spacing-scale-half)*-1)]",
          inkLightTokens,
          // O `.br-list` do select: largura do campo, sem raio, sombra média.
          "relative z-50 overflow-hidden",
          "w-[var(--radix-select-trigger-width)]",
          "bg-[var(--background)] [box-shadow:var(--select-shadow)]",
          // O painel sai num portal, fora do contexto tipográfico do campo:
          // reponha a escala de corpo do DS, que é a das linhas da lista.
          "[font-size:var(--font-size-scale-base)]",
          "[font-weight:var(--font-weight-regular)]",
          "[line-height:var(--font-line-height-medium)]",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
          // O painel encosta no campo cobrindo a borda (o `margin-top: -2px`
          // do DS) — para o lado em que ele abriu.
          position === "popper" && [
            "data-[side=bottom]:translate-y-[calc(var(--surface-width-md)*-1)]",
            "data-[side=top]:translate-y-[var(--surface-width-md)]",
          ],
          className
        )}
        {...props}
      >
        <SelectPrimitive.Viewport
          className={cn(
            "max-h-[var(--select-max-height)] p-0",
            // Barra de rolagem do DS (o `.br-list` rola nativamente, sem os
            // botões de seta).
            "[&::-webkit-scrollbar]:size-[var(--spacing-scale-base)]",
            "[&::-webkit-scrollbar-track]:bg-[var(--gray-10)]",
            "[&::-webkit-scrollbar-thumb]:bg-[var(--gray-30)]",
            "[&:hover::-webkit-scrollbar-thumb]:bg-[var(--gray-40)]"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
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
        // `.br-item.highlighted` do DS (a linha "Selecionar todos" do UIKIT):
        // fundo --gray-2, semibold e padding vertical menor.
        "bg-[var(--gray-2)] text-[var(--color)]",
        "[font-weight:var(--font-weight-semi-bold)]",
        "px-[var(--item-padding-x)] py-[var(--spacing-scale-base)]",
        "[&:not(:last-child)]:[border-bottom:var(--select-divider)]",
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
        "relative flex w-full cursor-pointer select-none items-center",
        "gap-[var(--spacing-scale-base)]",
        "bg-[var(--background)] text-[var(--color)]",
        "px-[var(--item-padding-x)] py-[var(--item-padding-y)]",
        // Divisor entre linhas (`--select-divider`), menos na última.
        "[&:not(:last-child)]:[border-bottom:var(--select-divider)]",
        "transition-[background-image] [transition-duration:var(--duration-fast)]",
        // Sobreposição de hover/navegação: o DS usa --color-rgb (a tinta da
        // linha), não --interactive-rgb.
        "data-[highlighted]:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
        itemFocusRing,
        // Selecionada: fundo --selected + bloco de tinta escura (é o azul com
        // texto branco do UIKIT).
        "data-[state=checked]:bg-[var(--selected)]",
        inkDarkTokensWhenChecked,
        "data-[disabled]:cursor-not-allowed data-[disabled]:[opacity:var(--disabled)]",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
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
      className={cn("h-0 [border-bottom:var(--select-divider)]", className)}
      {...props}
    />
  )
}

// Os botões de rolagem não fazem parte do `.br-select` (o painel do DS rola
// nativamente, com a barra estilizada acima) — ficam exportados para quem
// compõe um painel próprio.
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
