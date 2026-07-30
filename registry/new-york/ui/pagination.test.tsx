import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Pagination,
  PaginationArrows,
  PaginationContent,
  PaginationEllipsis,
  PaginationEllipsisItem,
  PaginationGoToPage,
  PaginationInformation,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPerPage,
  PaginationPrevious,
} from "./pagination"

function Sample() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#1" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#1">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

describe("Pagination (shadcn-govbr)", () => {
  it("expõe uma navegação rotulada 'Paginação'", () => {
    render(<Sample />)
    expect(
      screen.getByRole("navigation", { name: "Paginação" })
    ).toBeInTheDocument()
  })

  it("marca a página atual com aria-current='page'", () => {
    render(<Sample />)
    const active = screen.getByRole("link", { name: "2" })
    expect(active).toHaveAttribute("aria-current", "page")
  })

  it("páginas não ativas não têm aria-current", () => {
    render(<Sample />)
    expect(screen.getByRole("link", { name: "1" })).not.toHaveAttribute(
      "aria-current"
    )
  })

  it("controles prev/next têm nomes acessíveis e ícones decorativos", () => {
    render(<Sample />)
    expect(
      screen.getByRole("link", { name: "Página anterior" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: "Próxima página" })
    ).toBeInTheDocument()
    document.querySelectorAll(".svg-inline--fa").forEach((svg) =>
      expect(svg).toHaveAttribute("aria-hidden", "true")
    )
  })

  it("serve os tokens de tamanho e afastamento do .br-pagination na raiz", () => {
    render(
      <Pagination data-testid="p">
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#1">1</PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    const nav = screen.getByTestId("p")
    expect(nav.className).toContain("[--pagination-medium:32px]")
    expect(nav.className).toContain("[--pagination-select-width:88px]")
    expect(nav.className).toContain(
      "[--pagination-margin:var(--spacing-scale-base)]"
    )
    // O modificador de tamanho é do nav, como .br-pagination.medium.
    expect(nav.className).toContain(
      "[--pagination-size:var(--pagination-medium)]"
    )
    const link = screen.getByRole("link", { name: "1" })
    expect(link.className).toContain("min-h-[var(--pagination-size)]")
    expect(link.className).toContain("mx-[calc(var(--pagination-margin)*0.5)]")
  })

  it.each(
    [
      ["small", "var(--pagination-small)"],
      ["large", "var(--pagination-large)"],
    ] as const
  )("o tamanho %s da paginação escolhe o token do DS", (size, token) => {
    render(
      <Pagination data-testid="p" size={size}>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#1">1</PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    const nav = screen.getByTestId("p")
    expect(nav.className).toContain(`[--pagination-size:${token}]`)
    expect(nav).toHaveAttribute("data-size", size)
  })

  it("ellipsis sem filhos é decorativa com texto acessível oculto", () => {
    render(<Sample />)
    expect(screen.getByText("Mais páginas")).toBeInTheDocument()
    expect(
      screen.queryByRole("button", {
        name: "Abrir ou fechar a lista de paginação",
      })
    ).not.toBeInTheDocument()
  })

  it("ellipsis com filhos vira um botão que abre a lista das páginas escondidas", async () => {
    const user = userEvent.setup()
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationEllipsis>
              <PaginationEllipsisItem href="#5">5</PaginationEllipsisItem>
              <PaginationEllipsisItem href="#6">6</PaginationEllipsisItem>
            </PaginationEllipsis>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    const trigger = screen.getByRole("button", {
      name: "Abrir ou fechar a lista de paginação",
    })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()

    await user.click(trigger)

    expect(trigger).toHaveAttribute("aria-expanded", "true")
    const lista = screen.getByRole("menu")
    expect(lista).toBeInTheDocument()
    expect(screen.getAllByRole("menuitem")).toHaveLength(2)
    expect(lista.className).toContain(
      "max-h-[var(--pagination-list-max-height)]"
    )
    expect(lista.className).toContain("z-[var(--z-index-layer-1)]")
  })

  it("a lista da ellipsis fecha com Escape", async () => {
    const user = userEvent.setup()
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationEllipsis>
              <PaginationEllipsisItem href="#5">5</PaginationEllipsisItem>
            </PaginationEllipsis>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    await user.click(
      screen.getByRole("button", {
        name: "Abrir ou fechar a lista de paginação",
      })
    )
    expect(screen.getByRole("menu")).toBeInTheDocument()
    await user.keyboard("{Escape}")
    expect(screen.queryByRole("menu")).not.toBeInTheDocument()
  })

  it("os blocos contextuais servem a largura do seletor e o corte em 576px", () => {
    render(
      <Pagination>
        <PaginationPerPage data-testid="per-page">
          <label htmlFor="exibir">Exibir</label>
          <input data-slot="input" id="exibir" defaultValue="10" />
        </PaginationPerPage>
        <PaginationInformation data-testid="info">
          1-10 de 100 itens
        </PaginationInformation>
        <PaginationGoToPage data-testid="go-to">
          <label htmlFor="pagina">Página</label>
          <input data-slot="input" id="pagina" defaultValue="12" />
        </PaginationGoToPage>
        <PaginationArrows data-testid="arrows">
          <PaginationPrevious href="#anterior" />
          <PaginationNext href="#proxima" />
        </PaginationArrows>
      </Pagination>
    )
    expect(screen.getByTestId("per-page").className).toContain(
      "[&_[data-slot=input]]:w-[var(--pagination-select-width)]"
    )
    // d-none d-sm-flex do DS → breakpoint 576px, não o default do Tailwind.
    expect(screen.getByTestId("info").className).toContain("min-[576px]:flex")
    expect(screen.getByTestId("go-to").className).toContain("min-[576px]:flex")
    expect(screen.getByTestId("arrows").className).toContain("items-center")
  })

  it("PaginationLink com asChild delega o elemento", () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink asChild>
              <button type="button">3</button>
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    expect(screen.getByRole("button", { name: "3" })).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade na paginação contextual", async () => {
    const { container } = render(
      <Pagination>
        <PaginationPerPage>
          <label htmlFor="exibir-a11y">Exibir</label>
          <input data-slot="input" id="exibir-a11y" defaultValue="10" />
        </PaginationPerPage>
        <PaginationInformation>1-10 de 100 itens</PaginationInformation>
        <PaginationArrows>
          <PaginationPrevious href="#anterior" />
          <PaginationNext href="#proxima" />
        </PaginationArrows>
      </Pagination>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
