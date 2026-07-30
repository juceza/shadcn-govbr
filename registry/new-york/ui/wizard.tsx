// Wizard — shadcn-govbr · geração 2 (alinhado ao UIKIT do Figma)
// Fluxo multi-etapas do Design System gov.br (.br-wizard). Anatomia conferida no
// UIKIT (nó 84:2483 — variantes horizontal, vertical, mobile-horizontal e
// mobile-vertical) e no
// node_modules/@govbr-ds/core/dist/components/wizard/wizard.css + examples.html.
// No UIKIT o progresso do wizard é o próprio componente `step` (nós 190:2872 /
// 84:2281): aqui ele é composto a partir do item `step` do registry, e a
// navegação a partir do item `button` — nada é reimplementado. A raiz serve os
// tokens do wizard (--wizard-min-height, --wizard-max-height, --wizard-rail…) e
// as partes apenas consomem. Ver CHANGELOG.md (item "wizard").
"use client"

import * as React from "react"
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/new-york/ui/button"
import { Step, Steps } from "@/registry/new-york/ui/step"

/** Etapa do wizard: só o rótulo, ou rótulo + situação desabilitada. */
type WizardStepItem = string | { label: string; disabled?: boolean }

type WizardContextValue = {
  steps: { label: string; disabled?: boolean }[]
  current: number
  setCurrent: (index: number) => void
  orientation: "horizontal" | "vertical"
  collapsed: boolean
  onFinish?: () => void
  onCancel?: () => void
  stepId: (index: number) => string
  panelId: (index: number) => string
}

const WizardContext = React.createContext<WizardContextValue | null>(null)

function useWizard() {
  const ctx = React.useContext(WizardContext)
  if (!ctx) throw new Error("Os subcomponentes devem ser usados dentro de <Wizard />")
  return ctx
}

function normalize(steps: WizardStepItem[]) {
  return steps.map((s) => (typeof s === "string" ? { label: s } : s))
}

type WizardProps = React.ComponentProps<"div"> & {
  steps: WizardStepItem[]
  /** Etapa controlada (0-based). */
  step?: number
  defaultStep?: number
  onStepChange?: (index: number) => void
  onFinish?: () => void
  /** Quando definido, exibe a ação "Cancelar" do DS no rodapé. */
  onCancel?: () => void
  /** `.br-wizard[vertical]`: progresso em trilho lateral. */
  orientation?: "horizontal" | "vertical"
  /** `.br-wizard[collapsed]`: progresso reduzido, sem os rótulos visíveis. */
  collapsed?: boolean
}

function Wizard({
  className,
  steps,
  step,
  defaultStep = 0,
  onStepChange,
  onFinish,
  onCancel,
  orientation = "horizontal",
  collapsed = false,
  children,
  ...props
}: WizardProps) {
  const uid = React.useId()
  const items = React.useMemo(() => normalize(steps), [steps])
  const [internal, setInternal] = React.useState(defaultStep)
  const current = step ?? internal
  const setCurrent = React.useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(items.length - 1, index))
      if (step === undefined) setInternal(clamped)
      onStepChange?.(clamped)
    },
    [step, items.length, onStepChange]
  )
  const stepId = React.useCallback((index: number) => `${uid}-step-${index}`, [uid])
  const panelId = React.useCallback((index: number) => `${uid}-panel-${index}`, [uid])
  const vertical = orientation === "vertical"

  return (
    <WizardContext.Provider
      value={{
        steps: items,
        current,
        setCurrent,
        orientation,
        collapsed,
        onFinish,
        onCancel,
        stepId,
        panelId,
      }}
    >
      <div
        data-slot="wizard"
        data-orientation={orientation}
        data-collapsed={collapsed ? "" : undefined}
        className={cn(
          // Tokens do .br-wizard servidos na raiz (as partes só consomem). O DS
          // fixa estas medidas sem lhes dar nome — aqui elas viram token.
          "[--wizard-min-height:300px] [--wizard-max-height:800px]",
          "[--wizard-progress-width:260px]",
          "[--wizard-progress-mobile-width:110px]",
          "[--wizard-progress-collapsed-width:60px]",
          "[--wizard-rail:var(--wizard-progress-width)]",
          "max-[991px]:[--wizard-rail:var(--wizard-progress-mobile-width)]",
          collapsed && "[--wizard-rail:var(--wizard-progress-collapsed-width)]",
          collapsed &&
            "max-[991px]:[--wizard-rail:var(--wizard-progress-collapsed-width)]",
          "min-h-[var(--wizard-min-height)] max-h-[var(--wizard-max-height)]",
          "mb-[var(--spacing-scale-4x)] bg-[var(--background)]",
          vertical
            ? "grid grid-cols-[var(--wizard-rail)_1fr] [grid-template-rows:1fr_auto]"
            : "flex flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </WizardContext.Provider>
  )
}

type WizardProgressProps = Omit<React.ComponentProps<typeof Steps>, "children"> & {
  /** Nome acessível da lista de etapas. */
  label?: string
}

function WizardProgress({ className, label = "Progresso", ...props }: WizardProgressProps) {
  const { steps, current, setCurrent, orientation, collapsed, stepId, panelId } =
    useWizard()
  const vertical = orientation === "vertical"
  // O DS esconde o rótulo no modo reduzido (e no mobile) com display:none, o que
  // apagaria o nome acessível do controle: aqui ele fica visualmente oculto, mas
  // presente na árvore de acessibilidade.
  // As classes são escritas por extenso (nada de template literal): o Tailwind
  // varre o código-fonte e só gera o CSS das classes que enxerga literalmente.
  const clipLabel = [
    "[&_[data-slot=step-info]]:absolute",
    "[&_[data-slot=step-info]]:h-0",
    "[&_[data-slot=step-info]]:w-0",
    "[&_[data-slot=step-info]]:overflow-hidden",
    "[&_[data-slot=step-info]]:p-0",
  ]
  const clipLabelOnMobile = [
    "max-[991px]:[&_[data-slot=step-info]]:absolute",
    "max-[991px]:[&_[data-slot=step-info]]:h-0",
    "max-[991px]:[&_[data-slot=step-info]]:w-0",
    "max-[991px]:[&_[data-slot=step-info]]:overflow-hidden",
    "max-[991px]:[&_[data-slot=step-info]]:p-0",
  ]

  return (
    <Steps
      data-slot="wizard-progress"
      currentStep={current}
      orientation={orientation}
      labelPosition={vertical ? "left" : "bottom"}
      aria-label={label}
      className={cn(
        "bg-[var(--background-alternative)] p-[var(--spacing-scale-2x)]",
        vertical
          ? [
              "row-span-2 overflow-x-hidden overflow-y-auto",
              "[border-right-width:var(--surface-width-sm)]",
              "[border-right-style:solid]",
              "[border-right-color:var(--border-color)]",
            ]
          : [
              "overflow-x-auto overflow-y-hidden",
              "[border-bottom-width:var(--surface-width-sm)]",
              "[border-bottom-style:solid]",
              "[border-bottom-color:var(--border-color)]",
            ],
        clipLabelOnMobile,
        collapsed && clipLabel,
        className
      )}
      {...props}
    >
      {steps.map((item, index) => (
        <Step
          key={index}
          id={stepId(index)}
          aria-controls={panelId(index)}
          disabled={item.disabled}
          onSelect={setCurrent}
        >
          {item.label}
        </Step>
      ))}
    </Steps>
  )
}

function WizardPanels({ className, children, ...props }: React.ComponentProps<"div">) {
  const { current } = useWizard()
  const panels = React.Children.toArray(children)
  return (
    <div
      data-slot="wizard-form"
      className={cn(
        "relative flex min-h-0 flex-1 overflow-hidden bg-[var(--background)]",
        className
      )}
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
  const { stepId, panelId } = useWizard()
  const ref = React.useRef<HTMLElement>(null)
  const mounted = React.useRef(false)

  // O DS move o foco para o conteúdo do painel ao trocar de etapa — mas não na
  // montagem inicial, que roubaria o foco da página.
  React.useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    if (active) ref.current?.focus()
  }, [active])

  return (
    <section
      ref={ref}
      data-slot="wizard-panel"
      role="region"
      id={panelId(index)}
      aria-labelledby={stepId(index)}
      hidden={!active}
      tabIndex={-1}
      className={cn(
        "flex w-full flex-col overflow-x-hidden overflow-y-auto outline-none",
        "p-[var(--spacing-scale-2x)]",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)]",
        "focus-visible:[outline-offset:var(--focus-offset)]",
        "focus-visible:[outline-color:var(--focus-color)]",
        className
      )}
      {...props}
    />
  )
}

type WizardActionsProps = React.ComponentProps<"div"> & {
  backLabel?: string
  nextLabel?: string
  finishLabel?: string
  cancelLabel?: string
}

function WizardActions({
  className,
  backLabel = "Voltar",
  nextLabel = "Avançar",
  finishLabel = "Concluir",
  cancelLabel = "Cancelar",
  children,
  ...props
}: WizardActionsProps) {
  const { steps, current, setCurrent, onFinish, onCancel } = useWizard()
  const isFirst = current === 0
  const isLast = current === steps.length - 1
  const advanceLabel = isLast ? finishLabel : nextLabel

  // Abaixo de 992px o UIKIT troca "Voltar"/"Avançar" por botões circulares com
  // as setas — o rótulo some da tela, mas continua como nome acessível. O corte
  // é o `@media (max-width: 991px)` que o core.css usa em todo o .br-wizard.
  const responsiveCircle =
    "max-[991px]:aspect-square max-[991px]:px-0 max-[991px]:rounded-full"

  return (
    <div
      data-slot="wizard-actions"
      className={cn(
        "flex flex-wrap items-center justify-end",
        "gap-[var(--spacing-scale-3x)] p-[var(--spacing-scale-2x)]",
        "bg-[var(--background-alternative)]",
        "[border-top-width:var(--surface-width-sm)] [border-top-style:solid]",
        "[border-top-color:var(--border-color)]",
        className
      )}
      {...props}
    >
      {onCancel && (
        <Button
          data-slot="wizard-cancel"
          variant="tertiary"
          onClick={onCancel}
          className="mr-auto"
        >
          {cancelLabel}
        </Button>
      )}
      <Button
        data-slot="wizard-prev"
        variant="secondary"
        aria-label={backLabel}
        disabled={isFirst}
        onClick={() => setCurrent(current - 1)}
        className={responsiveCircle}
      >
        <span aria-hidden="true" className="hidden max-[991px]:inline-flex">
          <FontAwesomeIcon icon={faAngleLeft} />
        </span>
        <span className="max-[991px]:hidden">{backLabel}</span>
      </Button>
      <Button
        data-slot="wizard-next"
        variant="primary"
        aria-label={advanceLabel}
        onClick={() => (isLast ? onFinish?.() : setCurrent(current + 1))}
        className={responsiveCircle}
      >
        <span aria-hidden="true" className="hidden max-[991px]:inline-flex">
          <FontAwesomeIcon icon={faAngleRight} />
        </span>
        <span className="max-[991px]:hidden">{advanceLabel}</span>
      </Button>
      {children}
    </div>
  )
}

export { Wizard, WizardProgress, WizardPanels, WizardPanel, WizardActions }
export type { WizardProps, WizardPanelProps, WizardActionsProps, WizardStepItem }
