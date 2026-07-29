// DateTimePicker — shadcn-govbr · geração 1
// Seletor de data/hora do Design System gov.br (.br-datetimepicker). O DS oficial
// constrói este componente sobre a lib flatpickr; esta versão React fiel usa a
// fundação idiomática do shadcn — Popover (Radix) + Calendar (react-day-picker) —
// estilizada com os MESMOS tokens que o gov.br aplica ao calendário do flatpickr
// (extraídos do core.css). Compõe o Input (campo) + botão de calendário (Font
// Awesome). Locale pt-BR. Modos `date` e `datetime` (com campo de hora).
// Ver docs/decisoes e CHANGELOG.md (item "datetimepicker").
"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import { ptBR } from "date-fns/locale"
import { format, parse, isValid } from "date-fns"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"
import { Input } from "@/registry/new-york/ui/input"

// Calendário estilizado com os tokens que o DS aplica ao flatpickr no core.css.
// Reaproveita a estrutura da react-day-picker e sobrescreve por classe/token.
function GovBrCalendar({
  className,
  classNames,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const defaults = getDefaultClassNames()
  return (
    <DayPicker
      locale={ptBR}
      showOutsideDays
      className={cn("text-[color:var(--color)]", className)}
      classNames={{
        root: cn(defaults.root, "p-[var(--spacing-scale-2x)]"),
        months: cn(defaults.months, "relative"),
        month_caption: cn(
          defaults.month_caption,
          "flex h-[var(--spacing-scale-5x)] items-center justify-center"
        ),
        caption_label: cn(
          defaults.caption_label,
          "[font-weight:var(--font-weight-semi-bold)] capitalize"
        ),
        nav: cn(
          defaults.nav,
          "absolute inset-x-0 top-0 flex items-center justify-between"
        ),
        // Setas anteriores/próximo mês (marca via <Chevron> da lib, decorativa).
        button_previous: cn(
          defaults.button_previous,
          "inline-flex size-[var(--spacing-scale-4x)] items-center justify-center rounded-full text-[color:var(--interactive)] hover:bg-[var(--hover-effect)]"
        ),
        button_next: cn(
          defaults.button_next,
          "inline-flex size-[var(--spacing-scale-4x)] items-center justify-center rounded-full text-[color:var(--interactive)] hover:bg-[var(--hover-effect)]"
        ),
        weekdays: cn(defaults.weekdays),
        // .flatpickr-weekday: cor --color, peso medium.
        weekday: cn(
          defaults.weekday,
          "text-[color:var(--color)] [font-weight:var(--font-weight-medium)]"
        ),
        // .flatpickr-day: cor --interactive, semibold, 24px.
        day: cn(defaults.day, "p-0 text-center"),
        day_button: cn(
          defaults.day_button,
          "inline-flex size-[var(--spacing-scale-4x)] items-center justify-center rounded-full",
          "text-[color:var(--interactive)] [font-weight:var(--font-weight-semi-bold)]",
          "hover:bg-[var(--hover-effect)]",
          "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
          "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-color:var(--focus)]"
        ),
        // .selected: fundo --selected, texto --color-dark (no botão interno).
        selected: cn(
          "[&>button]:bg-[var(--selected)] [&>button]:text-[var(--color-dark)]"
        ),
        // .today: fundo laranja claro, texto vermelho (marca o dia atual).
        today: cn(
          "[&>button]:bg-[var(--orange-vivid-5)] [&>button]:text-[var(--red-warm-vivid-50)]"
        ),
        // .prevMonthDay/.nextMonthDay: esmaecidos.
        outside: cn(defaults.outside, "opacity-60"),
        disabled: cn(
          defaults.disabled,
          "[opacity:var(--disabled)] [&>button]:pointer-events-none"
        ),
        ...classNames,
      }}
      {...props}
    />
  )
}

type DateTimePickerProps = {
  // Data selecionada (controlado). Use com onChange.
  value?: Date
  defaultValue?: Date
  onChange?: (date: Date | undefined) => void
  // `date` = só calendário; `datetime` = calendário + campo de hora (HH:mm).
  mode?: "date" | "datetime"
  placeholder?: string
  disabled?: boolean
  // Nome acessível do campo (associe também um rótulo externo se houver).
  "aria-label"?: string
  id?: string
  name?: string
  className?: string
  // Rótulo do botão que abre o calendário.
  openLabel?: string
}

function toDateFormat(mode: "date" | "datetime") {
  return mode === "datetime" ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy"
}

function DateTimePicker({
  value,
  defaultValue,
  onChange,
  mode = "date",
  placeholder,
  disabled = false,
  id,
  name,
  className,
  openLabel = "Abrir calendário",
  ...props
}: DateTimePickerProps) {
  const isControlled = value !== undefined
  const [internal, setInternal] = React.useState<Date | undefined>(defaultValue)
  const selected = isControlled ? value : internal
  const [open, setOpen] = React.useState(false)
  const dateFormat = toDateFormat(mode)

  // Texto do campo espelha a data selecionada; edição manual reinterpreta.
  const [text, setText] = React.useState(
    selected ? format(selected, dateFormat, { locale: ptBR }) : ""
  )
  React.useEffect(() => {
    setText(selected ? format(selected, dateFormat, { locale: ptBR }) : "")
  }, [selected, dateFormat])

  const commit = React.useCallback(
    (next: Date | undefined) => {
      if (!isControlled) setInternal(next)
      onChange?.(next)
    },
    [isControlled, onChange]
  )

  // Seleção de dia preserva a hora corrente (modo datetime).
  const handleSelect = (day: Date | undefined) => {
    if (!day) {
      commit(undefined)
      return
    }
    const next = new Date(day)
    if (mode === "datetime" && selected) {
      next.setHours(selected.getHours(), selected.getMinutes(), 0, 0)
    }
    commit(next)
    if (mode === "date") setOpen(false)
  }

  const handleTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [h, m] = e.target.value.split(":").map(Number)
    const base = selected ? new Date(selected) : new Date()
    if (!Number.isNaN(h)) base.setHours(h)
    if (!Number.isNaN(m)) base.setMinutes(m)
    base.setSeconds(0, 0)
    commit(base)
  }

  const handleTextBlur = () => {
    if (!text.trim()) {
      commit(undefined)
      return
    }
    const parsed = parse(text, dateFormat, new Date(), { locale: ptBR })
    if (isValid(parsed)) commit(parsed)
    else setText(selected ? format(selected, dateFormat, { locale: ptBR }) : "")
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <div
        data-slot="datetimepicker"
        className={cn("relative inline-flex items-center", className)}
      >
        <Input
          id={id}
          name={name}
          value={text}
          disabled={disabled}
          placeholder={
            placeholder ?? (mode === "datetime" ? "dd/mm/aaaa hh:mm" : "dd/mm/aaaa")
          }
          onChange={(e) => setText(e.target.value)}
          onBlur={handleTextBlur}
          className="pr-[var(--spacing-scale-6x)]"
          {...props}
        />
        <PopoverPrimitive.Trigger asChild>
          <button
            type="button"
            aria-label={openLabel}
            disabled={disabled}
            className={cn(
              "absolute right-[var(--spacing-scale-half)]",
              "inline-flex size-[var(--spacing-scale-5x)] items-center justify-center",
              "rounded-full border-0 bg-transparent cursor-pointer text-[var(--interactive)]",
              "transition-[background-image] [transition-duration:var(--duration-fast)]",
              "hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
              "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
              "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
              "focus-visible:[outline-color:var(--focus-color)]",
              "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
              "[&_.svg-inline--fa]:pointer-events-none"
            )}
          >
            <FontAwesomeIcon icon={faCalendarDays} aria-hidden="true" />
          </button>
        </PopoverPrimitive.Trigger>
      </div>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          data-slot="datetimepicker-content"
          align="start"
          sideOffset={4}
          className={cn(
            "z-[var(--z-index-layer-2)] w-auto",
            "rounded-[var(--surface-rounder-sm)] bg-[var(--background)]",
            "[box-shadow:var(--surface-shadow-md)]",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
          )}
        >
          <GovBrCalendar
            mode="single"
            selected={selected}
            onSelect={handleSelect}
            defaultMonth={selected}
          />
          {mode === "datetime" && (
            <div className="flex items-center justify-center gap-[var(--spacing-scale-base)] border-t border-[var(--border-color)] p-[var(--spacing-scale-2x)]">
              <label
                htmlFor={id ? `${id}-time` : undefined}
                className="[font-weight:var(--font-weight-medium)]"
              >
                Hora
              </label>
              <Input
                id={id ? `${id}-time` : undefined}
                type="time"
                inputSize="small"
                aria-label="Hora"
                value={selected ? format(selected, "HH:mm") : ""}
                onChange={handleTime}
                className="w-auto"
              />
            </div>
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { DateTimePicker, GovBrCalendar }
