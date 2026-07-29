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
