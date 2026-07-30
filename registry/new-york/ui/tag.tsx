// Tag — shadcn-govbr · geração 2 (alinhada ao UIKIT do Figma)
// Etiqueta/chip do Design System gov.br (`.br-tag`). Anatomia, tipos e estados
// conferidos no UIKIT (nó 75:1228 — `type=text|interactive|status|score|icon` ×
// `state=default|hover|selected|pressed|disabled|dragged`) e no
// node_modules/@govbr-ds/core/dist/components/tag/tag.css + examples.html.
//
// A raiz SERVE os tokens do DS (`--tag-small/-medium/-large`, `--tag-size`,
// `--tag-background`, `--tag-color`, `--tag-radius`, `--tag-padding-x`,
// `--tag-border-*`, `--tag-font-size`) e as partes apenas consomem — trocar a
// tinta de uma etiqueta é redefinir `--tag-background`, que é o mesmo gancho que
// o core declara em `.br-tag.support-01 { --tag-background: … }`.
//
// Cada custom property é declarada em UM único grupo de classes (o do tipo ou o
// da ênfase, nunca nos dois), porque classes de propriedade arbitrária têm a
// mesma especificidade e a ordem de aplicação seria a da folha gerada, não a da
// string. Ver CHANGELOG.md (item "tag").
"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/new-york/ui/button"

const tagVariants = cva(
  [
    "inline-flex items-center justify-center align-middle m-0",
    "gap-[var(--spacing-scale-base)]",
    "[font-size:var(--tag-font-size)] [font-weight:var(--font-weight-medium)]",
    // Densidade do DS: `min-height` (e `min-width` nos tipos redondos) saem do
    // `--tag-size`, que o tamanho aponta para `--tag-small|-medium|-large`.
    "min-h-[var(--tag-size)] min-w-[var(--tag-min-width)]",
    "px-[var(--tag-padding-x)] rounded-[var(--tag-radius)]",
    // Longhands: o shorthand `[border:…]` não é resolvido pelo tailwind-merge.
    "[border-width:var(--tag-border-width)] [border-style:solid]",
    "[border-color:var(--tag-border-color)]",
    // `--tag-background`/`--tag-color` são o gancho de ênfase (vazio por
    // padrão); o valor do tipo entra como fallback.
    "[background-color:var(--tag-background,var(--tag-surface))]",
    "text-[var(--tag-color,var(--tag-ink))]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        // `.br-tag` — etiqueta de texto (UIKIT `type=text`).
        default: [
          "[--tag-small:var(--spacing-scale-2xh)]",
          "[--tag-medium:var(--spacing-scale-3xh)]",
          "[--tag-large:var(--spacing-scale-4xh)]",
          "[--tag-surface:var(--background-dark)] [--tag-ink:var(--color-dark)]",
          "[--tag-radius:var(--surface-rounder-sm)]",
          "[--tag-font-size:var(--font-size-scale-up-01)]",
          "[--tag-padding-x:var(--spacing-scale-base)]",
          "[--tag-min-width:0px]",
          "[--tag-border-width:0px] [--tag-border-color:transparent]",
        ].join(" "),
        // `.br-tag.interaction` — etiqueta dispensável (UIKIT `type=interactive`).
        interactive: [
          "[--tag-small:var(--spacing-scale-4x)]",
          "[--tag-medium:var(--spacing-scale-5x)]",
          "[--tag-large:var(--spacing-scale-5xh)]",
          "[--tag-surface:var(--interactive)] [--tag-ink:var(--color-dark)]",
          "[--tag-radius:var(--surface-rounder-sm)]",
          "[--tag-font-size:var(--font-size-scale-up-01)]",
          "[--tag-padding-x:var(--spacing-scale-base)]",
          "[--tag-min-width:0px]",
          "[--tag-border-width:0px] [--tag-border-color:transparent]",
          // `.br-tag.interaction:hover .br-button`: quem acende é o botão de
          // remover (o único controle da etiqueta), não o corpo dela.
          "[&:hover_[data-slot=tag-remove]]:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--hover-dark)),rgba(var(--color-dark-rgb),var(--hover-dark)))]",
          "[&:active_[data-slot=tag-remove]]:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--pressed-dark)),rgba(var(--color-dark-rgb),var(--pressed-dark)))]",
        ].join(" "),
        // `.br-tag.count` — contagem (UIKIT `type=score`).
        count: [
          "[--tag-small:var(--spacing-scale-2xh)]",
          "[--tag-medium:var(--spacing-scale-3x)]",
          "[--tag-large:var(--spacing-scale-3xh)]",
          "[--tag-surface:var(--background-dark)] [--tag-ink:var(--color-dark)]",
          "[--tag-radius:var(--surface-rounder-pill)]",
          "[--tag-font-size:var(--font-size-scale-base)]",
          "[--tag-padding-x:var(--spacing-scale-base)]",
          "[--tag-min-width:var(--tag-size)]",
          "[--tag-border-width:var(--surface-width-sm)]",
          "[--tag-border-color:var(--background-light)]",
        ].join(" "),
        // `.br-tag.status` — bolinha de status (UIKIT `type=status`): decorativa,
        // sem conteúdo visível; o rótulo vem por `srLabel` ou ao lado.
        status: [
          "[--tag-small:var(--spacing-scale-baseh)]",
          "[--tag-medium:var(--spacing-scale-2x)]",
          "[--tag-large:var(--spacing-scale-3x)]",
          "[--tag-surface:var(--background-dark)] [--tag-ink:var(--color-dark)]",
          "[--tag-radius:var(--surface-rounder-pill)]",
          "[--tag-font-size:var(--font-size-scale-base)]",
          "[--tag-padding-x:0px]",
          "[--tag-min-width:var(--tag-size)]",
          "[--tag-border-width:var(--surface-width-sm)]",
          "[--tag-border-color:var(--background-light)]",
        ].join(" "),
        // `.br-tag.icon` — etiqueta redonda só com ícone (UIKIT `type=icon`).
        icon: [
          "[--tag-small:var(--spacing-scale-3xh)]",
          "[--tag-medium:var(--spacing-scale-4x)]",
          "[--tag-large:var(--spacing-scale-5xh)]",
          "[--tag-surface:var(--background-dark)] [--tag-ink:var(--color-dark)]",
          "[--tag-radius:var(--surface-rounder-pill)]",
          "[--tag-font-size:var(--icon-size-base)]",
          "[--tag-padding-x:0px]",
          "[--tag-min-width:var(--tag-size)]",
          "[--tag-border-width:0px] [--tag-border-color:transparent]",
        ].join(" "),
      },
      size: {
        small: "[--tag-size:var(--tag-small)]",
        medium: "[--tag-size:var(--tag-medium)]",
        large: "[--tag-size:var(--tag-large)]",
      },
      // `.br-tag.success|.danger|.warning|.info`: só repinta o gancho de ênfase.
      emphasis: {
        success:
          "[--tag-background:var(--success)] [--tag-color:var(--color-dark)]",
        danger:
          "[--tag-background:var(--danger)] [--tag-color:var(--color-dark)]",
        warning:
          "[--tag-background:var(--warning)] [--tag-color:var(--color-light)]",
        info: "[--tag-background:var(--info)] [--tag-color:var(--color-dark)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "medium",
    },
  }
)

type TagProps = Omit<React.ComponentProps<"span">, "children"> &
  VariantProps<typeof tagVariants> & {
    /** Ícone decorativo à esquerda do rótulo (recebe `aria-hidden`). */
    icon?: React.ReactNode
    /**
     * Nome acessível das etiquetas sem texto legível (status/contagem/ícone):
     * o conteúdo visível passa a `aria-hidden` e este texto é o que é lido —
     * como o `title` dos exemplos do core.
     */
    srLabel?: string
    /** Se informado, exibe o botão de remover (`.br-tag.interaction`). */
    onRemove?: () => void
    /** Nome acessível do botão de remover. */
    removeLabel?: string
    /** `state=disabled` do UIKIT: esmaece a etiqueta e bloqueia o dispensador. */
    disabled?: boolean
    children?: React.ReactNode
  }

function Tag({
  className,
  variant,
  size,
  emphasis,
  icon,
  srLabel,
  onRemove,
  removeLabel = "Remover",
  disabled,
  children,
  ...props
}: TagProps) {
  return (
    <span
      data-slot="tag"
      data-variant={variant ?? "default"}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        tagVariants({ variant, size, emphasis }),
        disabled && "[opacity:var(--disabled)]",
        className
      )}
      {...props}
    >
      {icon != null && (
        <span
          data-slot="tag-icon"
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center"
        >
          {icon}
        </span>
      )}
      {children != null &&
        (srLabel ? <span aria-hidden="true">{children}</span> : children)}
      {srLabel && <span className="sr-only">{srLabel}</span>}
      {onRemove && (
        // O core desenha o dispensador como `.br-button` circular dentro da
        // etiqueta — então aqui é o Button do registry, não um botão à parte.
        <Button
          data-slot="tag-remove"
          type="button"
          variant="primary"
          circle
          aria-label={removeLabel}
          onClick={onRemove}
          disabled={disabled}
          className={cn(
            // `--button-size` do `.br-tag.interaction .br-button`: 28px.
            "size-[var(--spacing-scale-3xh)] shrink-0",
            // Foco sobre fundo azul: o core troca `--focus` pelo dourado claro.
            "[--focus-color:var(--focus-color-dark)]"
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            aria-hidden="true"
            className="size-[var(--icon-size-sm)]"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Button>
      )}
    </span>
  )
}

type TagSelectProps = Omit<
  React.ComponentProps<"input">,
  "size" | "type" | "children"
> & {
  /** Densidade do DS (`.br-tag.small|.medium|.large`). Padrão: `medium`. */
  size?: "small" | "medium" | "large"
  /** `checkbox` (seleção múltipla) ou `radio` (seleção única). */
  type?: "checkbox" | "radio"
  /** Ícone decorativo à esquerda do rótulo (recebe `aria-hidden`). */
  icon?: React.ReactNode
  /** Classes do rótulo — a superfície visível da etiqueta. */
  labelClassName?: string
  children?: React.ReactNode
}

/**
 * `.br-tag.interaction-select` — etiqueta selecionável (UIKIT `state=selected`).
 * A superfície inteira é o controle: é um `input` (checkbox/radio) fora da
 * vista com um `label` estilizado, então continua operável por teclado e
 * anunciada com o papel certo.
 */
function TagSelect({
  className,
  labelClassName,
  size = "medium",
  type = "checkbox",
  icon,
  id,
  checked,
  defaultChecked,
  disabled,
  children,
  ...props
}: TagSelectProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const [selecionado, setSelecionado] = React.useState(
    checked ?? defaultChecked ?? false
  )
  const estaSelecionado = checked ?? selecionado

  return (
    <span
      data-slot="tag-select"
      data-selected={estaSelecionado ? "" : undefined}
      // `.br-tag.interaction-select`: a raiz não pinta nada — quem carrega a
      // superfície é o rótulo.
      className={cn("inline-flex items-center bg-transparent p-0", className)}
    >
      <input
        id={inputId}
        type={type}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        // `sr-only` (e não `display:none`) mantém o controle na ordem de foco.
        className="peer sr-only"
        {...props}
        onChange={(event) => {
          setSelecionado(event.currentTarget.checked)
          props.onChange?.(event)
        }}
      />
      <label
        htmlFor={inputId}
        className={cn(
          tagVariants({ variant: "interactive", size }),
          "cursor-pointer",
          "transition-[background-color,background-image] [transition-duration:var(--duration-fast)]",
          // Hover/pressed do `.br-tag.interaction-select label`: sobreposição
          // branca sobre o azul, nas opacidades "dark" do DS.
          "hover:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--hover-dark)),rgba(var(--color-dark-rgb),var(--hover-dark)))]",
          "active:[background-image:linear-gradient(rgba(var(--color-dark-rgb),var(--pressed-dark)),rgba(var(--color-dark-rgb),var(--pressed-dark)))]",
          // `.selected`: troca a tinta pelo `--selected` do DS.
          "peer-checked:[--tag-background:var(--selected)]",
          // Foco visível: outline tracejado do DS, vindo do input.
          "peer-focus-visible:outline peer-focus-visible:[outline-style:var(--focus-style)]",
          "peer-focus-visible:[outline-width:var(--focus-width)]",
          "peer-focus-visible:[outline-offset:var(--focus-offset)]",
          "peer-focus-visible:[outline-color:var(--focus-color-dark)]",
          "peer-disabled:cursor-not-allowed peer-disabled:[opacity:var(--disabled)]",
          labelClassName
        )}
      >
        {icon != null && (
          <span
            data-slot="tag-select-icon"
            aria-hidden="true"
            className="inline-flex shrink-0 items-center justify-center"
          >
            {icon}
          </span>
        )}
        {children}
        {estaSelecionado && (
          // O core desenha o "check" num `::after`; aqui é um elemento (mesmo
          // desenho, e sem pseudo-elemento não estilizável pelo consumidor).
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-[var(--icon-size-sm)]"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </label>
    </span>
  )
}

export { Tag, TagSelect, tagVariants }
