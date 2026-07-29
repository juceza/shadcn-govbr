import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import { Scrim } from "./scrim"

describe("Scrim (shadcn-govbr)", () => {
  it("foco: fica oculto quando inativo e visível quando ativo", () => {
    const { rerender } = render(
      <Scrim variant="foco" active={false} data-testid="s">
        <p>Conteúdo</p>
      </Scrim>
    )
    expect(screen.getByTestId("s")).toHaveAttribute("hidden")
    rerender(
      <Scrim variant="foco" active data-testid="s">
        <p>Conteúdo</p>
      </Scrim>
    )
    const s = screen.getByTestId("s")
    expect(s).not.toHaveAttribute("hidden")
    expect(s).toHaveAttribute("data-state", "active")
  })

  it("inibicao: envolve o conteúdo e adiciona camada decorativa (aria-hidden)", () => {
    render(
      <Scrim variant="inibicao" data-testid="s">
        <button>Ação bloqueada</button>
      </Scrim>
    )
    const s = screen.getByTestId("s")
    expect(s).toHaveAttribute("data-variant", "inibicao")
    // A camada de escurecimento é decorativa.
    expect(s.querySelector('[aria-hidden="true"]')).not.toBeNull()
    // O conteúdo continua acessível.
    expect(
      screen.getByRole("button", { name: "Ação bloqueada" })
    ).toBeInTheDocument()
  })

  it("legibilidade: mostra a faixa de texto sobre o conteúdo", () => {
    render(
      <Scrim variant="legibilidade" text="Legenda da imagem">
        <img alt="Paisagem" src="/p.jpg" />
      </Scrim>
    )
    expect(screen.getByText("Legenda da imagem")).toBeInTheDocument()
    expect(screen.getByRole("img", { name: "Paisagem" })).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <Scrim variant="inibicao">
        <p>Área inativa</p>
      </Scrim>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
