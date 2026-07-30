import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbHome,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "./breadcrumb"

function Sample() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Início</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/servicos">Serviços</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Consulta</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

describe("Breadcrumb (shadcn-govbr)", () => {
  it("expõe uma navegação rotulada 'breadcrumb'", () => {
    render(<Sample />)
    expect(screen.getByRole("navigation", { name: "breadcrumb" })).toBeInTheDocument()
  })

  it("renderiza os links de navegação com os destinos corretos", () => {
    render(<Sample />)
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("href", "/")
    expect(screen.getByRole("link", { name: "Serviços" })).toHaveAttribute(
      "href",
      "/servicos"
    )
  })

  it("marca a página atual com aria-current='page'", () => {
    render(<Sample />)
    const current = screen.getByText("Consulta")
    expect(current).toHaveAttribute("aria-current", "page")
  })

  it("separadores são decorativos (aria-hidden) e não entram na navegação", () => {
    render(<Sample />)
    const separators = document.querySelectorAll(
      '[data-slot="breadcrumb-separator"]'
    )
    expect(separators.length).toBe(2)
    separators.forEach((s) => expect(s).toHaveAttribute("aria-hidden", "true"))
  })

  it("a página atual é focalizável, como no DS", () => {
    render(<Sample />)
    expect(screen.getByText("Consulta")).toHaveAttribute("tabindex", "0")
  })

  it("a lista rola na horizontal em vez de quebrar linha", () => {
    render(<Sample />)
    const list = document.querySelector('[data-slot="breadcrumb-list"]')!
    expect(list.className).toContain("overflow-x-auto")
    expect(list.className).not.toContain("flex-wrap")
  })

  it("BreadcrumbHome carrega o espaçamento e o recuo de foco do .crumb.home", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbHome data-testid="home">
            <a href="/">Início</a>
          </BreadcrumbHome>
        </BreadcrumbList>
      </Breadcrumb>
    )
    const home = screen.getByTestId("home")
    expect(home.className).toContain("mr-[var(--spacing-scale-base)]")
    expect(home.className).toContain(
      "[--focus-offset:calc(var(--spacing-scale-half)*-1)]"
    )
  })

  it("BreadcrumbLink com asChild delega o elemento", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <a href="/painel" data-testid="custom">
                Painel
              </a>
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
    const link = screen.getByRole("link", { name: "Painel" })
    expect(link).toHaveAttribute("data-testid", "custom")
  })

  it("ellipsis expõe texto acessível e ícone decorativo", () => {
    render(<BreadcrumbEllipsis />)
    expect(screen.getByText("Mais")).toBeInTheDocument()
    expect(document.querySelector(".svg-inline--fa")).not.toBeNull()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
