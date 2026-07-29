// Avatar — shadcn-govbr · geração 1
// Estende o Avatar do shadcn/ui (Radix + data-slot) com a anatomia do Design
// System gov.br (.br-avatar). Extraído do core.css, não da documentação; estilo
// lastreado em token do @govbr-ds/core. O avatar é icon-agnóstico: o fallback
// aceita iniciais (padrão) ou um ícone passado pelo consumidor — por isso NÃO
// declara o Font Awesome como dependência. Ver CHANGELOG.md (item "avatar").
"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Diâmetros do DS: small = 40px (--spacing-scale-5x). medium (100px) e large
// (160px) NÃO possuem token semântico no @govbr-ds/core — são literais definidos
// no próprio componente do DS; transcritos aqui verbatim (fidelidade ao DS).
const avatarVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
    "rounded-full align-middle uppercase",
    "bg-[var(--blue-10)] text-[var(--blue-warm-20)] [font-weight:var(--font-weight-bold)]",
  ].join(" "),
  {
    variants: {
      size: {
        small:
          "size-[var(--spacing-scale-5x)] [font-size:var(--font-size-scale-up-03)]",
        medium: "size-[100px] [font-size:var(--font-size-scale-up-07)]",
        large: "size-[160px] [font-size:var(--font-size-scale-up-11)]",
      },
    },
    defaultVariants: {
      // O DS trata "small" como o tamanho padrão do avatar.
      size: "small",
    },
  }
)

function Avatar({
  className,
  size,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(avatarVariants({ size, className }))}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      // Herda cor de fundo, texto e caixa-alta do Root (.content do DS).
      className={cn(
        "flex size-full items-center justify-center rounded-full",
        // Ícone (Font Awesome) opcional no fallback é dimensionado por 1em.
        "[&_.svg-inline--fa]:size-[0.6em]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, avatarVariants }
