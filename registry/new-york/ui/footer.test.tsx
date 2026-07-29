import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Footer,
  FooterLogo,
  FooterColumns,
  FooterColumn,
  FooterLink,
  FooterBottom,
  FooterSocial,
  FooterAssigns,
  FooterInfo,
} from "./footer"

function Sample() {
  return (
    <Footer>
      <FooterLogo>
        <img src="/logo.svg" alt="Governo Federal" />
      </FooterLogo>
      <FooterColumns>
        <FooterColumn title="Categoria A">
          <FooterLink href="/a1">Link A1</FooterLink>
          <FooterLink href="/a2">Link A2</FooterLink>
        </FooterColumn>
        <FooterColumn title="Categoria B">
          <FooterLink href="/b1">Link B1</FooterLink>
        </FooterColumn>
      </FooterColumns>
      <FooterBottom>
        <FooterSocial>
          <a href="https://example.com/facebook" aria-label="Facebook">
            <span aria-hidden="true">f</span>
          </a>
        </FooterSocial>
        <FooterAssigns>
          <img src="/assinatura.svg" alt="Assinatura" />
        </FooterAssigns>
      </FooterBottom>
      <FooterInfo>Todo conteúdo deste site está sob licença.</FooterInfo>
    </Footer>
  )
}

describe("Footer (shadcn-govbr)", () => {
  it("expõe uma região de rodapé (contentinfo)", () => {
    render(<Sample />)
    expect(screen.getByRole("contentinfo")).toBeInTheDocument()
  })

  it("renderiza colunas de links navegáveis", () => {
    render(<Sample />)
    expect(
      screen.getByRole("navigation")
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Link A1" })).toHaveAttribute(
      "href",
      "/a1"
    )
  })

  it("as colunas são colapsáveis e abrem por padrão", async () => {
    render(<Sample />)
    // <details open> → o grupo começa aberto.
    const group = screen.getByText("Categoria A").closest("details")
    expect(group).toHaveAttribute("open")

    // Clicar no título (summary) fecha o grupo.
    await userEvent.click(screen.getByText("Categoria A"))
    expect(group).not.toHaveAttribute("open")
  })

  it("a coluna traz o indicador de estado (chevron) como decorativo", () => {
    render(<Sample />)
    const summary = screen.getByText("Categoria A").closest("summary")
    expect(summary?.querySelector("svg[aria-hidden='true']")).toBeInTheDocument()
  })

  it("expõe redes sociais com nome acessível", () => {
    render(<Sample />)
    expect(
      screen.getByRole("link", { name: "Facebook" })
    ).toBeInTheDocument()
  })

  it("aplica a paleta invertida quando inverted", () => {
    render(
      <Footer inverted>
        <FooterInfo>rodapé</FooterInfo>
      </Footer>
    )
    expect(screen.getByRole("contentinfo")).toHaveAttribute(
      "data-inverted",
      "true"
    )
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
