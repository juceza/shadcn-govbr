// Table — shadcn-govbr · geração 1
// Estende o Table do shadcn/ui (elementos semânticos de tabela) com a anatomia
// do Design System gov.br (.br-table). Extraído do core.css; estilo lastreado em
// token. Cabeçalhos com fundo alternativo, linhas com hover por sobreposição e
// linha selecionada com --selected. Entregamos a tabela base; recursos avançados
// (busca, barra de topo) são compostos pelo consumidor. Sem ícone → sem Font
// Awesome. Ver CHANGELOG.md (item "table").
import * as React from "react"

import { cn } from "@/lib/utils"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn(
          "w-full border-collapse text-[var(--color)] [font-size:var(--font-size-scale-base)]",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn(className)} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn(className)} {...props} />
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-[var(--background-alternative)] [font-weight:var(--font-weight-semi-bold)]",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "transition-[background-image] [transition-duration:var(--duration-fast)]",
        // Hover por sobreposição (rgba de --color-rgb)
        "hover:[&>td]:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
        // Linha selecionada (data-state=selected) → fundo --selected
        "data-[state=selected]:[&>td]:bg-[var(--selected)] data-[state=selected]:[&>th]:bg-[var(--selected)]",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "bg-[var(--background-alternative)] text-[var(--color)] text-left align-middle",
        "[font-weight:var(--font-weight-semi-bold)]",
        "px-[var(--spacing-scale-3x)] py-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "align-middle text-[var(--color)] [font-weight:var(--font-weight-medium)]",
        "[border-bottom:var(--surface-width-sm)_solid_var(--gray-20)]",
        "px-[var(--spacing-scale-3x)] py-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "mt-[var(--spacing-scale-2x)] text-[var(--muted-foreground)] text-left",
        className
      )}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
