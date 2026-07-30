import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "./card"
import { Button } from "./button"

describe("Card (shadcn-govbr)", () => {
  it("compõe cabeçalho, conteúdo e rodapé preservando a estrutura semântica", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Serviço digital</CardTitle>
          <CardDescription>Emissão de certidão</CardDescription>
        </CardHeader>
        <CardContent>Corpo do card</CardContent>
        <CardFooter>
          <Button>Acessar</Button>
        </CardFooter>
      </Card>
    )
    expect(screen.getByText("Serviço digital")).toBeInTheDocument()
    expect(screen.getByText("Emissão de certidão")).toBeInTheDocument()
    expect(screen.getByText("Corpo do card")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Acessar" })).toBeInTheDocument()
  })

  it("expõe os data-slots esperados", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Título</CardTitle>
        </CardHeader>
        <CardContent>Conteúdo</CardContent>
      </Card>
    )
    expect(document.querySelector('[data-slot="card"]')).not.toBeNull()
    expect(document.querySelector('[data-slot="card-header"]')).not.toBeNull()
    expect(document.querySelector('[data-slot="card-title"]')).not.toBeNull()
    expect(document.querySelector('[data-slot="card-content"]')).not.toBeNull()
  })

  it("usa sombra do token do DS, sem borda", () => {
    render(<Card data-testid="card">x</Card>)
    const el = screen.getByTestId("card")
    expect(el.className).toContain("[box-shadow:var(--surface-shadow-sm)]")
    expect(el.className).not.toContain("border")
  })

  it("serve --card-padding na raiz e o consome nas áreas", () => {
    render(
      <Card data-testid="card">
        <CardHeader data-testid="header">
          <CardTitle>Título</CardTitle>
        </CardHeader>
        <CardContent data-testid="content">Conteúdo</CardContent>
        <CardFooter data-testid="footer">Rodapé</CardFooter>
      </Card>
    )
    expect(screen.getByTestId("card").className).toContain(
      "[--card-padding:var(--spacing-scale-2x)]"
    )
    expect(screen.getByTestId("header").className).toContain(
      "pt-[var(--card-padding)]"
    )
    expect(screen.getByTestId("content").className).toContain(
      "p-[var(--card-padding)]"
    )
    expect(screen.getByTestId("footer").className).toContain(
      "pb-[var(--card-padding)]"
    )
  })

  it("hFixed marca a raiz para o conteúdo rolar em --card-height-fixed", () => {
    render(
      <Card hFixed data-testid="card">
        <CardContent data-testid="content">Conteúdo longo</CardContent>
      </Card>
    )
    expect(screen.getByTestId("card")).toHaveAttribute("data-h-fixed")
    expect(screen.getByTestId("content").className).toContain(
      "[[data-h-fixed]_&]:max-h-[var(--card-height-fixed)]"
    )
  })

  it("sem hFixed a raiz não recebe o marcador", () => {
    render(<Card data-testid="card">x</Card>)
    expect(screen.getByTestId("card")).not.toHaveAttribute("data-h-fixed")
  })

  it("título e subtítulo seguem a escala do UIKIT", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle data-testid="title">Título</CardTitle>
          <CardDescription data-testid="desc">Subtítulo</CardDescription>
        </CardHeader>
      </Card>
    )
    const title = screen.getByTestId("title")
    expect(title.className).toContain("[font-size:var(--font-size-scale-up-02)]")
    expect(title.className).toContain("[font-weight:var(--font-weight-bold)]")
    const desc = screen.getByTestId("desc")
    expect(desc.className).toContain(
      "[font-size:var(--font-size-scale-down-01)]"
    )
    // Herda a tinta do card em vez de usar uma cor esmaecida.
    expect(desc.className).not.toContain("--muted-foreground")
  })

  it("posiciona o CardAction no canto do cabeçalho", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Com ação</CardTitle>
          <CardAction>
            <Button aria-label="Favoritar" circle>
              <svg aria-hidden="true" focusable="false" />
            </Button>
          </CardAction>
        </CardHeader>
      </Card>
    )
    expect(screen.getByRole("button", { name: "Favoritar" })).toBeInTheDocument()
  })

  it("permite conteúdo como região rotulada e passa no axe", async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Título acessível</CardTitle>
          <CardDescription>Descrição</CardDescription>
        </CardHeader>
        <CardContent>Conteúdo</CardContent>
      </Card>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
