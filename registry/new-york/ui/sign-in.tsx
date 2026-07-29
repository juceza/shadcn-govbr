// Sign In — shadcn-govbr · geração 1
// Botão de login do Design System gov.br (.br-sign-in / .br-button.sign-in).
// Extraído do core.css; estilo lastreado em token. É um botão especializado
// (transparente, cor interativa, pill, semibold) para a ação "Entrar", com um
// slot de ícone/marca (children). Icon-agnóstico → não declara Font Awesome.
// Ver CHANGELOG.md (item "sign-in").
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const signInVariants = cva(
  [
    "relative inline-flex items-center justify-center overflow-hidden align-middle",
    "whitespace-nowrap cursor-pointer select-none border-0 bg-transparent",
    "rounded-[var(--surface-rounder-pill)]",
    "text-[var(--interactive)] [font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-semi-bold)]",
    "px-[var(--spacing-scale-3x)] gap-[var(--spacing-scale-base)]",
    "transition-[background-image] [transition-duration:var(--duration-fast)]",
    // Hover por sobreposição (rgba de --interactive-rgb)
    "enabled:hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
    // Foco visível: outline tracejado dourado
    "outline-none",
    "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
    "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
    "focus-visible:[outline-color:var(--focus-color)]",
    // Desabilitado
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_.svg-inline--fa]:pointer-events-none",
  ].join(" "),
  {
    variants: {
      size: {
        xsmall: "h-[var(--spacing-scale-3x)]",
        small: "h-[var(--spacing-scale-4x)]",
        medium: "h-[var(--spacing-scale-5x)]",
        large: "h-[var(--spacing-scale-6x)]",
      },
      block: { true: "w-full" },
    },
    defaultVariants: {
      size: "medium",
    },
  }
)

type SignInProps = React.ComponentProps<"button"> &
  VariantProps<typeof signInVariants> & {
    asChild?: boolean
  }

function SignIn({
  className,
  size,
  block,
  asChild = false,
  children,
  ...props
}: SignInProps) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      data-slot="sign-in"
      className={cn(signInVariants({ size, block, className }))}
      {...(asChild ? {} : { type: "button" })}
      {...props}
    >
      {children}
    </Comp>
  )
}

export { SignIn, signInVariants }
