import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Input } from "./input"

describe("Input (shadcn-govbr)", () => {
  it("renderiza um campo de texto associável a um rótulo", () => {
    render(
      <div>
        <label htmlFor="nome">Nome</label>
        <Input id="nome" />
      </div>
    )
    expect(screen.getByLabelText("Nome")).toBeInTheDocument()
  })

  it("aceita digitação do usuário", async () => {
    render(<Input aria-label="Busca" />)
    const input = screen.getByRole("textbox", { name: "Busca" })
    await userEvent.type(input, "certidão")
    expect(input).toHaveValue("certidão")
  })

  it.each(
    [
      ["success", "var(--success)"],
      ["danger", "var(--danger)"],
      ["warning", "var(--warning)"],
      ["info", "var(--info)"],
    ] as const
  )("aplica a borda de feedback %s", (status, cor) => {
    render(<Input aria-label="Campo" status={status} />)
    const input = screen.getByRole("textbox", { name: "Campo" })
    expect(input).toHaveAttribute("data-status", status)
    expect(input.className).toContain(`[border-color:${cor}]`)
    expect(input.className).toContain("[border-width:var(--surface-width-md)]")
  })

  it("o campo de destaque usa o fundo cinza e dispensa a borda", () => {
    render(<Input aria-label="Buscar" inputSize="highlight" />)
    const cls = screen.getByRole("textbox", { name: "Buscar" }).className
    expect(cls).toContain("bg-[var(--gray-2)]")
    expect(cls).toContain("[border-color:transparent]")
  })

  it("aplica o tamanho medium por padrão", () => {
    render(<Input aria-label="Campo" />)
    expect(screen.getByRole("textbox", { name: "Campo" }).className).toContain(
      "h-[var(--spacing-scale-5x)]"
    )
  })

  it.each(
    [
      ["small", "h-[var(--spacing-scale-4x)]"],
      ["large", "h-[var(--spacing-scale-6x)]"],
      ["highlight", "h-[var(--spacing-scale-7x)]"],
    ] as const
  )("aplica o tamanho %s", (inputSize, cls) => {
    render(<Input aria-label="Campo" inputSize={inputSize} />)
    expect(screen.getByRole("textbox", { name: "Campo" }).className).toContain(cls)
  })

  it("reflete o estado inválido via aria-invalid", () => {
    render(<Input aria-label="Campo" aria-invalid />)
    expect(screen.getByRole("textbox", { name: "Campo" })).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })

  it("não aceita digitação quando desabilitado", async () => {
    const onChange = vi.fn()
    render(<Input aria-label="Campo" disabled onChange={onChange} />)
    const input = screen.getByRole("textbox", { name: "Campo" })
    await userEvent.type(input, "x")
    expect(onChange).not.toHaveBeenCalled()
    expect(input).toBeDisabled()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <div>
        <label htmlFor="a11y">Rótulo</label>
        <Input id="a11y" />
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
