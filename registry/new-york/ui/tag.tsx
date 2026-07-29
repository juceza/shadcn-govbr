// Tag — shadcn-govbr · geração 1
// Etiqueta/chip do Design System gov.br (.br-tag). Extraído do core.css; estilo
// lastreado em token. Variantes: default (cinza), interactive (azul, removível) e
// count (badge numérico arredondado). Tamanhos small/medium/large. O botão de
// remover usa um "x" em SVG inline (sem Font Awesome); ícones de conteúdo vêm por
// children. Ver CHANGELOG.md (item "tag").
"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const tagVariants = cva(
  [
    "inline-flex items-center justify-center align-middle m-0",
    "[font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-medium)]",
    "px-[var(--spacing-scale-baseh)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-[var(--background-dark)] text-[var(--color-dark)] rounded-[var(--surface-rounder-sm)]",
        interactive:
          "bg-[var(--interactive)] text-[var(--color-dark)] rounded-[var(--surface-rounder-sm)]",
        count:
          "bg-[var(--background-dark)] text-[var(--color-dark)] rounded-full [border:var(--surface-width-sm)_solid_var(--background-light)]",
      },
      size: {
        small: "min-h-[var(--spacing-scale-2xh)]",
        medium: "min-h-[var(--spacing-scale-3xh)]",
        large: "min-h-[var(--spacing-scale-4xh)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "medium",
    },
  }
)

type TagProps = React.ComponentProps<"span"> &
  VariantProps<typeof tagVariants> & {
    /** Se informado, exibe um botão de remover (etiqueta dispensável). */
    onRemove?: () => void
    removeLabel?: string
  }

function Tag({
  className,
  variant,
  size,
  onRemove,
  removeLabel = "Remover",
  children,
  ...props
}: TagProps) {
  return (
    <span
      data-slot="tag"
      className={cn(
        tagVariants({ variant, size }),
        "[&>.svg-inline--fa:first-child]:mr-[var(--spacing-scale-baseh)]",
        className
      )}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          className={cn(
            "ml-[var(--spacing-scale-baseh)] inline-flex size-[1.25em] shrink-0 items-center justify-center",
            "rounded-full border-0 bg-[var(--interactive-light)] text-[var(--color-dark)] cursor-pointer",
            "transition-[background-image] [transition-duration:var(--duration-fast)]",
            "hover:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--hover)),rgba(var(--color-dark-rgb),var(--hover)))]",
            "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
            "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
            "focus-visible:[outline-color:var(--focus-color)]"
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            aria-hidden="true"
            className="size-[0.7em]"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </span>
  )
}

export { Tag, tagVariants }
