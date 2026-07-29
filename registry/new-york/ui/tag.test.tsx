import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Tag } from "./tag"

describe("Tag (shadcn-govbr)", () => {
  it("renderiza o texto da etiqueta", () => {
    render(<Tag>Novo</Tag>)
    expect(screen.getByText("Novo")).toBeInTheDocument()
  })

  it("aplica a variante default por padrão", () => {
    render(<Tag data-testid="t">Rótulo</Tag>)
    expect(screen.getByTestId("t").className).toContain(
      "bg-[var(--background-dark)]"
    )
  })

  it("aplica a variante interactive", () => {
    render(
      <Tag data-testid="t" variant="interactive">
        Filtro
      </Tag>
    )
    expect(screen.getByTestId("t").className).toContain("bg-[var(--interactive)]")
  })

  it("variante count usa formato arredondado", () => {
    render(
      <Tag data-testid="t" variant="count">
        12
      </Tag>
    )
    expect(screen.getByTestId("t").className).toContain("rounded-full")
  })

  it("não mostra botão de remover sem onRemove", () => {
    render(<Tag>Fixo</Tag>)
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })

  it("mostra e aciona o botão de remover quando onRemove é passado", async () => {
    const onRemove = vi.fn()
    render(<Tag onRemove={onRemove}>Removível</Tag>)
    await userEvent.click(screen.getByRole("button", { name: "Remover" }))
    expect(onRemove).toHaveBeenCalledTimes(1)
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
