import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Button } from "./button"

describe("Button (shadcn-govbr)", () => {
  it("renderiza como <button> com nome acessível vindo do conteúdo", () => {
    render(<Button>Enviar</Button>)
    const btn = screen.getByRole("button", { name: "Enviar" })
    expect(btn).toBeInTheDocument()
  })

  it("dispara onClick quando habilitado", async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Salvar</Button>)
    await userEvent.click(screen.getByRole("button", { name: "Salvar" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("não dispara onClick quando desabilitado", async () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Salvar
      </Button>
    )
    await userEvent.click(screen.getByRole("button", { name: "Salvar" }))
    expect(onClick).not.toHaveBeenCalled()
  })

  it("aplica o fundo --active no estado 'actived' do UIKIT", () => {
    render(<Button active>Filtro</Button>)
    expect(
      screen.getByRole("button", { name: "Filtro" }).className
    ).toContain("bg-[var(--active)]")
  })

  it("mantém hover quando renderizado como link (asChild)", () => {
    render(
      <Button asChild>
        <a href="/servicos">Serviços</a>
      </Button>
    )
    // `:enabled` não casa com <a>; o seletor precisa ser :not(:disabled).
    const link = screen.getByRole("link", { name: "Serviços" })
    expect(link.className).toContain("[&:not(:disabled):hover]")
    expect(link.className).not.toContain("enabled:hover")
  })

  describe("estado loading", () => {
    it("marca aria-busy, desabilita e bloqueia clique, mantendo o nome acessível", async () => {
      const onClick = vi.fn()
      render(
        <Button loading onClick={onClick}>
          Salvar
        </Button>
      )
      const btn = screen.getByRole("button", { name: "Salvar" })
      expect(btn).toHaveAttribute("aria-busy", "true")
      expect(btn).toBeDisabled()
      await userEvent.click(btn)
      expect(onClick).not.toHaveBeenCalled()
    })

    it("expõe o spinner como decorativo (aria-hidden)", () => {
      render(<Button loading>Salvar</Button>)
      const spinner = document.querySelector('[data-slot="button-spinner"]')
      expect(spinner).not.toBeNull()
      expect(spinner).toHaveAttribute("aria-hidden", "true")
    })
  })

  it("com asChild, delega o elemento (ex.: link com role e nome corretos)", () => {
    render(
      <Button asChild variant="secondary">
        <a href="/servicos">Serviços</a>
      </Button>
    )
    const link = screen.getByRole("link", { name: "Serviços" })
    expect(link).toHaveAttribute("href", "/servicos")
  })

  it("botão apenas com ícone exige nome acessível via aria-label", async () => {
    render(
      <Button circle aria-label="Buscar">
        <svg aria-hidden="true" focusable="false" />
      </Button>
    )
    const btn = screen.getByRole("button", { name: "Buscar" })
    expect(await axe(btn)).toHaveNoViolations()
  })

  it.each(
    ["primary", "secondary", "tertiary", "danger", "success", "warning", "info"] as const
  )("variante %s não tem violações de acessibilidade", async (variant) => {
    const { container } = render(<Button variant={variant}>Ação</Button>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
