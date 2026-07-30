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

  it("aplica o tamanho large escolhendo os tokens do DS", () => {
    render(
      <MagicButton aria-label="Grande" size="large">
        <svg className="svg-inline--fa" aria-hidden="true" />
      </MagicButton>
    )
    const btn = screen.getByRole("button", { name: "Grande" })
    const support = btn.parentElement as HTMLElement
    expect(support.className).toContain("[--magic-size:var(--magic-large)]")
    expect(support.className).toContain(
      "[--magic-support-size:var(--magic-support-large)]"
    )
    expect(support.className).toContain("[--magic-large:var(--spacing-scale-6xh)]")
    // O anel é feito de padding, como no DS, e vive na camada do FAB.
    expect(support.className).toContain(
      "p-[calc((var(--magic-support-size)-var(--magic-size))*0.5)]"
    )
    expect(support.className).toContain("z-[var(--magic-z-index)]")
    expect(btn.className).toContain("h-[var(--magic-size)]")
  })

  it("o circular trava a largura; a pílula deixa o rótulo crescer", () => {
    const { rerender } = render(
      <MagicButton aria-label="Adicionar">
        <svg className="svg-inline--fa" aria-hidden="true" />
      </MagicButton>
    )
    let btn = screen.getByRole("button", { name: "Adicionar" })
    expect(btn.className).toContain("w-[var(--magic-size)]")
    rerender(
      <MagicButton circle={false}>
        <svg className="svg-inline--fa" aria-hidden="true" />
        Rótulo
      </MagicButton>
    )
    btn = screen.getByRole("button", { name: "Rótulo" })
    expect(btn.className).toContain("min-w-[var(--magic-size)]")
    expect(btn.className).not.toContain("w-[var(--magic-size)] p-0")
  })

  it("tem sobreposição de hover e de pressed, e o foco fora do anel", () => {
    render(
      <MagicButton aria-label="Adicionar">
        <svg className="svg-inline--fa" aria-hidden="true" />
      </MagicButton>
    )
    const btn = screen.getByRole("button", { name: "Adicionar" })
    expect(btn.className).toContain("[&:not(:disabled):hover]")
    expect(btn.className).toContain("[&:not(:disabled):active]")
    expect(btn.className).toContain(
      "[--focus-offset:calc((var(--magic-support-size)-var(--magic-size))*0.5+4px)]"
    )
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
