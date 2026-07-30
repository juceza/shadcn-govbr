import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Switch, SwitchStatus } from "./switch"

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

  it("aplica o tamanho large servindo os tokens do DS", () => {
    render(<Switch aria-label="Ativo" size="large" />)
    const className = screen.getByRole("switch", { name: "Ativo" }).className
    expect(className).toContain("[--switch-width:var(--switch-width-large)]")
    expect(className).toContain(
      "[--switch-toggle-size:var(--switch-toggle-large)]"
    )
  })

  it("não usa o atalho `border` (que o tailwind-merge não resolve)", () => {
    render(<Switch aria-label="Ativo" />)
    const className = screen.getByRole("switch", { name: "Ativo" }).className
    expect(className).toContain("[border-color:var(--border-color)]")
    expect(className).toContain("[border-width:var(--surface-width-sm)]")
    expect(className.split(/\s+/)).not.toContain("border")
  })

  it("não desenha a marca por padrão e desenha com `icon`", () => {
    const { container, rerender } = render(<Switch aria-label="Ativo" />)
    expect(container.querySelector("svg")).toBeNull()
    rerender(<Switch aria-label="Ativo" icon />)
    const svg = container.querySelector("svg")
    expect(svg).not.toBeNull()
    // Ícone decorativo
    expect(svg).toHaveAttribute("aria-hidden", "true")
  })

  it("SwitchStatus mostra os dois rótulos de estado sem estado próprio", async () => {
    render(
      <div>
        <Switch aria-label="Ativo" />
        <SwitchStatus />
      </div>
    )
    // Ambos existem no DOM; qual aparece é decidido em CSS pelo `peer`.
    expect(screen.getByText("Ligado")).toBeInTheDocument()
    expect(screen.getByText("Desligado")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("switch", { name: "Ativo" }))
    expect(screen.getByRole("switch", { name: "Ativo" })).toBeChecked()
  })

  it("SwitchStatus aceita textos customizados", () => {
    render(
      <div>
        <Switch aria-label="Ativo" />
        <SwitchStatus enabled="Sim" disabled="Não" />
      </div>
    )
    expect(screen.getByText("Sim")).toBeInTheDocument()
    expect(screen.getByText("Não")).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <div>
        <Switch id="s" icon />
        <SwitchStatus />
        <label htmlFor="s">Receber e-mails</label>
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
