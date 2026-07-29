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
