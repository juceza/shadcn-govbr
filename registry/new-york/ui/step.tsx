// Step — shadcn-govbr · geração 2 (alinhado ao UIKIT do Figma)
// Indicador de etapas (stepper) do Design System gov.br (.br-step). Anatomia
// conferida no UIKIT (nós 190:2872 e 84:2281) e no
// node_modules/@govbr-ds/core/dist/components/step/step.css + examples.html.
// A raiz serve os tokens do DS (--step-size, --step-line, --step-empty,
// --step-simple-size, ...) e as partes apenas consomem. Ver CHANGELOG.md.
"use client"

import * as React from "react"
import {
  faCheck,
  faExclamation,
  faTriangleExclamation,
  faXmark,
} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { cn } from "@/lib/utils"

/**
 * Tipos do `.br-step`:
 * - `number`: círculo numerado (padrão do DS);
 * - `icon`: círculo com ícone no lugar do número;
 * - `void`: indicador vazio (`--step-empty`), rótulo só na árvore de a11y;
 * - `simple`: pontinhos (`--step-simple-size`), sem linha conectora;
 * - `text`: só a etapa atual, como "2/5".
 */
type StepType = "number" | "icon" | "void" | "simple" | "text"
type StepSize = "small" | "medium" | "large"
type StepLabelPosition = "bottom" | "top" | "left" | "right"
type StepAlert = "success" | "info" | "warning" | "danger"

type StepsContextValue = {
  currentStep: number
  type: StepType
  size: StepSize
  orientation: "horizontal" | "vertical"
  labelPosition: StepLabelPosition
  inverted: boolean
  scroll: boolean
  count: number
}

const StepsContext = React.createContext<StepsContextValue | null>(null)

function useSteps() {
  const ctx = React.useContext(StepsContext)
  if (!ctx) throw new Error("Step deve ser usado dentro de <Steps />")
  return ctx
}

const alertIcon = {
  success: faCheck,
  info: faExclamation,
  warning: faTriangleExclamation,
  danger: faXmark,
} as const

type StepsProps = React.ComponentProps<"nav"> & {
  /** Índice (0-based) da etapa atual. */
  currentStep?: number
  type?: StepType
  size?: StepSize
  orientation?: "horizontal" | "vertical"
  /** Posição do rótulo em relação ao indicador. Padrão: `bottom` (horizontal) / `right` (vertical). */
  labelPosition?: StepLabelPosition
  /** Rolagem quando as etapas não cabem (o DS reserva largura/altura mínima por etapa). */
  scroll?: boolean
  /** Superfície escura: remapeia os tokens, como o `.br-step.inverted` do DS. */
  inverted?: boolean
  /** Nome acessível da lista de etapas (também aceito via `aria-label`). */
  label?: string
}

function Steps({
  className,
  currentStep = 0,
  type = "number",
  size = "medium",
  orientation = "horizontal",
  labelPosition,
  scroll = false,
  inverted = false,
  label = "Progresso",
  "aria-label": ariaLabel,
  children,
  ...props
}: StepsProps) {
  const items = React.Children.toArray(children).filter(React.isValidElement)
  const vertical = orientation === "vertical"
  const resolvedLabel: StepLabelPosition =
    labelPosition ?? (vertical ? "right" : "bottom")
  const centered = type === "simple" || type === "text"

  return (
    <StepsContext.Provider
      value={{
        currentStep,
        type,
        size,
        orientation,
        labelPosition: resolvedLabel,
        inverted,
        scroll,
        count: items.length,
      }}
    >
      <nav
        data-slot="steps"
        role="none"
        data-type={type}
        data-orientation={orientation}
        data-label={resolvedLabel}
        data-scroll={scroll ? "" : undefined}
        data-inverted={inverted ? "" : undefined}
        className={cn(
          // Tokens do .br-step servidos na raiz (as partes só consomem).
          "[--step-line:var(--surface-width-sm)]",
          "[--step-small:var(--spacing-scale-4x)]",
          "[--step-medium:var(--spacing-scale-5x)]",
          "[--step-large:var(--spacing-scale-6x)]",
          "[--step-empty:var(--spacing-scale-2x)]",
          "[--step-empty-border:var(--surface-width-lg)]",
          "[--step-simple-medium:var(--spacing-scale-base)]",
          "[--step-simple-large:var(--spacing-scale-baseh)]",
          "[--step-simple-width:var(--spacing-scale-3x)]",
          // Larguras mínimas da versão rolável: o DS as fixa em 200px/100px e
          // não lhes dá nome — aqui elas ganham nome de token na raiz.
          "[--step-scroll-min-width:200px] [--step-scroll-min-height:100px]",
          size === "small" && "[--step-size:var(--step-small)]",
          size === "medium" && "[--step-size:var(--step-medium)]",
          size === "large" && "[--step-size:var(--step-large)]",
          size === "large"
            ? "[--step-simple-size:var(--step-simple-large)]"
            : "[--step-simple-size:var(--step-simple-medium)]",
          // .br-step.inverted / .dark-mode: só remapeia tokens (sem classe dark:).
          inverted && [
            "[--color:var(--color-dark)]",
            "[--color-rgb:var(--color-dark-rgb)]",
            "[--text-color:var(--color-dark)]",
            "[--interactive:var(--interactive-dark)]",
            "[--interactive-rgb:var(--interactive-dark-rgb)]",
            "[--visited:var(--visited-dark)]",
            "[--hover:var(--hover-dark)]",
            "[--pressed:var(--pressed-dark)]",
            "[--focus-color:var(--focus-color-dark)]",
            "[--focus:var(--focus-color-dark)]",
          ],
          "flex p-[var(--spacing-scale-base)]",
          vertical && "flex-col",
          centered && "items-center justify-center",
          scroll &&
            (vertical
              ? "overflow-x-hidden overflow-y-auto"
              : "overflow-x-auto overflow-y-hidden"),
          className
        )}
        {...props}
      >
        <div
          data-slot="step-progress"
          role="listbox"
          aria-orientation={vertical ? "vertical" : "horizontal"}
          aria-label={ariaLabel ?? label}
          className={cn(
            "flex grow",
            vertical && "flex-col",
            centered && "grow-0 items-center justify-center"
          )}
        >
          {items.map((child, index) =>
            React.cloneElement(child as React.ReactElement<StepProps>, {
              index,
              isFirst: index === 0,
              isLast: index === items.length - 1,
            })
          )}
        </div>
      </nav>
    </StepsContext.Provider>
  )
}

// Omite o onSelect do DOM: aqui ele recebe o índice da etapa, não um evento.
type StepProps = Omit<React.ComponentProps<"button">, "onSelect"> & {
  index?: number
  isFirst?: boolean
  isLast?: boolean
  /** Callback de navegação; recebe o índice (0-based) da etapa. */
  onSelect?: (index: number) => void
  /** Sinalizador de situação da etapa, como o `data-alert` do DS. */
  alert?: StepAlert
  /** Ícone do indicador (type="icon"); substitui o número. */
  icon?: React.ReactNode
}

function Step({
  className,
  index = 0,
  isFirst = false,
  isLast = false,
  onSelect,
  onClick,
  alert,
  icon,
  disabled,
  children,
  ...props
}: StepProps) {
  const { currentStep, type, orientation, labelPosition, inverted, scroll, count } =
    useSteps()
  const active = index === currentStep
  const vertical = orientation === "vertical"
  const isSimple = type === "simple"
  const isVoid = type === "void"
  const isText = type === "text"
  const isIcon = type === "icon"
  const state = active ? "active" : "inactive"
  // O DS visualmente esconde o rótulo nesses tipos, mas o mantém na árvore de
  // acessibilidade (position absolute + tamanho zero, não display:none).
  const labelHidden = isSimple || isVoid || isText
  const sideLabel = labelPosition === "left" || labelPosition === "right"
  const clipped =
    "absolute h-0 w-0 overflow-hidden"

  // Anel de foco: o DS desenha no indicador (::before) — ou no selo, quando o
  // indicador é vazio e existe alerta.
  const focusRing = [
    "group-focus-visible:outline",
    "group-focus-visible:[outline-style:var(--focus-style)]",
    "group-focus-visible:[outline-width:var(--focus-width)]",
    "group-focus-visible:[outline-offset:var(--focus-offset)]",
    "group-focus-visible:[outline-color:var(--focus)]",
    "group-focus-visible:z-[4]",
  ]
  const ringOnAlert = isVoid && alert != null

  // Posicionamento do indicador (e do ícone), espelhando o ::before do DS.
  const markerPlacement = vertical
    ? cn(
        "top-0 bottom-0",
        labelPosition === "left" && "right-0",
        labelPosition === "right" && "left-0"
      )
    : cn(
        labelPosition === "bottom" && "top-0 left-0 right-0",
        labelPosition === "top" && "bottom-0 left-0 right-0",
        // O DS não fixa a vertical nos rótulos laterais horizontais; aqui o
        // indicador é centrado para não escorregar para o topo da linha.
        labelPosition === "left" && "top-0 bottom-0 right-0",
        labelPosition === "right" && "top-0 bottom-0 left-0"
      )

  const marker = (
    <span
      data-slot="step-marker"
      aria-hidden="true"
      className={cn(
        "z-[2] m-auto inline-flex items-center justify-center",
        "transition-colors [transition-duration:var(--duration-fast)]",
        // O tipo textual não tem superfície: é só o "n/total" no lugar do
        // indicador, sem borda, sem preenchimento e sem anel de foco.
        isText
          ? cn(
              "static w-auto bg-transparent text-[var(--color)]",
              "[font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-regular)]"
            )
          : cn(
              "absolute rounded-full",
              markerPlacement,
              "[border-width:var(--step-line)] [border-style:solid]",
              "[border-color:var(--interactive)]",
              "bg-[var(--background)] text-[var(--interactive)]",
              "[font-size:var(--font-size-scale-up-03)] [font-weight:var(--font-weight-medium)]",
              isSimple &&
                "size-[var(--step-simple-size)] bg-[var(--gray-20)] [border-color:var(--gray-20)]",
              isVoid && "size-[var(--step-empty)]",
              !isSimple && !isVoid && "size-[var(--step-size)]",
              active &&
                (inverted
                  ? "bg-[var(--background-light)] [border-color:var(--background-light)] text-[var(--active)]"
                  : "bg-[var(--active)] [border-color:var(--active)] text-[var(--background)]"),
              // Sobreposições de hover/pressed do DS (rgba(--interactive-rgb, …)).
              !disabled && [
                "group-hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
                "group-active:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--pressed)),rgba(var(--interactive-rgb),var(--pressed)))]",
              ],
              disabled &&
                "[border-color:rgba(var(--interactive-rgb),var(--disabled))] text-[rgba(var(--interactive-rgb),var(--disabled))]",
              !ringOnAlert && focusRing
            )
      )}
    >
      {isText
        ? `${index + 1}/${count}`
        : isSimple || isVoid || isIcon
          ? null
          : index + 1}
    </span>
  )

  return (
    <button
      data-slot="step"
      type="button"
      role="option"
      aria-posinset={index + 1}
      aria-setsize={count}
      aria-selected={active}
      aria-current={active ? "step" : undefined}
      data-state={state}
      data-alert={alert}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event)
        onSelect?.(index)
      }}
      className={cn(
        "group relative flex grow items-center border-0 bg-transparent p-0",
        "min-h-[var(--step-size)] outline-none",
        onSelect && !disabled ? "cursor-pointer" : "cursor-default",
        labelPosition === "left"
          ? "justify-end"
          : labelPosition === "right" || vertical
            ? "justify-start"
            : "justify-center",
        isSimple && "grow-0 justify-center [width:var(--step-simple-width)]",
        isText &&
          cn(
            "min-h-[var(--font-size-scale-base)] cursor-default",
            active ? "static h-auto w-auto" : clipped
          ),
        scroll &&
          (vertical
            ? "min-h-[var(--step-scroll-min-height)]"
            : "min-w-[var(--step-scroll-min-width)]"),
        alert === "success" && "text-[var(--success)]",
        alert === "info" && "text-[var(--info)]",
        alert === "danger" && "text-[var(--danger)]",
        alert === "warning" && "text-[var(--color)]",
        className
      )}
      {...props}
    >
      {/* Linha conectora (::after do DS) — ausente em simple/text. */}
      {!isSimple && !isText && (
        <span
          data-slot="step-line"
          aria-hidden="true"
          className={cn(
            "absolute z-[1] bg-[var(--interactive)]",
            // A linha é centrada no indicador em uso: --step-size no numérico/
            // ícone e --step-empty no vazio.
            isVoid
              ? "[--step-marker-size:var(--step-empty)]"
              : "[--step-marker-size:var(--step-size)]",
            vertical
              ? cn(
                  "top-0 bottom-0 h-auto w-[var(--step-line)]",
                  labelPosition === "left" &&
                    "right-[calc(var(--step-marker-size)/2)]",
                  labelPosition === "right" &&
                    "left-[calc(var(--step-marker-size)/2)]",
                  isFirst && "top-1/2",
                  isLast && "bottom-1/2"
                )
              : cn(
                  "left-0 right-0 h-[var(--step-line)]",
                  labelPosition === "bottom" &&
                    "top-[calc(var(--step-marker-size)/2)]",
                  labelPosition === "top" &&
                    "bottom-[calc(var(--step-marker-size)/2)]",
                  labelPosition === "left" && (isFirst ? "left-full" : "left-0"),
                  labelPosition === "right" && (isLast ? "right-full" : "right-0"),
                  !sideLabel && isFirst && "left-1/2",
                  !sideLabel && isLast && "right-1/2"
                )
          )}
        />
      )}
      {isIcon && icon != null && (
        <span
          data-slot="step-icon"
          aria-hidden="true"
          className={cn(
            "absolute z-[4] inline-flex size-[var(--step-size)] items-center justify-center",
            "text-[var(--interactive)]",
            markerPlacement,
            "m-auto",
            active && (inverted ? "text-[var(--active)]" : "text-[var(--background)]"),
            disabled && "text-[rgba(var(--interactive-rgb),var(--disabled))]"
          )}
        >
          {icon}
        </span>
      )}
      {marker}
      {alert && (
        <span
          data-slot="step-alert"
          aria-hidden="true"
          className={cn(
            "absolute z-[4] flex items-center justify-center rounded-full",
            "size-[var(--font-size-scale-up-04)]",
            alert === "warning"
              ? "text-[var(--color-light)]"
              : "text-[var(--color-dark)]",
            alert === "success" && "bg-[var(--success)]",
            alert === "info" && "bg-[var(--info)]",
            alert === "warning" && "bg-[var(--warning)]",
            alert === "danger" && "bg-[var(--danger)]",
            labelPosition === "bottom" &&
              "translate-x-[calc(var(--step-size)*0.5)] translate-y-[calc(var(--step-size)*-0.75)]",
            labelPosition === "top" &&
              "translate-x-[calc(var(--step-size)*0.5)] translate-y-[calc(var(--step-size)*0.25)]",
            labelPosition === "left" &&
              "translate-x-[calc(var(--step-size)*0.4)] translate-y-[calc(var(--step-size)*-0.25)]",
            labelPosition === "right" &&
              "translate-x-[calc(var(--step-size)*0.65)] translate-y-[calc(var(--step-size)*-0.25)]",
            isVoid &&
              active &&
              cn(
                "[border:var(--step-empty-border)_solid_var(--active)]",
                "size-[calc(var(--font-size-scale-up-04)+var(--step-empty-border))]"
              ),
            ringOnAlert && focusRing
          )}
        >
          <FontAwesomeIcon
            icon={alertIcon[alert]}
            aria-hidden="true"
            className="[font-size:var(--font-size-scale-up-01)]"
          />
        </span>
      )}
      {children != null && (
        <span
          data-slot="step-info"
          className={cn(
            "inline-block text-left",
            "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-medium)]",
            "text-[var(--interactive)]",
            alert === "success" && "text-[var(--success)]",
            alert === "info" && "text-[var(--info)]",
            alert === "danger" && "text-[var(--danger)]",
            alert === "warning" && "text-[var(--color)]",
            labelHidden && clipped,
            !labelHidden &&
              labelPosition === "bottom" &&
              "mt-[var(--step-size)] pt-[var(--spacing-scale-2x)] text-center",
            !labelHidden &&
              labelPosition === "top" &&
              "mb-[var(--step-size)] pb-[var(--spacing-scale-2x)] text-center",
            !labelHidden &&
              sideLabel &&
              !vertical && [
                // O DS esconde o rótulo lateral abaixo de 576px com display:none,
                // o que apagaria o nome acessível do controle: aqui ele fica
                // visualmente oculto, mas presente na árvore de a11y.
                "max-[576px]:absolute max-[576px]:h-0 max-[576px]:w-0 max-[576px]:overflow-hidden",
                "min-[576px]:relative min-[576px]:z-[3] min-[576px]:bg-[var(--background)]",
                "min-[576px]:p-[var(--spacing-scale-2x)]",
                labelPosition === "left"
                  ? "min-[576px]:mr-[var(--step-size)]"
                  : "min-[576px]:ml-[var(--step-size)]",
              ],
            !labelHidden &&
              sideLabel &&
              vertical && [
                "relative z-[3] p-[var(--spacing-scale-2x)]",
                labelPosition === "left"
                  ? "mr-[var(--step-size)]"
                  : "ml-[var(--step-size)]",
              ]
          )}
        >
          {children}
        </span>
      )}
    </button>
  )
}

export { Steps, Step }
export type { StepsProps, StepProps, StepType, StepSize, StepAlert, StepLabelPosition }
