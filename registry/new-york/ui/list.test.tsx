import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import { List, ListHeader } from "./list"
import { Item } from "./item"

describe("List (shadcn-govbr)", () => {
  it("renderiza como <ul> (role list) agrupando itens", () => {
    render(
      <List aria-label="Serviços">
        <Item asChild>
          <li>Um</li>
        </Item>
        <Item asChild>
          <li>Dois</li>
        </Item>
      </List>
    )
    const list = screen.getByRole("list", { name: "Serviços" })
    expect(list.tagName).toBe("UL")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })

  it("marca orientação vertical por padrão e horizontal quando pedido", () => {
    const { rerender } = render(<List data-testid="l" />)
    expect(screen.getByTestId("l")).toHaveAttribute("data-orientation", "vertical")
    rerender(<List data-testid="l" horizontal />)
    expect(screen.getByTestId("l")).toHaveAttribute(
      "data-orientation",
      "horizontal"
    )
  })

  it("na horizontal o cabeçalho ocupa a fileira e as linhas dividem o espaço", () => {
    render(<List data-testid="l" horizontal />)
    const cls = screen.getByTestId("l").className
    expect(cls).toContain("[&>[data-slot=list-header]]:w-full")
    expect(cls).toContain("[&>[data-slot=item]]:flex-1")
    expect(cls).toContain("[&>[data-slot=item]]:min-h-[56px]")
  })

  it("recua e anima a sublista, como o DS", () => {
    render(<List data-testid="l" />)
    const cls = screen.getByTestId("l").className
    expect(cls).toContain(
      "[&_[data-slot=list]_[data-slot=item]]:px-[var(--spacing-scale-3x)]"
    )
    expect(cls).toContain("[&_[data-slot=list]]:overflow-hidden")
  })

  it.each(
    [
      ["one", "h-[2em]"],
      ["two", "h-[4em]"],
      ["three", "h-[6em]"],
    ] as const
  )("a densidade %s fixa a altura das linhas", (lines, altura) => {
    render(<List data-testid="l" lines={lines} />)
    const el = screen.getByTestId("l")
    expect(el).toHaveAttribute("data-lines", lines)
    expect(el.className).toContain(`[&_[data-slot=item]]:${altura}`)
  })

  it("ListHeader exibe o título do grupo", () => {
    render(<ListHeader>Categorias</ListHeader>)
    expect(screen.getByText("Categorias")).toBeInTheDocument()
  })

  it("com asChild pode virar <nav>/<ol> conforme a semântica", () => {
    render(
      <List asChild aria-label="Passos">
        <ol>
          <Item asChild>
            <li>Passo 1</li>
          </Item>
        </ol>
      </List>
    )
    const list = screen.getByRole("list", { name: "Passos" })
    expect(list.tagName).toBe("OL")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <section aria-label="Menu">
        <ListHeader>Serviços</ListHeader>
        <List>
          <Item asChild>
            <li>Item acessível</li>
          </Item>
        </List>
      </section>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
