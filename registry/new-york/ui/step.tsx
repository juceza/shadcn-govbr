// Step — shadcn-govbr · geração 1
// Indicador de etapas (stepper) do Design System gov.br (.br-step). Extraído do
// core.css; estilo lastreado em token. Cada etapa mostra um círculo numerado; a
// etapa atual fica preenchida com --active, as concluídas com --interactive e as
// futuras apenas com borda. Linha conectora entre os círculos. O DS mantém
// números (não usa ícone) → sem Font Awesome. Ver CHANGELOG.md (item "step").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type StepsContextValue = {
  currentStep: number
  orientation: "horizontal" | "vertical"
  size: "small" | "medium" | "large"
}

const StepsContext = React.createContext<StepsContextValue | null>(null)

function useSteps() {
  const ctx = React.useContext(StepsContext)
  if (!ctx) throw new Error("Step deve ser usado dentro de <Steps />")
  return ctx
}

const sizeToken = {
  small: "var(--spacing-scale-4x)",
  medium: "var(--spacing-scale-5x)",
  large: "var(--spacing-scale-6x)",
} as const

type StepsProps = React.ComponentProps<"ol"> & {
  /** Índice (0-based) da etapa atual. */
  currentStep?: number
  orientation?: "horizontal" | "vertical"
  size?: "small" | "medium" | "large"
  label?: string
}

function Steps({
  className,
  currentStep = 0,
  orientation = "horizontal",
  size = "medium",
  label = "Progresso",
  children,
  ...props
}: StepsProps) {
  const items = React.Children.toArray(children)
  return (
    <StepsContext.Provider value={{ currentStep, orientation, size }}>
      <ol
        data-slot="steps"
        data-orientation={orientation}
        aria-label={label}
        className={cn(
          "m-0 flex list-none p-[var(--spacing-scale-base)]",
          orientation === "vertical" ? "flex-col" : "flex-row",
          className
        )}
        {...props}
      >
        {items.map((child, index) =>
          React.isValidElement(child)
            ? React.cloneElement(child as React.ReactElement<StepProps>, {
                index,
                isLast: index === items.length - 1,
              })
            : child
        )}
      </ol>
    </StepsContext.Provider>
  )
}

// Omite o onSelect do DOM: aqui ele recebe o índice da etapa, não um evento.
type StepProps = Omit<React.ComponentProps<"li">, "onSelect"> & {
  index?: number
  isLast?: boolean
  /** Torna o marcador clicável (navegação entre etapas). */
  onSelect?: (index: number) => void
}

function Step({
  className,
  index = 0,
  isLast = false,
  onSelect,
  children,
  ...props
}: StepProps) {
  const { currentStep, orientation, size } = useSteps()
  const state =
    index < currentStep ? "completed" : index === currentStep ? "active" : "upcoming"
  const dim = sizeToken[size]
  const isHorizontal = orientation === "horizontal"

  const marker = (
    <span
      data-slot="step-marker"
      aria-hidden="true"
      className={cn(
        "relative z-[2] inline-flex items-center justify-center rounded-full",
        "[font-size:var(--font-size-scale-up-03)] [font-weight:var(--font-weight-medium)]",
        "[border:var(--surface-width-sm)_solid_var(--interactive)]",
        "transition-colors [transition-duration:var(--duration-fast)]",
        state === "upcoming" && "bg-[var(--background)] text-[var(--interactive)]",
        state === "completed" &&
          "bg-[var(--interactive)] [border-color:var(--interactive)] text-[var(--background)]",
        state === "active" &&
          "bg-[var(--active)] [border-color:var(--active)] text-[var(--background)]"
      )}
      style={{ width: dim, height: dim }}
    >
      {index + 1}
    </span>
  )

  return (
    <li
      data-slot="step"
      data-state={state}
      aria-current={state === "active" ? "step" : undefined}
      className={cn(
        "relative flex flex-1 items-center",
        isHorizontal ? "flex-col text-center" : "flex-row gap-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    >
      {/* Linha conectora até a próxima etapa */}
      {!isLast && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute z-[1] bg-[var(--interactive)]",
            isHorizontal
              ? "left-1/2 top-[calc(var(--step-dim)/2)] h-[var(--surface-width-sm)] w-full"
              : "left-[calc(var(--step-dim)/2)] top-1/2 h-full w-[var(--surface-width-sm)]"
          )}
          style={{ ["--step-dim" as string]: dim }}
        />
      )}
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(index)}
          className={cn(
            "cursor-pointer border-0 bg-transparent p-0 outline-none",
            "rounded-full",
            "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
            "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
            "focus-visible:[outline-color:var(--focus-color)]"
          )}
          aria-label={`Etapa ${index + 1}`}
        >
          {marker}
        </button>
      ) : (
        marker
      )}
      {children != null && (
        <span
          data-slot="step-label"
          className={cn(
            "text-[var(--color)]",
            isHorizontal
              ? "mt-[var(--spacing-scale-base)]"
              : ""
          )}
        >
          {children}
        </span>
      )}
    </li>
  )
}

export { Steps, Step }
