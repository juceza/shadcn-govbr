import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Tag, TagSelect } from "./tag"

describe("Tag (shadcn-govbr)", () => {
  it("renderiza o texto da etiqueta", () => {
    render(<Tag>Novo</Tag>)
    expect(screen.getByText("Novo")).toBeInTheDocument()
  })

  it("aplica o tipo default e a densidade medium por padrão", () => {
    render(<Tag data-testid="t">Rótulo</Tag>)
    const tag = screen.getByTestId("t")
    expect(tag).toHaveAttribute("data-variant", "default")
    expect(tag.className).toContain("[--tag-surface:var(--background-dark)]")
    expect(tag.className).toContain("[--tag-size:var(--tag-medium)]")
  })

  it("cada tipo serve sua própria escala de densidade", () => {
    const { rerender } = render(
      <Tag data-testid="t" variant="interactive">
        Filtro
      </Tag>
    )
    // `.br-tag.interaction`: 32/40/44
    expect(screen.getByTestId("t").className).toContain(
      "[--tag-medium:var(--spacing-scale-5x)]"
    )
    rerender(
      <Tag data-testid="t" variant="count">
        12
      </Tag>
    )
    // `.br-tag.count`: 20/24/28
    expect(screen.getByTestId("t").className).toContain(
      "[--tag-medium:var(--spacing-scale-3x)]"
    )
    rerender(<Tag data-testid="t" variant="status" srLabel="Online" />)
    // `.br-tag.status`: 12/16/24
    expect(screen.getByTestId("t").className).toContain(
      "[--tag-medium:var(--spacing-scale-2x)]"
    )
  })

  it("a ênfase repinta pelo gancho --tag-background, sem tocar no tipo", () => {
    render(
      <Tag data-testid="t" variant="count" emphasis="danger">
        3
      </Tag>
    )
    const tag = screen.getByTestId("t")
    expect(tag.className).toContain("[--tag-background:var(--danger)]")
    expect(tag.className).toContain("[--tag-surface:var(--background-dark)]")
  })

  it("srLabel esconde o conteúdo visível e dá nome acessível", () => {
    render(
      <Tag variant="count" srLabel="3 notificações não lidas">
        3
      </Tag>
    )
    expect(screen.getByText("3")).toHaveAttribute("aria-hidden", "true")
    expect(screen.getByText("3 notificações não lidas")).toHaveClass("sr-only")
  })

  it("o ícone é decorativo", () => {
    render(
      <Tag data-testid="t" icon={<svg data-testid="icone" />}>
        Com ícone
      </Tag>
    )
    expect(screen.getByTestId("icone").parentElement).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("não mostra botão de remover sem onRemove", () => {
    render(<Tag>Fixo</Tag>)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })

  it("mostra e aciona o botão de remover quando onRemove é passado", async () => {
    const onRemove = vi.fn()
    render(
      <Tag variant="interactive" onRemove={onRemove}>
        Removível
      </Tag>
    )
    await userEvent.click(screen.getByRole("button", { name: "Remover" }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it("desabilitada, esmaece e bloqueia o dispensador", async () => {
    const onRemove = vi.fn()
    render(
      <Tag
        data-testid="t"
        variant="interactive"
        disabled
        onRemove={onRemove}
        removeLabel="Remover"
      >
        Bloqueada
      </Tag>
    )
    const tag = screen.getByTestId("t")
    expect(tag).toHaveAttribute("data-disabled")
    expect(tag.className).toContain("[opacity:var(--disabled)]")
    const botao = screen.getByRole("button", { name: "Remover" })
    expect(botao).toBeDisabled()
    await userEvent.click(botao)
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <Tag variant="interactive" onRemove={() => {}} removeLabel="Remover filtro">
        Categoria
      </Tag>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe("TagSelect (shadcn-govbr)", () => {
  it("é um checkbox com nome acessível vindo do rótulo", () => {
    render(<TagSelect>Bicicleta</TagSelect>)
    expect(
      screen.getByRole("checkbox", { name: "Bicicleta" })
    ).toBeInTheDocument()
  })

  it("seleciona ao clicar no rótulo e marca a etiqueta", async () => {
    render(<TagSelect>Barco</TagSelect>)
    const controle = screen.getByRole("checkbox", { name: "Barco" })
    expect(controle).not.toBeChecked()
    await userEvent.click(screen.getByText("Barco"))
    expect(controle).toBeChecked()
    expect(controle.closest("[data-slot=tag-select]")).toHaveAttribute(
      "data-selected"
    )
  })

  it("aceita seleção única (radio) e mantém o controle focável", async () => {
    render(
      <>
        <TagSelect type="radio" name="veiculo" value="carro">
          Carro
        </TagSelect>
        <TagSelect type="radio" name="veiculo" value="barco">
          Barco
        </TagSelect>
      </>
    )
    const carro = screen.getByRole("radio", { name: "Carro" })
    await userEvent.tab()
    expect(carro).toHaveFocus()
    await userEvent.click(screen.getByText("Barco"))
    expect(screen.getByRole("radio", { name: "Barco" })).toBeChecked()
    expect(carro).not.toBeChecked()
  })

  it("desabilitada não seleciona", async () => {
    render(<TagSelect disabled>Carro</TagSelect>)
    const controle = screen.getByRole("checkbox", { name: "Carro" })
    await userEvent.click(screen.getByText("Carro"))
    expect(controle).not.toBeChecked()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <TagSelect defaultChecked icon={<svg />}>
        Barco
      </TagSelect>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
