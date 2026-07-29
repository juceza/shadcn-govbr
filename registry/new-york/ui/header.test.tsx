import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Header,
  HeaderTop,
  HeaderBottom,
  HeaderLogo,
  HeaderSign,
  HeaderActions,
  HeaderLinks,
  HeaderFunctions,
  HeaderMenu,
  HeaderInfo,
  HeaderTitle,
  HeaderSubtitle,
  HeaderSearch,
} from "./header"
import { Input } from "./input"
import { Menu, MenuTrigger, MenuContent, MenuBody, MenuItem } from "./menu"

function Sample() {
  return (
    <Header>
      <HeaderTop>
        <HeaderLogo>
          <img src="/gov.svg" alt="Governo Federal" />
          <HeaderSign>Ministério de Exemplo</HeaderSign>
        </HeaderLogo>
        <HeaderActions>
          <HeaderLinks aria-label="Acesso rápido">
            <a href="/acesso">Acessibilidade</a>
          </HeaderLinks>
          <HeaderFunctions>
            <button type="button" aria-label="Órgãos do governo">
              ⠿
            </button>
          </HeaderFunctions>
        </HeaderActions>
      </HeaderTop>
      <HeaderBottom>
        <HeaderMenu>
          <Menu>
            <MenuTrigger aria-label="Abrir menu">≡</MenuTrigger>
            <MenuContent title="Navegação">
              <MenuBody>
                <MenuItem href="/inicio">Início</MenuItem>
              </MenuBody>
            </MenuContent>
          </Menu>
          <HeaderInfo>
            <HeaderTitle>Portal de Exemplo</HeaderTitle>
            <HeaderSubtitle>Serviços digitais</HeaderSubtitle>
          </HeaderInfo>
        </HeaderMenu>
        <HeaderSearch aria-label="Buscar no portal">
          <Input placeholder="O que você procura?" aria-label="Buscar" />
        </HeaderSearch>
      </HeaderBottom>
    </Header>
  )
}

describe("Header (shadcn-govbr)", () => {
  it("expõe a região de banner com título e assinatura", () => {
    render(<Sample />)
    expect(screen.getByRole("banner")).toBeInTheDocument()
    expect(screen.getByText("Portal de Exemplo")).toBeInTheDocument()
    expect(screen.getByText("Ministério de Exemplo")).toBeInTheDocument()
  })

  it("expõe a busca como landmark de search com o Input encaixado", () => {
    render(<Sample />)
    const search = screen.getByRole("search")
    expect(search).toBeInTheDocument()
    expect(screen.getByRole("textbox", { name: "Buscar" })).toBeInTheDocument()
  })

  it("integra o Menu (drawer): abre pelo gatilho do cabeçalho", async () => {
    render(<Sample />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Abrir menu" }))
    expect(
      screen.getByRole("dialog", { name: "Navegação" })
    ).toBeInTheDocument()
  })

  it("marca a busca como ativa quando aberta no mobile", () => {
    render(
      <Header>
        <HeaderSearch aria-label="Buscar no portal" active>
          <Input aria-label="Buscar" />
        </HeaderSearch>
      </Header>
    )
    expect(screen.getByRole("search")).toHaveAttribute("data-active", "true")
  })

  it("aplica a variante compact", () => {
    render(
      <Header compact>
        <HeaderTop>topo</HeaderTop>
      </Header>
    )
    expect(screen.getByRole("banner")).toHaveAttribute("data-compact", "true")
  })

  it("aplica sticky quando solicitado", () => {
    render(
      <Header sticky>
        <HeaderTop>topo</HeaderTop>
      </Header>
    )
    expect(screen.getByRole("banner")).toHaveAttribute("data-sticky", "true")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
