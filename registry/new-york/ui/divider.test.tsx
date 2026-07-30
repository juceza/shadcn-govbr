import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import { Divider } from "./divider"

describe("Divider (shadcn-govbr)", () => {
  it("renderiza um separador decorativo por padrão (horizontal)", () => {
    render(<Divider data-testid="d" />)
    const el = screen.getByTestId("d")
    // Radix Separator decorativo → role none/presentation, sem entrar na a11y tree.
    expect(el).toHaveAttribute("data-orientation", "horizontal")
    expect(el.className).toContain("[border-top-width:var(--divider-size)]")
  })

  it("aplica orientação vertical", () => {
    render(<Divider data-testid="d" orientation="vertical" />)
    expect(screen.getByTestId("d")).toHaveAttribute(
      "data-orientation",
      "vertical"
    )
  })

  it.each(
    [
      ["sm", "var(--surface-width-sm)"],
      ["md", "var(--surface-width-md)"],
      ["lg", "var(--surface-width-lg)"],
    ] as const
  )("mapeia a espessura %s para o token correto", (sizeName, token) => {
    render(<Divider data-testid="d" size={sizeName} />)
    expect(screen.getByTestId("d").style.getPropertyValue("--divider-size")).toBe(
      token
    )
  })

  it("usa traço tracejado quando dashed", () => {
    render(<Divider data-testid="d" dashed />)
    expect(
      screen.getByTestId("d").style.getPropertyValue("--divider-border-style")
    ).toBe("dashed")
  })

  it("inverted troca o token --border-color para --pure-0", () => {
    render(<Divider data-testid="d" inverted />)
    expect(
      screen.getByTestId("d").style.getPropertyValue("--border-color")
    ).toBe("var(--pure-0)")
  })

  it("sem inverted a linha segue em --border-color do tema", () => {
    render(<Divider data-testid="d" />)
    expect(
      screen.getByTestId("d").style.getPropertyValue("--border-color")
    ).toBe("")
  })

  it("a variante com rótulo também expõe data-slot e aceita inverted", () => {
    render(
      <Divider inverted data-testid="d">
        ou
      </Divider>
    )
    const sep = screen.getByTestId("d")
    expect(sep).toHaveAttribute("data-slot", "divider")
    expect(sep.style.getPropertyValue("--border-color")).toBe("var(--pure-0)")
  })

  it("variante com rótulo expõe role='separator' e mostra o conteúdo", () => {
    render(<Divider>ou</Divider>)
    const sep = screen.getByRole("separator")
    expect(sep).toHaveTextContent("ou")
    expect(sep).toHaveAttribute("aria-orientation", "horizontal")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <div>
        <p>Antes</p>
        <Divider />
        <p>Depois</p>
        <Divider>ou</Divider>
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
