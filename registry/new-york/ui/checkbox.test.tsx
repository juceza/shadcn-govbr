import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Checkbox } from "./checkbox"

describe("Checkbox (shadcn-govbr)", () => {
  it("renderiza com role checkbox e nome acessível via aria-label", () => {
    render(<Checkbox aria-label="Aceito os termos" />)
    expect(
      screen.getByRole("checkbox", { name: "Aceito os termos" })
    ).toBeInTheDocument()
  })

  it("associa a um <label> pelo htmlFor/id", () => {
    render(
      <div>
        <Checkbox id="termos" />
        <label htmlFor="termos">Aceito os termos</label>
      </div>
    )
    expect(
      screen.getByRole("checkbox", { name: "Aceito os termos" })
    ).toBeInTheDocument()
  })

  it("alterna marcado/desmarcado ao clicar", async () => {
    render(<Checkbox aria-label="Opção" />)
    const cb = screen.getByRole("checkbox", { name: "Opção" })
    expect(cb).toHaveAttribute("aria-checked", "false")
    await userEvent.click(cb)
    expect(cb).toHaveAttribute("aria-checked", "true")
    await userEvent.click(cb)
    expect(cb).toHaveAttribute("aria-checked", "false")
  })

  it("é operável por teclado (espaço alterna)", async () => {
    render(<Checkbox aria-label="Opção" />)
    const cb = screen.getByRole("checkbox", { name: "Opção" })
    cb.focus()
    await userEvent.keyboard(" ")
    expect(cb).toHaveAttribute("aria-checked", "true")
  })

  it("expõe estado indeterminado como aria-checked='mixed'", () => {
    render(<Checkbox aria-label="Selecionar tudo" checked="indeterminate" />)
    expect(screen.getByRole("checkbox", { name: "Selecionar tudo" })).toHaveAttribute(
      "aria-checked",
      "mixed"
    )
  })

  it("não dispara mudança quando desabilitado", async () => {
    const onCheckedChange = vi.fn()
    render(
      <Checkbox aria-label="Opção" disabled onCheckedChange={onCheckedChange} />
    )
    await userEvent.click(screen.getByRole("checkbox", { name: "Opção" }))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it("marcado mantém a caixa clara e pinta apenas a marca", () => {
    render(<Checkbox aria-label="Opção" checked />)
    const cb = screen.getByRole("checkbox", { name: "Opção" })
    // A marca herda --selected do controle…
    expect(cb.className).toContain("text-[var(--selected)]")
    // …e o fundo azul é exclusividade do estado indeterminado.
    expect(cb.className).not.toContain("data-[state=checked]:bg-[var(--selected)]")
    expect(cb.className).toContain("bg-[var(--background-light)]")
  })

  it("indeterminado preenche a caixa e inverte a marca", () => {
    render(<Checkbox aria-label="Selecionar tudo" checked="indeterminate" />)
    const cb = screen.getByRole("checkbox", { name: "Selecionar tudo" })
    expect(cb.className).toContain("data-[state=indeterminate]:bg-[var(--selected)]")
    expect(cb.className).toContain(
      "data-[state=indeterminate]:text-[var(--background-light)]"
    )
  })

  it("marca aria-invalid quando inválido", () => {
    render(<Checkbox aria-label="Opção" aria-invalid />)
    expect(screen.getByRole("checkbox", { name: "Opção" })).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })

  it("o estado válido leva a borda para --success", () => {
    render(<Checkbox aria-label="Opção" valid />)
    const cb = screen.getByRole("checkbox", { name: "Opção" })
    expect(cb).toHaveAttribute("data-valid")
    expect(cb.className).toContain("data-[valid]:[--border-color:var(--success)]")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <div>
        <Checkbox id="a11y" />
        <label htmlFor="a11y">Rótulo acessível</label>
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
