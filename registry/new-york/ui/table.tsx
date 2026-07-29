// Table — shadcn-govbr · geração 1
// Estende o Table do shadcn/ui (elementos semânticos de tabela) com a anatomia
// do Design System gov.br (.br-table). Geometria e cores conferidas contra o
// UIKIT no Figma (nós 106:767 — tabela completa — e 91:218 — estados do
// cabeçalho de coluna) e contra o core.css; estilo lastreado em token.
// Anatomia: barra de topo (título + ações) → tabela (cabeçalho em fundo
// alternativo com rótulos no azul interativo, linhas com hover por
// sobreposição, linha selecionada em --selected) → barra de rodapé, onde entra
// a paginação. Sem ícone → sem Font Awesome; os ícones das ações vêm por
// children. Ver CHANGELOG.md (item "table").
import * as React from "react"

import { cn } from "@/lib/utils"

// Recuo horizontal das células e das barras. O core.css usa --table-padding:
// 24px, mas o UIKIT desenha 12px em todas as células (cabeçalho e corpo) — é o
// UIKIT que manda aqui, como nos demais componentes alinhados.
const tablePadding = "[--table-padding:var(--spacing-scale-baseh)]"

// --table-row-size: metade do "respiro" vertical da linha (.small/.medium/
// .large no DS).
const tableRowSize = {
  small: "[--table-row-size:var(--spacing-scale-base)]",
  medium: "[--table-row-size:var(--spacing-scale-2x)]",
  large: "[--table-row-size:var(--spacing-scale-3x)]",
} as const

// .br-table: casca opcional que agrupa barra de topo, tabela e barra de rodapé
// no mesmo cartão branco. Use quando a tabela tiver título, ações ou paginação;
// para uma tabela nua, o `Table` sozinho basta.
function TableContainer({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-container-outer"
      className={cn(
        "flex w-full flex-col bg-[var(--background)]",
        tablePadding,
        className
      )}
      {...props}
    />
  )
}

// .top-bar: título à esquerda e ações à direita.
function TableTopBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-top-bar"
      className={cn(
        "flex items-center gap-[var(--spacing-scale-base)]",
        "py-[var(--spacing-scale-base)] pr-[var(--spacing-scale-2x)] pl-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

// .table-title: título do bloco, em up-01/semibold, ocupando o espaço livre.
function TableTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="table-title"
      className={cn(
        "m-0 flex-1 text-[color:var(--color)]",
        "[font-size:var(--font-size-scale-up-01)] [font-weight:var(--font-weight-semi-bold)]",
        className
      )}
      {...props}
    />
  )
}

// Ações da barra de topo (busca, menu). Cada gatilho vira um alvo circular de
// 32px com o ícone no azul interativo, como no UIKIT.
function TableActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-actions"
      className={cn(
        "flex shrink-0 items-center gap-[var(--spacing-scale-base)]",
        "[&_button]:inline-flex [&_button]:size-[var(--spacing-scale-4x)] [&_button]:items-center [&_button]:justify-center",
        "[&_button]:rounded-full [&_button]:text-[color:var(--interactive)]",
        "[&_button:hover]:[background-image:var(--hover-effect)]",
        className
      )}
      {...props}
    />
  )
}

// .table-footer: barra de rodapé do bloco — é onde a paginação é encaixada.
function TableBottomBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-bottom-bar"
      className={cn(
        "flex items-center justify-between gap-[var(--spacing-scale-2x)]",
        "py-[var(--spacing-scale-base)] pr-[var(--spacing-scale-2x)] pl-[var(--spacing-scale-2x)]",
        className
      )}
      {...props}
    />
  )
}

type TableProps = React.ComponentProps<"table"> & {
  // Densidade das linhas (mapeia .small/.medium/.large → --table-row-size).
  size?: "small" | "medium" | "large"
}

function Table({ className, size = "medium", ...props }: TableProps) {
  return (
    // .responsive: o DS deixa a tabela rolar no eixo horizontal.
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn(
          "w-full border-collapse text-[var(--color)] [font-size:var(--font-size-scale-base)]",
          tablePadding,
          tableRowSize[size],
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

// tbody: é aqui que o DS desenha o divisor entre as linhas (tbody th/td), e
// não no rodapé da tabela.
function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&_td]:[border-bottom:var(--surface-width-sm)_solid_var(--gray-20)]",
        "[&_th]:[border-bottom:var(--surface-width-sm)_solid_var(--gray-20)]",
        className
      )}
      {...props}
    />
  )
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
        // Linha selecionada (data-state=selected) → fundo --selected. Sobre o
        // azul vivo o DS troca a paleta para a versão clara, senão o texto e os
        // links da linha ficariam ilegíveis.
        "data-[state=selected]:[--color:var(--color-dark)] data-[state=selected]:[--color-rgb:var(--color-dark-rgb)]",
        "data-[state=selected]:[--interactive:var(--interactive-dark)] data-[state=selected]:[--interactive-rgb:var(--interactive-dark-rgb)]",
        "data-[state=selected]:[--focus-color:var(--focus-color-dark)]",
        "data-[state=selected]:[&>td]:bg-[var(--selected)] data-[state=selected]:[&>th]:bg-[var(--selected)]",
        "data-[state=selected]:[&>td]:text-[color:var(--color)] data-[state=selected]:[&>th]:text-[color:var(--color)]",
        className
      )}
      {...props}
    />
  )
}

type TableHeadProps = React.ComponentProps<"th"> & {
  // Coluna ordenável: ganha os fundos de hover/pressed do UIKIT (o azul
  // interativo a 16% e a 45%) e o cursor de clique. Encaixe o gatilho de
  // ordenação como children.
  sortable?: boolean
}

// th: fundo alternativo (gray-5) e rótulo em semibold no azul interativo — é
// assim que o UIKIT distingue o cabeçalho do corpo da tabela.
function TableHead({ className, sortable = false, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      data-sortable={sortable ? "true" : undefined}
      className={cn(
        "bg-[var(--background-alternative)] text-left align-middle",
        "text-[color:var(--interactive-light)]",
        "[font-weight:var(--font-weight-semi-bold)]",
        "px-[var(--table-padding)] py-[var(--table-row-size)]",
        sortable && [
          "cursor-pointer select-none",
          "hover:[background-image:var(--hover-effect)]",
          "active:[background-image:var(--pressed-effect)]",
          // O gatilho de ordenação acompanha o rótulo, alinhado à direita.
          "[&>*]:align-middle",
        ],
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
        "align-middle text-[color:var(--color)] [font-weight:var(--font-weight-medium)]",
        "px-[var(--table-padding)] py-[var(--table-row-size)]",
        className
      )}
      {...props}
    />
  )
}

// caption: o DS a mantém no DOM para leitores de tela, mas fora da tela — o
// título visível do bloco é o TableTitle da barra de topo.
function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "absolute z-[-1] h-px w-px overflow-hidden opacity-0",
        className
      )}
      {...props}
    />
  )
}

export {
  TableContainer,
  TableTopBar,
  TableTitle,
  TableActions,
  TableBottomBar,
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
