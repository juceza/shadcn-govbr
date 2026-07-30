// Switch — shadcn-govbr · geração 2
// Estende o Switch do shadcn/ui (Radix) com a anatomia do Design System gov.br
// (.br-switch). Extraído do core.css e conferido contra o UIKIT no Figma
// (nó 78:1250 — as oito combinações de ligado/desligado × default/hover/pressed/
// disabled); estilo lastreado em token. A trilha permanece clara com borda; o
// thumb desliza e muda de cor (--off cinza → --on azul) — fiel ao DS (a trilha
// não é preenchida). A raiz serve os tokens do DS (--switch-height/-width/
// -toggle-size/-icon-size) e as partes apenas consomem.
// A marca ✓/✗ dentro do thumb (prop `icon`) é desenhada como SVG inline — o DS a
// desenha com Font Awesome, mas aqui NÃO declaramos Font Awesome.
// O rótulo é composto à parte (item `label`); o texto de estado
// (Ligado/Desligado) é o `SwitchStatus` (o `.switch-data` do DS).
// Ver CHANGELOG.md (item "switch").
"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const switchVariants = cva(
  [
    // A raiz serve os tokens locais do DS — o `.br-switch` faz o mesmo: são
    // medidas component-local, sem token semântico correspondente.
    "[--switch-height-small:24px] [--switch-height-medium:30px] [--switch-height-large:36px]",
    "[--switch-width-small:40px] [--switch-width-medium:52px] [--switch-width-large:64px]",
    "[--switch-toggle-small:16px] [--switch-toggle-medium:22px] [--switch-toggle-large:28px]",
    "[--switch-icon-small:var(--icon-size-xs)] [--switch-icon-medium:var(--icon-size-sm)] [--switch-icon-large:var(--icon-size-base)]",
    "peer relative inline-flex shrink-0 items-center rounded-full cursor-pointer",
    "h-[var(--switch-height)] w-[var(--switch-width)]",
    // O DS mede a folga de 4px a partir da borda externa da trilha; como a
    // borda entra no box-sizing, o recuo desconta a espessura dela.
    "px-[calc(var(--spacing-scale-half)-var(--surface-width-sm))]",
    "bg-[var(--background-light)]",
    "border-solid [border-width:var(--surface-width-sm)] [border-color:var(--border-color)]",
    "transition-colors [transition-duration:var(--duration-fast)]",
    // Hover/pressed: o DS sobrepõe um gradiente na trilha usando a cor do
    // estado — --off-rgb quando desligado, --on-rgb quando ligado.
    "[--switch-state-rgb:var(--off-rgb)] data-[state=checked]:[--switch-state-rgb:var(--on-rgb)]",
    "[&:not(:disabled):hover]:[background-image:linear-gradient(rgba(var(--switch-state-rgb),var(--hover)),rgba(var(--switch-state-rgb),var(--hover)))]",
    "[&:not(:disabled):active]:[background-image:linear-gradient(rgba(var(--switch-state-rgb),var(--pressed)),rgba(var(--switch-state-rgb),var(--pressed)))]",
    // Foco: o DS troca a borda para --focus e desenha o anel por box-shadow
    // (não é o outline tracejado que o checkbox usa).
    "outline-none",
    "focus-visible:[border-color:var(--focus)]",
    "focus-visible:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus)]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  ].join(" "),
  {
    variants: {
      size: {
        small: [
          "[--switch-height:var(--switch-height-small)]",
          "[--switch-width:var(--switch-width-small)]",
          "[--switch-toggle-size:var(--switch-toggle-small)]",
          "[--switch-icon-size:var(--switch-icon-small)]",
        ].join(" "),
        medium: [
          "[--switch-height:var(--switch-height-medium)]",
          "[--switch-width:var(--switch-width-medium)]",
          "[--switch-toggle-size:var(--switch-toggle-medium)]",
          "[--switch-icon-size:var(--switch-icon-medium)]",
        ].join(" "),
        large: [
          "[--switch-height:var(--switch-height-large)]",
          "[--switch-width:var(--switch-width-large)]",
          "[--switch-toggle-size:var(--switch-toggle-large)]",
          "[--switch-icon-size:var(--switch-icon-large)]",
        ].join(" "),
      },
    },
    defaultVariants: { size: "medium" },
  }
)

const switchThumbVariants = cva(
  [
    "group pointer-events-none flex items-center justify-center rounded-full",
    "size-[var(--switch-toggle-size)]",
    "bg-[var(--off)] data-[state=checked]:bg-[var(--on)]",
    "transition-transform [transition-duration:var(--duration-fast)] ease-in-out",
    "data-[state=unchecked]:translate-x-0",
    // Curso do thumb: largura da trilha menos o thumb menos as duas folgas.
    "data-[state=checked]:translate-x-[calc(var(--switch-width)-var(--switch-toggle-size)-2*var(--spacing-scale-half))]",
  ].join(" ")
)

function Switch({
  className,
  size,
  icon = false,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> &
  VariantProps<typeof switchVariants> & {
    /**
     * `.br-switch.icon` do DS: desenha ✓ (ligado) / ✗ (desligado) dentro do
     * thumb. O UIKIT mostra a marca sempre; o core exige a classe — seguimos o
     * core e deixamos a marca opcional. Ver CHANGELOG.md.
     */
    icon?: boolean
  }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(switchVariants({ size, className }))}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(switchThumbVariants())}
      >
        {icon ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-[var(--switch-icon-size)] text-[var(--color-dark)]"
          >
            {/* ✓ quando ligado, ✗ quando desligado (decorativo) */}
            <path
              d="M5 12.5l5 5L19 7"
              className="hidden group-data-[state=checked]:block"
            />
            <path
              d="M6 6l12 12M18 6L6 18"
              className="hidden group-data-[state=unchecked]:block"
            />
          </svg>
        ) : null}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

/**
 * `.switch-data` do DS: o texto que acompanha o interruptor e anuncia
 * visualmente o estado (Ligado/Desligado). Precisa ser irmão posterior do
 * `Switch` — lê o estado pelo `peer` do Radix, sem estado próprio.
 */
function SwitchStatus({
  className,
  enabled = "Ligado",
  disabled = "Desligado",
  inverted = false,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** Texto exibido quando ligado. */
  enabled?: string
  /** Texto exibido quando desligado. */
  disabled?: string
  /** `.br-switch.inverted` do DS: texto em --color-dark (fundo escuro). */
  inverted?: boolean
}) {
  return (
    <span
      data-slot="switch-status"
      className={cn(
        "self-center ml-[var(--spacing-scale-base)]",
        "[font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-regular)]",
        "text-[var(--color)]",
        inverted && "[--color:var(--color-dark)]",
        // Só o texto do estado corrente aparece; o outro fica fora do fluxo e
        // fora da árvore de acessibilidade.
        "[&>[data-switch-state]]:hidden",
        "peer-data-[state=checked]:[&>[data-switch-state=on]]:inline",
        "peer-data-[state=unchecked]:[&>[data-switch-state=off]]:inline",
        className
      )}
      {...props}
    >
      <span data-switch-state="on">{enabled}</span>
      <span data-switch-state="off">{disabled}</span>
    </span>
  )
}

export { Switch, SwitchStatus, switchVariants }
