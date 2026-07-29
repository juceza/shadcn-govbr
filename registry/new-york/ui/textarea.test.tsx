import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Textarea } from "./textarea"

describe("Textarea (shadcn-govbr)", () => {
  it("renderiza um campo associável a um rótulo", () => {
    render(
      <div>
        <label htmlFor="obs">Observações</label>
        <Textarea id="obs" />
      </div>
    )
    expect(screen.getByLabelText("Observações")).toBeInTheDocument()
  })

  it("aceita digitação em múltiplas linhas", async () => {
    render(<Textarea aria-label="Mensagem" />)
    const ta = screen.getByRole("textbox", { name: "Mensagem" })
    await userEvent.type(ta, "linha 1{enter}linha 2")
    expect(ta).toHaveValue("linha 1\nlinha 2")
  })

  it.each(
    [
      ["success", "var(--success)"],
      ["danger", "var(--danger)"],
      ["warning", "var(--warning)"],
      ["info", "var(--info)"],
    ] as const
  )("aplica a borda de feedback %s", (status, cor) => {
    render(<Textarea aria-label="Campo" status={status} />)
    const ta = screen.getByRole("textbox", { name: "Campo" })
    expect(ta).toHaveAttribute("data-status", status)
    expect(ta.className).toContain(`[border-color:${cor}]`)
    expect(ta.className).toContain("[border-width:var(--surface-width-md)]")
  })

  it("aplica o tamanho medium por padrão", () => {
    render(<Textarea aria-label="Campo" />)
    expect(screen.getByRole("textbox", { name: "Campo" }).className).toContain(
      "p-[var(--spacing-scale-baseh)]"
    )
  })

  it.each(
    [
      ["small", "p-[var(--spacing-scale-base)]"],
      ["large", "p-[var(--spacing-scale-2x)]"],
    ] as const
  )("aplica o tamanho %s", (textareaSize, cls) => {
    render(<Textarea aria-label="Campo" textareaSize={textareaSize} />)
    expect(screen.getByRole("textbox", { name: "Campo" }).className).toContain(cls)
  })

  it("reflete o estado inválido via aria-invalid", () => {
    render(<Textarea aria-label="Campo" aria-invalid />)
    expect(screen.getByRole("textbox", { name: "Campo" })).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  })

  it("não aceita digitação quando desabilitado", async () => {
    const onChange = vi.fn()
    render(<Textarea aria-label="Campo" disabled onChange={onChange} />)
    await userEvent.type(screen.getByRole("textbox", { name: "Campo" }), "x")
    expect(onChange).not.toHaveBeenCalled()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <div>
        <label htmlFor="a11y">Comentário</label>
        <Textarea id="a11y" />
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
