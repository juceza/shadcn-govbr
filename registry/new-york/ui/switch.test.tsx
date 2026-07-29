import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Switch } from "./switch"

describe("Switch (shadcn-govbr)", () => {
  it("renderiza com role switch e nome acessível", () => {
    render(<Switch aria-label="Notificações" />)
    expect(
      screen.getByRole("switch", { name: "Notificações" })
    ).toBeInTheDocument()
  })

  it("alterna ligado/desligado ao clicar", async () => {
    render(<Switch aria-label="Ativo" />)
    const sw = screen.getByRole("switch", { name: "Ativo" })
    expect(sw).toHaveAttribute("aria-checked", "false")
    await userEvent.click(sw)
    expect(sw).toHaveAttribute("aria-checked", "true")
    await userEvent.click(sw)
    expect(sw).toHaveAttribute("aria-checked", "false")
  })

  it("é operável por teclado (Espaço alterna)", async () => {
    render(<Switch aria-label="Ativo" />)
    const sw = screen.getByRole("switch", { name: "Ativo" })
    sw.focus()
    await userEvent.keyboard(" ")
    expect(sw).toHaveAttribute("aria-checked", "true")
  })

  it("respeita o estado controlado", () => {
    render(<Switch aria-label="Ativo" checked onCheckedChange={() => {}} />)
    expect(screen.getByRole("switch", { name: "Ativo" })).toBeChecked()
  })

  it("não alterna quando desabilitado", async () => {
    const onCheckedChange = vi.fn()
    render(
      <Switch aria-label="Ativo" disabled onCheckedChange={onCheckedChange} />
    )
    await userEvent.click(screen.getByRole("switch", { name: "Ativo" }))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it("aplica o tamanho large", () => {
    render(<Switch aria-label="Ativo" size="large" />)
    expect(screen.getByRole("switch", { name: "Ativo" }).className).toContain(
      "w-[64px]"
    )
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <div>
        <Switch id="s" />
        <label htmlFor="s">Receber e-mails</label>
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
