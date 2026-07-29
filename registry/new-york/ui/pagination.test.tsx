import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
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

  it("ellipsis é decorativa com texto acessível oculto", () => {
    render(<Sample />)
    expect(screen.getByText("Mais páginas")).toBeInTheDocument()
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
})
