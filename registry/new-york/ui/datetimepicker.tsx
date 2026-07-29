// DateTimePicker — shadcn-govbr · geração 1
// Seletor de data/hora do Design System gov.br (.br-datetimepicker). O DS oficial
// constrói este componente sobre a lib flatpickr; esta versão React fiel usa a
// fundação idiomática do shadcn — Popover (Radix) + Calendar (react-day-picker) —
// estilizada com os MESMOS tokens que o gov.br aplica ao calendário do flatpickr
// (extraídos do core.css) e com a anatomia do UIKIT no Figma (nó 80:1032):
// cabeçalho `‹ Mês ▾ [ano] ›`, grade de dias de 24px e seletor de hora com
// steppers (chevron acima/abaixo de cada campo). Compõe o Input (campo) + botão
// de calendário (Font Awesome). Locale pt-BR. Modos `date` e `datetime`.
// Ver docs/decisoes e CHANGELOG.md (item "datetimepicker").
"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"
import {
  DayPicker,
  getDefaultClassNames,
  useDayPicker,
  type MonthCaptionProps,
} from "react-day-picker"
import { ptBR } from "date-fns/locale"
import { format, parse, isValid, setMonth, setYear } from "date-fns"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCalendarDays,
  faCaretDown,
  faChevronDown,
  faChevronLeft,
  faChevronRight,
  faChevronUp,
} from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"
import { Input } from "@/registry/new-york/ui/input"

// Abreviações dos dias da semana como no Figma (capitalizadas, três letras).
const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"]

// Nomes de mês em pt-BR capitalizados (o locale devolve tudo em minúsculas).
const MONTH_LABELS = Array.from({ length: 12 }, (_, index) => {
  const name = format(new Date(2020, index, 1), "LLLL", { locale: ptBR })
  return name.charAt(0).toUpperCase() + name.slice(1)
})

// Botão circular sem preenchimento usado pelas setas do cabeçalho e pelos
// steppers de hora — mesma interação do `.br-button.circle` do DS.
const iconButtonClass = cn(
  "inline-flex shrink-0 items-center justify-center rounded-full",
  "border-0 bg-transparent cursor-pointer text-[var(--interactive)]",
  "transition-[background-image] [transition-duration:var(--duration-fast)]",
  "hover:[background-image:var(--hover-effect)]",
  "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
  "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
  "focus-visible:[outline-color:var(--focus-color)]",
  "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  "[&_.svg-inline--fa]:pointer-events-none"
)

// Campo com borda fina do DS (ano, hora e minuto no Figma).
const boxedFieldClass = cn(
  "bg-[var(--background)] text-center text-[color:var(--color)]",
  "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-medium)]",
  "rounded-[var(--surface-rounder-sm)]",
  "[border-style:var(--border-style)] [border-width:var(--border-width)] [border-color:var(--border-color)]",
  "outline-none focus-visible:[border-color:var(--focus-color)]",
  "focus-visible:[box-shadow:0_0_0_var(--surface-width-md)_var(--focus-color)]"
)

// Cabeçalho do calendário: seta anterior, seletor de mês, campo de ano e seta
// seguinte — a mesma ordem/alinhamento do UIKIT (setas nas extremidades).
function GovBrMonthCaption({ calendarMonth }: MonthCaptionProps) {
  const { goToMonth, previousMonth, nextMonth } = useDayPicker()
  const month = calendarMonth.date

  return (
    <div className="flex h-[var(--spacing-scale-3x)] items-center justify-between gap-[var(--spacing-scale-base)] px-[var(--spacing-scale-base)]">
      <button
        type="button"
        aria-label="Mês anterior"
        disabled={!previousMonth}
        onClick={() => previousMonth && goToMonth(previousMonth)}
        className={cn(iconButtonClass, "size-[var(--spacing-scale-3x)]")}
      >
        <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
      </button>

      {/* Mês: select nativo invisível sobreposto ao rótulo azul + caret. */}
      <span className="relative inline-flex items-center gap-[var(--spacing-scale-half)]">
        <select
          aria-label="Mês"
          value={month.getMonth()}
          onChange={(event) =>
            goToMonth(setMonth(month, Number(event.target.value)))
          }
          className="absolute inset-0 cursor-pointer opacity-0"
        >
          {MONTH_LABELS.map((label, index) => (
            <option key={label} value={index}>
              {label}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="text-[color:var(--interactive)] [font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-semi-bold)]"
        >
          {MONTH_LABELS[month.getMonth()]}
        </span>
        <FontAwesomeIcon
          icon={faCaretDown}
          aria-hidden="true"
          className="text-[var(--interactive)]"
        />
      </span>

      <input
        type="number"
        aria-label="Ano"
        value={month.getFullYear()}
        onChange={(event) => {
          const year = Number(event.target.value)
          if (year >= 1000 && year <= 9999) goToMonth(setYear(month, year))
        }}
        className={cn(
          boxedFieldClass,
          "ml-auto h-[var(--spacing-scale-3x)] w-[var(--spacing-scale-7x)]",
          "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        )}
      />

      <button
        type="button"
        aria-label="Próximo mês"
        disabled={!nextMonth}
        onClick={() => nextMonth && goToMonth(nextMonth)}
        className={cn(iconButtonClass, "size-[var(--spacing-scale-3x)]")}
      >
        <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
      </button>
    </div>
  )
}

// Calendário estilizado com os tokens que o DS aplica ao flatpickr no core.css
// e com as medidas do UIKIT (célula de 40px, dia de 24px, texto de 14px).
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
      hideNavigation
      formatters={{
        formatWeekdayName: (date) => WEEKDAY_LABELS[date.getDay()],
        // Dias com dois dígitos ("01", "02"…), como no UIKIT.
        formatDay: (date) => String(date.getDate()).padStart(2, "0"),
      }}
      components={{ MonthCaption: GovBrMonthCaption }}
      className={cn("text-[color:var(--color)]", className)}
      classNames={{
        root: cn(
          defaults.root,
          "px-[var(--spacing-scale-baseh)] py-[var(--spacing-scale-2x)]"
        ),
        months: cn(defaults.months, "relative"),
        month_grid: cn(defaults.month_grid, "w-full border-collapse"),
        // .flatpickr-weekday: cor --color, peso medium, 14px.
        weekday: cn(
          defaults.weekday,
          "h-[var(--spacing-scale-4x)] w-[var(--spacing-scale-5x)] align-middle font-normal",
          "text-[color:var(--color)] [font-size:var(--font-size-scale-base)]",
          "[font-weight:var(--font-weight-medium)]"
        ),
        // Célula de 40px de largura por 28px de altura (grade 7×40 = 280px).
        day: cn(
          defaults.day,
          "w-[var(--spacing-scale-5x)] p-0 pt-[var(--spacing-scale-half)] text-center"
        ),
        // .flatpickr-day: cor --interactive, semibold, 14px, círculo de 24px.
        day_button: cn(
          defaults.day_button,
          "inline-flex size-[var(--spacing-scale-3x)] items-center justify-center rounded-full",
          "text-[color:var(--interactive)] [font-size:var(--font-size-scale-base)]",
          "[font-weight:var(--font-weight-semi-bold)]",
          "hover:[background-image:var(--hover-effect)]",
          "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
          "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-color:var(--focus)]"
        ),
        // .selected: fundo --selected, texto --color-dark (no botão interno).
        selected: cn(
          "[&>button]:bg-[var(--selected)] [&>button]:text-[var(--color-dark)]"
        ),
        // .today: fundo laranja claro, texto vermelho (marca o dia atual).
        // Cede lugar ao estado selecionado quando o dia atual está selecionado.
        today: cn(
          "[&:not([data-selected])>button]:bg-[var(--orange-vivid-5)]",
          "[&:not([data-selected])>button]:text-[var(--red-warm-vivid-50)]"
        ),
        // .prevMonthDay/.nextMonthDay: esmaecidos e sem o peso semibold.
        outside: cn(
          defaults.outside,
          "opacity-60 [&>button]:[font-weight:var(--font-weight-regular)]"
        ),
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

// Coluna de hora ou minuto: chevron acima, campo com borda e chevron abaixo.
function TimeSpinner({
  label,
  value,
  max,
  onChange,
}: {
  label: string
  value: number
  max: number
  onChange: (next: number) => void
}) {
  const wrap = (next: number) => ((next % (max + 1)) + (max + 1)) % (max + 1)

  return (
    <div className="flex flex-col items-center gap-[var(--spacing-scale-half)]">
      <button
        type="button"
        aria-label={`Aumentar ${label.toLowerCase()}`}
        onClick={() => onChange(wrap(value + 1))}
        className={cn(iconButtonClass, "size-[var(--spacing-scale-5x)]")}
      >
        <FontAwesomeIcon icon={faChevronUp} aria-hidden="true" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        aria-label={label}
        value={String(value).padStart(2, "0")}
        onChange={(event) => {
          const next = Number(event.target.value.replace(/\D/g, ""))
          if (!Number.isNaN(next) && next <= max) onChange(next)
        }}
        className={cn(
          boxedFieldClass,
          "h-[var(--spacing-scale-5x)] w-[var(--spacing-scale-8x)]"
        )}
      />
      <button
        type="button"
        aria-label={`Diminuir ${label.toLowerCase()}`}
        onClick={() => onChange(wrap(value - 1))}
        className={cn(iconButtonClass, "size-[var(--spacing-scale-5x)]")}
      >
        <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" />
      </button>
    </div>
  )
}

type DateTimePickerProps = {
  // Data selecionada (controlado). Use com onChange.
  value?: Date
  defaultValue?: Date
  onChange?: (date: Date | undefined) => void
  // `date` = só calendário; `datetime` = calendário + seletor de hora (HH:mm).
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

  // Steppers de hora/minuto operam sobre a data selecionada (ou sobre hoje).
  const setTimePart = (part: "hours" | "minutes", amount: number) => {
    const base = selected ? new Date(selected) : new Date()
    if (part === "hours") base.setHours(amount)
    else base.setMinutes(amount)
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
              iconButtonClass,
              "absolute right-[var(--spacing-scale-half)]",
              "size-[var(--spacing-scale-5x)]"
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
            <div className="px-[var(--spacing-scale-baseh)] pb-[var(--spacing-scale-2x)]">
              <div
                aria-hidden="true"
                className="mb-[var(--spacing-scale-2x)] border-t [border-color:var(--border-color)]"
              />
              <div className="flex items-center justify-center gap-[var(--spacing-scale-2x)]">
                <TimeSpinner
                  label="Hora"
                  max={23}
                  value={selected ? selected.getHours() : 0}
                  onChange={(next) => setTimePart("hours", next)}
                />
                <span
                  aria-hidden="true"
                  className="[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-semi-bold)]"
                >
                  :
                </span>
                <TimeSpinner
                  label="Minutos"
                  max={59}
                  value={selected ? selected.getMinutes() : 0}
                  onChange={(next) => setTimePart("minutes", next)}
                />
              </div>
            </div>
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { DateTimePicker, GovBrCalendar }
