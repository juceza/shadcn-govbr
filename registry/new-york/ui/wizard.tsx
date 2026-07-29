// Wizard — shadcn-govbr · geração 1
// Fluxo multi-etapas do Design System gov.br (.br-wizard). Extraído do core.css;
// estilo lastreado em token. Combina um indicador de progresso (marcadores
// numerados: ativa = --active, concluídas = --interactive, futuras = borda), os
// painéis (apenas o ativo é exibido) e a navegação (Voltar/Avançar/Concluir).
// Números e botões de texto → sem Font Awesome. Ver CHANGELOG.md (item "wizard").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type WizardContextValue = {
  steps: string[]
  current: number
  setCurrent: (index: number) => void
  onFinish?: () => void
}

const WizardContext = React.createContext<WizardContextValue | null>(null)

function useWizard() {
  const ctx = React.useContext(WizardContext)
  if (!ctx) throw new Error("Os subcomponentes devem ser usados dentro de <Wizard />")
  return ctx
}

type WizardProps = React.ComponentProps<"div"> & {
  steps: string[]
  /** Etapa controlada (0-based). */
  step?: number
  defaultStep?: number
  onStepChange?: (index: number) => void
  onFinish?: () => void
}

function Wizard({
  className,
  steps,
  step,
  defaultStep = 0,
  onStepChange,
  onFinish,
  children,
  ...props
}: WizardProps) {
  const [internal, setInternal] = React.useState(defaultStep)
  const current = step ?? internal
  const setCurrent = React.useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(steps.length - 1, index))
      if (step === undefined) setInternal(clamped)
      onStepChange?.(clamped)
    },
    [step, steps.length, onStepChange]
  )

  return (
    <WizardContext.Provider value={{ steps, current, setCurrent, onFinish }}>
      <div
        data-slot="wizard"
        className={cn(
          "flex flex-col min-h-[300px] mb-[var(--spacing-scale-4x)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </WizardContext.Provider>
  )
}

function WizardProgress({ className, ...props }: React.ComponentProps<"ol">) {
  const { steps, current, setCurrent } = useWizard()
  return (
    <ol
      data-slot="wizard-progress"
      aria-label="Progresso"
      className={cn(
        "m-0 grid list-none p-[var(--spacing-scale-2x)]",
        "grid-cols-[repeat(auto-fit,minmax(0,1fr))]",
        "bg-[var(--background-alternative)]",
        className
      )}
      {...props}
    >
      {steps.map((label, index) => {
        const state =
          index < current ? "completed" : index === current ? "active" : "upcoming"
        return (
          <li
            key={index}
            data-state={state}
            aria-current={state === "active" ? "step" : undefined}
            className="relative flex flex-col items-center text-center gap-[var(--spacing-scale-base)]"
          >
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-[calc(var(--spacing-scale-5x)/2)] z-[1] h-[var(--surface-width-sm)] w-full bg-[var(--interactive)]"
              />
            )}
            <button
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Etapa ${index + 1}: ${label}`}
              className={cn(
                "relative z-[2] inline-flex size-[var(--spacing-scale-5x)] items-center justify-center rounded-full cursor-pointer",
                "[font-size:var(--font-size-scale-up-03)] [font-weight:var(--font-weight-medium)]",
                "[border:var(--surface-width-sm)_solid_var(--interactive)]",
                "transition-colors [transition-duration:var(--duration-fast)]",
                "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
                "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
                "focus-visible:[outline-color:var(--focus-color)]",
                state === "upcoming" && "bg-[var(--background)] text-[var(--interactive)]",
                state === "completed" &&
                  "bg-[var(--interactive)] text-[var(--background)]",
                state === "active" &&
                  "bg-[var(--active)] [border-color:var(--active)] text-[var(--background)]"
              )}
            >
              {index + 1}
            </button>
            <span className="text-[var(--color)] [font-size:var(--font-size-scale-base)]">
              {label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function WizardPanels({ className, children, ...props }: React.ComponentProps<"div">) {
  const { current } = useWizard()
  const panels = React.Children.toArray(children)
  return (
    <div
      data-slot="wizard-panels"
      className={cn("flex-1 py-[var(--spacing-scale-2x)]", className)}
      {...props}
    >
      {panels.map((child, index) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<WizardPanelProps>, {
              index,
              active: index === current,
            })
          : child
      )}
    </div>
  )
}

type WizardPanelProps = React.ComponentProps<"section"> & {
  index?: number
  active?: boolean
}

function WizardPanel({
  className,
  index = 0,
  active = false,
  ...props
}: WizardPanelProps) {
  return (
    <section
      data-slot="wizard-panel"
      role="tabpanel"
      aria-label={`Etapa ${index + 1}`}
      hidden={!active}
      className={cn("outline-none", className)}
      {...props}
    />
  )
}

function WizardActions({
  className,
  backLabel = "Voltar",
  nextLabel = "Avançar",
  finishLabel = "Concluir",
  ...props
}: React.ComponentProps<"div"> & {
  backLabel?: string
  nextLabel?: string
  finishLabel?: string
}) {
  const { steps, current, setCurrent, onFinish } = useWizard()
  const isFirst = current === 0
  const isLast = current === steps.length - 1

  const buttonBase = cn(
    "inline-flex h-[var(--spacing-scale-5x)] items-center justify-center cursor-pointer",
    "rounded-[var(--surface-rounder-pill)] px-[var(--spacing-scale-3x)]",
    "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-semi-bold)]",
    "transition-[background-image] [transition-duration:var(--duration-fast)]",
    "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
    "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
    "focus-visible:[outline-color:var(--focus-color)]",
    "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]"
  )

  return (
    <div
      data-slot="wizard-actions"
      className={cn(
        "flex items-center justify-between gap-[var(--spacing-scale-2x)] py-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    >
      <button
        type="button"
        onClick={() => setCurrent(current - 1)}
        disabled={isFirst}
        className={cn(
          buttonBase,
          "border-0 bg-transparent text-[var(--interactive)]",
          "enabled:hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]"
        )}
      >
        {backLabel}
      </button>
      <button
        type="button"
        onClick={() => (isLast ? onFinish?.() : setCurrent(current + 1))}
        className={cn(
          buttonBase,
          "border-0 bg-[var(--interactive-light)] text-[var(--color-dark)]",
          "[--interactive-rgb:var(--color-dark-rgb)]",
          "enabled:hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]"
        )}
      >
        {isLast ? finishLabel : nextLabel}
      </button>
    </div>
  )
}

export { Wizard, WizardProgress, WizardPanels, WizardPanel, WizardActions }
