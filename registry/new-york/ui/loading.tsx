// Loading — shadcn-govbr · geração 1
// Indicador de carregamento do Design System gov.br (.br-loading). Extraído do
// core.css; estilo lastreado em token. Dois modos: indeterminado (anel girando,
// tamanhos sm/md — mesma técnica do spinner do Button) e determinado (progresso
// circular com porcentagem). O DS desenha o determinado com um hack CSS de ~100
// regras; aqui ele é reinterpretado com SVG (mesmo visual, acessível via
// role="progressbar"). Sem ícone → sem Font Awesome. Ver CHANGELOG (item "loading").
import * as React from "react"

import { cn } from "@/lib/utils"

type LoadingBaseProps = {
  /** Rótulo acessível do estado de carregamento. */
  label?: string
}

type LoadingProps = React.ComponentProps<"div"> &
  LoadingBaseProps & {
    /** Tamanho do spinner indeterminado. */
    size?: "sm" | "md"
    /** 0–100 ativa o modo determinado (progresso circular com %). */
    value?: number
  }

// Diâmetros do DS (component-local, sem token semântico): sm 24px
// (--spacing-scale-3x), md 44px; progresso determinado 84px.
function Loading({
  className,
  size = "sm",
  value,
  label = "Carregando",
  ...props
}: LoadingProps) {
  // Modo determinado: progresso circular com porcentagem.
  if (value != null) {
    const clamped = Math.max(0, Math.min(100, value))
    const diameter = 84
    const stroke = 5
    const r = (diameter - stroke) / 2
    const circumference = 2 * Math.PI * r
    const offset = circumference * (1 - clamped / 100)
    return (
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className={cn(
          "relative inline-grid place-items-center",
          "text-[var(--interactive)] [font-size:var(--font-size-scale-up-02)] [font-weight:var(--font-weight-semi-bold)]",
          className
        )}
        style={{ width: diameter, height: diameter }}
        {...props}
      >
        <svg
          className="absolute inset-0 -rotate-90"
          width={diameter}
          height={diameter}
          viewBox={`0 0 ${diameter} ${diameter}`}
          aria-hidden="true"
        >
          <circle
            cx={diameter / 2}
            cy={diameter / 2}
            r={r}
            fill="none"
            stroke="var(--border-color)"
            strokeWidth={stroke}
          />
          <circle
            cx={diameter / 2}
            cy={diameter / 2}
            r={r}
            fill="none"
            stroke="var(--interactive)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span>{clamped}%</span>
      </div>
    )
  }

  // Modo indeterminado: anel girando.
  const dim = size === "md" ? 44 : "var(--spacing-scale-3x)"
  const borderWidth = size === "md" ? "4px" : "var(--surface-width-md)"
  return (
    <div
      role="status"
      aria-label={label}
      className={cn("inline-block", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="block animate-spin rounded-full border-[var(--interactive)] border-r-transparent"
        style={{ width: dim, height: dim, borderWidth }}
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}

export { Loading }
