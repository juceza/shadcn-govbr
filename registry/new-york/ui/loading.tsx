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

// Bloco de tokens do .br-loading. O componente serve os valores e as partes
// apenas os consomem — inclusive a camada e o `position: relative` da raiz.
const loadingTokens = [
  "[--loading-diameter:84px]",
  "[--loading-stroke:5px]",
  "[--loading-indetermined-color:var(--interactive)]",
  "[--loading-indetermined-diameter-sm:24px]",
  "[--loading-indetermined-diameter-md:44px]",
  "relative z-[var(--z-index-layer-4)]",
].join(" ")

// O SVG do progresso precisa dos números para calcular a circunferência, então
// eles espelham --loading-diameter e --loading-stroke declarados acima.
const DIAMETER = 84
const STROKE = 5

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
    const diameter = DIAMETER
    const stroke = STROKE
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
          loadingTokens,
          "inline-grid place-items-center",
          "size-[var(--loading-diameter)]",
          "text-[var(--interactive)] [font-size:var(--font-size-scale-up-02)] [font-weight:var(--font-weight-semi-bold)]",
          className
        )}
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

  // Modo indeterminado: anel girando. --loading-size vem do diâmetro da
  // densidade escolhida, e a espessura é a do DS (2px no sm, 4px no md).
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        loadingTokens,
        "inline-block",
        size === "md"
          ? "[--loading-size:var(--loading-indetermined-diameter-md)]"
          : "[--loading-size:var(--loading-indetermined-diameter-sm)]",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "block rounded-full",
          "size-[var(--loading-size)]",
          "border-[var(--loading-indetermined-color)] border-r-transparent",
          size === "md" ? "border-4" : "border-2",
          // Uma volta a cada 1,3s, como o `spinAround` do DS (o `animate-spin` do
          // Tailwind gira em 1s).
          "animate-spin [animation-duration:1.3s] [animation-timing-function:linear]"
        )}
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}

export { Loading }
