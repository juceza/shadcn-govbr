import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import { SkipLink } from "./skip-link"

describe("SkipLink (shadcn-govbr)", () => {
  it("renderiza um link que aponta para o conteúdo principal", () => {
    render(<SkipLink href="#conteudo">Ir para o conteúdo</SkipLink>)
    const link = screen.getByRole("link", { name: "Ir para o conteúdo" })
    expect(link).toHaveAttribute("href", "#conteudo")
  })

  it("é focável e traz-se à tela ao receber foco", () => {
    render(<SkipLink href="#conteudo">Ir para o conteúdo</SkipLink>)
    const link = screen.getByRole("link", { name: "Ir para o conteúdo" })
    // Escondido por transform até o foco; a classe de revelação está presente.
    expect(link.className).toContain("focus-visible:translate-y-0")
    link.focus()
    expect(link).toHaveFocus()
  })

  it("permanece na árvore de acessibilidade (não usa display:none)", () => {
    render(<SkipLink href="#c">Pular</SkipLink>)
    // sr-only/display:none removeria da árvore; aqui deve ser encontrável por role.
    expect(screen.getByRole("link", { name: "Pular" })).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <div>
        <SkipLink href="#main">Ir para o conteúdo</SkipLink>
        <main id="main">Conteúdo</main>
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
