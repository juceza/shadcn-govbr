import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import { Avatar, AvatarImage, AvatarFallback } from "./avatar"

describe("Avatar (shadcn-govbr)", () => {
  it("mostra o fallback (iniciais) quando não há imagem carregada", () => {
    render(
      <Avatar>
        <AvatarImage src="/nao-existe.png" alt="Maria Silva" />
        <AvatarFallback>MS</AvatarFallback>
      </Avatar>
    )
    // Em jsdom a imagem não carrega, então o fallback é renderizado.
    expect(screen.getByText("MS")).toBeInTheDocument()
  })

  it("aplica o tamanho small por padrão", () => {
    render(
      <Avatar data-testid="av">
        <AvatarFallback>MS</AvatarFallback>
      </Avatar>
    )
    expect(screen.getByTestId("av").className).toContain(
      "size-[var(--spacing-scale-5x)]"
    )
  })

  it.each(
    [
      ["medium", "size-[100px]"],
      ["large", "size-[160px]"],
    ] as const
  )("aplica o tamanho %s", (size, cls) => {
    render(
      <Avatar size={size} data-testid="av">
        <AvatarFallback>MS</AvatarFallback>
      </Avatar>
    )
    expect(screen.getByTestId("av").className).toContain(cls)
  })

  it("repassa className sem descartar as classes de tamanho", () => {
    render(
      <Avatar className="ring-2" data-testid="av">
        <AvatarFallback>MS</AvatarFallback>
      </Avatar>
    )
    const el = screen.getByTestId("av")
    expect(el.className).toContain("ring-2")
    expect(el.className).toContain("size-[var(--spacing-scale-5x)]")
  })

  it("aceita um ícone decorativo no fallback com aria-hidden", () => {
    render(
      <Avatar aria-label="Usuário anônimo">
        <AvatarFallback>
          <svg
            className="svg-inline--fa"
            aria-hidden="true"
            focusable="false"
          />
        </AvatarFallback>
      </Avatar>
    )
    expect(screen.getByLabelText("Usuário anônimo")).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <Avatar aria-label="Maria Silva">
        <AvatarFallback>MS</AvatarFallback>
      </Avatar>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
