import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Item } from "./item"

describe("Item (shadcn-govbr)", () => {
  it("renderiza como <div> com o conteúdo", () => {
    render(<Item>Conteúdo</Item>)
    const el = screen.getByText("Conteúdo")
    expect(el.tagName).toBe("DIV")
    expect(el).toHaveAttribute("data-slot", "item")
  })

  it("não marca data-interactive por padrão", () => {
    render(<Item data-testid="i">x</Item>)
    expect(screen.getByTestId("i")).not.toHaveAttribute("data-interactive")
  })

  it("marca data-interactive e aplica cursor quando interativo", () => {
    render(
      <Item data-testid="i" interactive>
        x
      </Item>
    )
    const el = screen.getByTestId("i")
    expect(el).toHaveAttribute("data-interactive", "true")
    expect(el.className).toContain("cursor-pointer")
  })

  it("serve os tokens de padding e de foco do .br-item", () => {
    render(<Item data-testid="i">x</Item>)
    const el = screen.getByTestId("i")
    expect(el.className).toContain("[--item-padding-x:var(--spacing-scale-2x)]")
    expect(el.className).toContain("px-[var(--item-padding-x)]")
    expect(el.className).toContain("[--focus-offset:calc(var(--focus-width)*-1)]")
  })

  it("selected pinta o fundo com --selected e troca a tinta para clara", () => {
    render(
      <Item data-testid="i" selected>
        x
      </Item>
    )
    const el = screen.getByTestId("i")
    expect(el).toHaveAttribute("data-selected", "true")
    expect(el.className).toContain("bg-[var(--selected)]")
    expect(el.className).toContain("[--color:var(--color-dark)]")
  })

  it("active pinta o fundo com --active e troca a tinta para clara", () => {
    render(
      <Item data-testid="i" active>
        x
      </Item>
    )
    const el = screen.getByTestId("i")
    expect(el).toHaveAttribute("data-active", "true")
    expect(el.className).toContain("bg-[var(--active)]")
    expect(el.className).toContain("[--color:var(--color-dark)]")
  })

  it("interativo tem sobreposição de pressed além do hover", () => {
    render(
      <Item data-testid="i" interactive>
        x
      </Item>
    )
    expect(screen.getByTestId("i").className).toContain(
      "[&:not(:disabled):active]:[background-image:linear-gradient(rgba(var(--color-rgb),var(--pressed)),rgba(var(--color-rgb),var(--pressed)))]"
    )
  })

  it("com asChild delega o elemento (ex.: <button> clicável)", async () => {
    const onClick = vi.fn()
    render(
      <Item asChild interactive>
        <button onClick={onClick}>Selecionar</button>
      </Item>
    )
    const btn = screen.getByRole("button", { name: "Selecionar" })
    await userEvent.click(btn)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("com asChild pode virar item de lista semântico", () => {
    render(
      <ul>
        <Item asChild>
          <li>Primeiro</li>
        </Item>
      </ul>
    )
    expect(screen.getByRole("listitem")).toHaveTextContent("Primeiro")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <ul>
        <Item asChild>
          <li>Item acessível</li>
        </Item>
      </ul>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
