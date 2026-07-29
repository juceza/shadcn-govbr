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

  it("não tem violações de acessibilidade quando aberto", async () => {
    const { baseElement } = render(<Sample defaultOpen />)
    expect(await axe(baseElement)).toHaveNoViolations()
  })
})
