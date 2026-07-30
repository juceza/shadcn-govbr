import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { SkipLink, SkipLinkItem } from "./skip-link"

function Barra({ full = false }: { full?: boolean }) {
  return (
    <>
      <SkipLink full={full}>
        <SkipLinkItem href="#conteudo" accessKey="1">
          Ir para o conteúdo
        </SkipLinkItem>
        <SkipLinkItem href="#navegacao" accessKey="2">
          Ir para a navegação
        </SkipLinkItem>
      </SkipLink>
      <main id="conteudo" tabIndex={-1}>
        Conteúdo
      </main>
      <nav id="navegacao" aria-label="Navegação">
        <a href="#a">Link</a>
      </nav>
    </>
  )
}

describe("SkipLink (shadcn-govbr)", () => {
  it("renderiza os atalhos como links apontando para os destinos", () => {
    render(<Barra />)
    expect(
      screen.getByRole("menuitem", { name: /Ir para o conteúdo/ })
    ).toHaveAttribute("href", "#conteudo")
    expect(
      screen.getByRole("menuitem", { name: /Ir para a navegação/ })
    ).toHaveAttribute("href", "#navegacao")
  })

  it("expõe a barra como menubar do DS com os atalhos dentro", () => {
    render(<Barra />)
    const barra = screen.getByRole("menubar")
    expect(barra.tagName).toBe("NAV")
    expect(screen.getAllByRole("menuitem")).toHaveLength(2)
  })

  it("cumpre o ciclo foco → visível → blur → oculto em cada atalho", async () => {
    const user = userEvent.setup()
    render(<Barra />)
    const primeiro = screen.getByRole("menuitem", {
      name: /Ir para o conteúdo/,
    })
    const segundo = screen.getByRole("menuitem", {
      name: /Ir para a navegação/,
    })

    expect(primeiro).toHaveAttribute("data-state", "hidden")

    await user.tab()
    expect(primeiro).toHaveFocus()
    expect(primeiro).toHaveAttribute("data-state", "visible")
    expect(segundo).toHaveAttribute("data-state", "hidden")

    await user.tab()
    expect(segundo).toHaveFocus()
    expect(primeiro).toHaveAttribute("data-state", "hidden")
    expect(segundo).toHaveAttribute("data-state", "visible")
  })

  it("no modo full a barra inteira se revela e só se oculta quando o foco sai dela", async () => {
    const user = userEvent.setup()
    render(<Barra full />)
    const barra = screen.getByRole("menubar")
    expect(barra).toHaveAttribute("data-state", "hidden")
    expect(barra).toHaveAttribute("data-full", "true")

    await user.tab()
    expect(barra).toHaveAttribute("data-state", "visible")

    // Foco andando entre os atalhos da barra não a esconde.
    await user.tab()
    expect(barra).toHaveAttribute("data-state", "visible")

    // Saindo da barra (para o link do <nav> de destino), ela se recolhe.
    await user.tab()
    expect(barra).toHaveAttribute("data-state", "hidden")
  })

  it("os atalhos são alcançáveis por Tab e o destino recebe o foco", async () => {
    const user = userEvent.setup()
    render(<Barra />)
    const primeiro = screen.getByRole("menuitem", {
      name: /Ir para o conteúdo/,
    })

    await user.tab()
    expect(primeiro).toHaveFocus()

    // O destino precisa ser focável para o atalho realmente mover o foco.
    const destino = document.getElementById("conteudo")!
    destino.focus()
    expect(destino).toHaveFocus()
  })

  it("não usa display:none/visibility:hidden para esconder (o link some por top)", () => {
    render(<Barra />)
    const primeiro = screen.getByRole("menuitem", {
      name: /Ir para o conteúdo/,
    })
    expect(primeiro.className).not.toMatch(/\bhidden\b|\binvisible\b|sr-only/)
    expect(primeiro.className).toContain("top-[-100vh]")
    // Permanece na árvore de acessibilidade.
    expect(primeiro).toBeInTheDocument()
  })

  it("mostra a tecla de acesso numa etiqueta decorativa e permite desligá-la", () => {
    const { rerender } = render(
      <SkipLink>
        <SkipLinkItem href="#c" accessKey="1">
          Ir para o conteúdo
        </SkipLinkItem>
      </SkipLink>
    )
    const link = screen.getByRole("menuitem")
    expect(link).toHaveAttribute("accesskey", "1")
    // A etiqueta é decorativa: não entra no nome acessível.
    expect(link).toHaveAccessibleName("Ir para o conteúdo")
    expect(link.querySelector('[data-slot="tag"]')).not.toBeNull()

    rerender(
      <SkipLink showTag={false}>
        <SkipLinkItem href="#c" accessKey="1">
          Ir para o conteúdo
        </SkipLinkItem>
      </SkipLink>
    )
    expect(
      screen.getByRole("menuitem").querySelector('[data-slot="tag"]')
    ).toBeNull()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Barra />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade no modo full", async () => {
    const { container } = render(<Barra full />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
