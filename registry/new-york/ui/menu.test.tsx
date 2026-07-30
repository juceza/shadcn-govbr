import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Menu,
  MenuTrigger,
  MenuContent,
  MenuBody,
  MenuItem,
  MenuFolder,
  MenuFooter,
} from "./menu"

function Sample({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <Menu defaultOpen={defaultOpen}>
      <MenuTrigger>Abrir menu</MenuTrigger>
      <MenuContent title="Navegação">
        <MenuBody>
          <MenuItem href="/inicio">Início</MenuItem>
          <MenuFolder title="Serviços">
            <MenuItem href="/servicos/a">Serviço A</MenuItem>
            <MenuItem href="/servicos/b">Serviço B</MenuItem>
          </MenuFolder>
        </MenuBody>
        <MenuFooter>
          <div>rodapé do menu</div>
        </MenuFooter>
      </MenuContent>
    </Menu>
  )
}

describe("Menu (shadcn-govbr)", () => {
  it("abre o drawer a partir do gatilho e expõe um diálogo rotulado", async () => {
    render(<Sample />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }))
    expect(
      screen.getByRole("dialog", { name: "Navegação" })
    ).toBeInTheDocument()
  })

  it("renderiza itens de navegação como links", async () => {
    render(<Sample defaultOpen />)
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute(
      "href",
      "/inicio"
    )
  })

  it("a pasta é colapsável e começa fechada", async () => {
    render(<Sample defaultOpen />)
    const folder = screen.getByText("Serviços").closest("details")
    expect(folder).not.toHaveAttribute("open")
    await userEvent.click(screen.getByText("Serviços"))
    expect(folder).toHaveAttribute("open")
    expect(screen.getByRole("link", { name: "Serviço A" })).toBeInTheDocument()
  })

  it("fecha ao acionar o botão de fechar", async () => {
    render(<Sample defaultOpen />)
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Fechar menu" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("fecha com Escape (foco preso do Dialog)", async () => {
    render(<Sample defaultOpen />)
    await userEvent.keyboard("{Escape}")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("a linha corrente usa --active com a tinta clara do DS", async () => {
    render(
      <Menu defaultOpen>
        <MenuContent title="Navegação">
          <MenuBody>
            <MenuItem href="/inicio" active>
              Início
            </MenuItem>
          </MenuBody>
        </MenuContent>
      </Menu>
    )
    const link = await screen.findByRole("link", { name: "Início" })
    expect(link).toHaveAttribute("data-active", "true")
    expect(link).toHaveAttribute("aria-current", "page")
    expect(link.className).toContain("bg-[var(--active)]")
    expect(link.className).toContain("[--interactive:var(--color-dark)]")
  })

  it("a linha desabilitada usa --disabled e bloqueia eventos", async () => {
    render(
      <Menu defaultOpen>
        <MenuContent title="Navegação">
          <MenuBody>
            <MenuItem href="/inicio" disabled>
              Início
            </MenuItem>
          </MenuBody>
        </MenuContent>
      </Menu>
    )
    const link = await screen.findByRole("link", { name: "Início" })
    expect(link).toHaveAttribute("aria-disabled", "true")
    expect(link.className).toContain("aria-disabled:[opacity:var(--disabled)]")
  })

  it("a densidade escolhe o --menu-item-padding do DS", async () => {
    render(
      <Menu defaultOpen>
        <MenuContent title="Navegação" density="large">
          <MenuBody>
            <MenuItem href="/inicio">Início</MenuItem>
          </MenuBody>
        </MenuContent>
      </Menu>
    )
    const painel = await screen.findByRole("dialog")
    expect(painel.className).toContain(
      "[--menu-item-padding:var(--menu-item-large)]"
    )
    expect(painel.className).toContain("[--menu-item-large:var(--spacing-scale-3x)]")
    const link = screen.getByRole("link", { name: "Início" })
    expect(link.className).toContain("p-[var(--menu-item-padding)]")
  })

  it("não tem violações de acessibilidade quando aberto", async () => {
    const { baseElement } = render(<Sample defaultOpen />)
    expect(await axe(baseElement)).toHaveNoViolations()
  })
})
