import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { MagicButton } from "./magic-button"

describe("MagicButton (shadcn-govbr)", () => {
  it("renderiza um <button> com nome acessível via aria-label", () => {
    render(
      <MagicButton aria-label="Ações rápidas">
        <svg className="svg-inline--fa" aria-hidden="true" focusable="false" />
      </MagicButton>
    )
    expect(
      screen.getByRole("button", { name: "Ações rápidas" })
    ).toBeInTheDocument()
  })

  it("dispara onClick quando habilitado", async () => {
    const onClick = vi.fn()
    render(
      <MagicButton aria-label="Abrir" onClick={onClick}>
        <svg className="svg-inline--fa" aria-hidden="true" />
      </MagicButton>
    )
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("não dispara onClick quando desabilitado", async () => {
    const onClick = vi.fn()
    render(
      <MagicButton aria-label="Abrir" disabled onClick={onClick}>
        <svg className="svg-inline--fa" aria-hidden="true" />
      </MagicButton>
    )
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }))
    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "Abrir" })).toBeDisabled()
  })

  it("aplica o tamanho large no anel e no botão", () => {
    render(
      <MagicButton aria-label="Grande" size="large">
        <svg className="svg-inline--fa" aria-hidden="true" />
      </MagicButton>
    )
    const btn = screen.getByRole("button", { name: "Grande" })
    expect(btn.style.width).toBe("var(--spacing-scale-6xh)")
    const support = btn.parentElement as HTMLElement
    expect(support.style.width).toBe("var(--spacing-scale-9x)")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <MagicButton aria-label="Ações">
        <svg className="svg-inline--fa" aria-hidden="true" focusable="false" />
      </MagicButton>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
