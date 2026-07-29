import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Table,
  TableContainer,
  TableTopBar,
  TableTitle,
  TableActions,
  TableBottomBar,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "./table"

function Sample() {
  return (
    <Table>
      <TableCaption>Servidores</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Nome</TableHead>
          <TableHead>Órgão</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Ana</TableCell>
          <TableCell>SERPRO</TableCell>
        </TableRow>
        <TableRow data-state="selected">
          <TableCell>Bruno</TableCell>
          <TableCell>INSS</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

describe("Table (shadcn-govbr)", () => {
  it("renderiza uma tabela com cabeçalhos e células semânticas", () => {
    render(<Sample />)
    expect(screen.getByRole("table")).toBeInTheDocument()
    expect(screen.getAllByRole("columnheader")).toHaveLength(2)
    expect(screen.getByRole("columnheader", { name: "Nome" })).toBeInTheDocument()
    expect(screen.getByRole("cell", { name: "SERPRO" })).toBeInTheDocument()
  })

  it("associa a legenda à tabela", () => {
    render(<Sample />)
    expect(screen.getByText("Servidores").tagName).toBe("CAPTION")
  })

  it("marca a linha selecionada via data-state", () => {
    render(<Sample />)
    const selected = screen
      .getByRole("cell", { name: "Bruno" })
      .closest("tr") as HTMLElement
    expect(selected).toHaveAttribute("data-state", "selected")
  })

  it("cabeçalhos usam o fundo alternativo do DS", () => {
    render(<Sample />)
    expect(
      screen.getByRole("columnheader", { name: "Nome" }).className
    ).toContain("bg-[var(--background-alternative)]")
  })

  it("envolve a tabela num container com rolagem horizontal", () => {
    render(<Sample />)
    const container = screen.getByRole("table").parentElement as HTMLElement
    expect(container).toHaveAttribute("data-slot", "table-container")
    expect(container.className).toContain("overflow-x-auto")
  })

  it("marca a coluna ordenável", () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead sortable>Nome</TableHead>
            <TableHead>Órgão</TableHead>
          </TableRow>
        </TableHeader>
      </Table>
    )
    expect(screen.getByRole("columnheader", { name: "Nome" })).toHaveAttribute(
      "data-sortable",
      "true"
    )
    expect(
      screen.getByRole("columnheader", { name: "Órgão" })
    ).not.toHaveAttribute("data-sortable")
  })

  it("aplica a densidade das linhas", () => {
    render(
      <Table size="large">
        <TableBody>
          <TableRow>
            <TableCell>Ana</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    expect(screen.getByRole("table").className).toContain(
      "[--table-row-size:var(--spacing-scale-3x)]"
    )
  })

  it("compõe a casca com barra de topo e de rodapé", () => {
    render(
      <TableContainer>
        <TableTopBar>
          <TableTitle>Solicitações</TableTitle>
          <TableActions>
            <button type="button" aria-label="Buscar">
              buscar
            </button>
          </TableActions>
        </TableTopBar>
        <Sample />
        <TableBottomBar>1-2 de 2 itens</TableBottomBar>
      </TableContainer>
    )
    expect(screen.getByText("Solicitações")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Buscar" })).toBeInTheDocument()
    expect(screen.getByText("1-2 de 2 itens")).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
