import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "./empty"
import { Button } from "./button"

describe("Empty (shadcn-govbr)", () => {
  it("compõe mídia, título, descrição e ação", () => {
    render(
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <svg />
          </EmptyMedia>
          <EmptyTitle>Nenhum resultado</EmptyTitle>
          <EmptyDescription>
            Não encontramos o que você está procurando.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>Limpar filtros</Button>
        </EmptyContent>
      </Empty>
    )
    expect(screen.getByText("Nenhum resultado")).toBeInTheDocument()
    expect(
      screen.getByText("Não encontramos o que você está procurando.")
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Limpar filtros" })
    ).toBeInTheDocument()
  })

  it("expõe os data-slots do shadcn (mesma anatomia)", () => {
    render(
      <Empty>
        <EmptyHeader>
          <EmptyMedia />
          <EmptyTitle>Título</EmptyTitle>
          <EmptyDescription>Descrição</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>Ação</EmptyContent>
      </Empty>
    )
    for (const slot of [
      "empty",
      "empty-header",
      "empty-media",
      "empty-title",
      "empty-description",
      "empty-content",
    ]) {
      expect(document.querySelector(`[data-slot="${slot}"]`)).not.toBeNull()
    }
  })

  it("é anunciado como status por padrão", () => {
    render(
      <Empty>
        <EmptyTitle>Nenhum resultado</EmptyTitle>
      </Empty>
    )
    const regiao = screen.getByRole("status")
    expect(regiao).toHaveAttribute("aria-live", "polite")
    expect(regiao).toHaveTextContent("Nenhum resultado")
  })

  it("announce={false} tira o live region (estado vazio já presente na carga)", () => {
    render(
      <Empty announce={false} data-testid="empty">
        <EmptyTitle>Nenhum resultado</EmptyTitle>
      </Empty>
    )
    expect(screen.queryByRole("status")).toBeNull()
    expect(screen.getByTestId("empty")).not.toHaveAttribute("aria-live")
  })

  it("serve os tokens do bloco na raiz e os consome nas partes", () => {
    render(
      <Empty data-testid="empty">
        <EmptyMedia variant="icon" data-testid="media" />
      </Empty>
    )
    const raiz = screen.getByTestId("empty")
    expect(raiz.className).toContain("[--empty-padding:var(--spacing-scale-4x)]")
    expect(raiz.className).toContain("[--empty-gap:var(--spacing-scale-3x)]")
    expect(raiz.className).toContain("[--empty-media-size:var(--icon-size-2x)]")
    expect(raiz.className).toContain("p-[var(--empty-padding)]")
    expect(screen.getByTestId("media").className).toContain(
      "size-[var(--empty-media-size)]"
    )
  })

  it("abre o respiro no breakpoint de 576px do DS, com classe literal", () => {
    render(<Empty data-testid="empty" />)
    expect(screen.getByTestId("empty").className).toContain(
      "min-[576px]:p-[var(--empty-padding-lg)]"
    )
  })

  it("não arredonda a superfície nem usa tinta esmaecida do shadcn", () => {
    render(
      <Empty data-testid="empty">
        <EmptyDescription data-testid="desc">Descrição</EmptyDescription>
      </Empty>
    )
    expect(screen.getByTestId("empty").className).not.toContain("rounded")
    expect(screen.getByTestId("desc").className).not.toContain(
      "muted-foreground"
    )
  })

  it("a mídia é decorativa por padrão e pode deixar de ser", () => {
    const { rerender } = render(<EmptyMedia data-testid="media" />)
    expect(screen.getByTestId("media")).toHaveAttribute("aria-hidden", "true")

    rerender(<EmptyMedia data-testid="media" aria-hidden={false} />)
    expect(screen.getByTestId("media")).toHaveAttribute("aria-hidden", "false")
  })

  it("EmptyMedia default não recebe a caixa tingida", () => {
    render(<EmptyMedia data-testid="media" />)
    const media = screen.getByTestId("media")
    expect(media).toHaveAttribute("data-variant", "default")
    expect(media.className).not.toContain("--background-alternative")
  })

  it("EmptyTitle com asChild vira cabeçalho de verdade", () => {
    render(
      <Empty>
        <EmptyTitle asChild>
          <h2>Nenhum processo</h2>
        </EmptyTitle>
      </Empty>
    )
    const titulo = screen.getByRole("heading", {
      level: 2,
      name: "Nenhum processo",
    })
    expect(titulo).toHaveAttribute("data-slot", "empty-title")
  })

  it("EmptyDescription renderiza parágrafo", () => {
    render(<EmptyDescription data-testid="desc">Texto</EmptyDescription>)
    expect(screen.getByTestId("desc").tagName).toBe("P")
  })

  it("passa no axe com título como cabeçalho e ação nomeada", async () => {
    const { container } = render(
      <main>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <svg />
            </EmptyMedia>
            <EmptyTitle asChild>
              <h2>Nenhum resultado para a sua busca</h2>
            </EmptyTitle>
            <EmptyDescription>
              Revise os termos ou limpe os filtros aplicados.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Limpar filtros</Button>
          </EmptyContent>
        </Empty>
      </main>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it("passa no axe sem live region", async () => {
    const { container } = render(
      <main>
        <Empty announce={false}>
          <EmptyHeader>
            <EmptyTitle asChild>
              <h2>Sua caixa está vazia</h2>
            </EmptyTitle>
            <EmptyDescription>
              Quando houver mensagens, elas aparecem aqui.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </main>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
