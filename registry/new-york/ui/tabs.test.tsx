import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs"

function Sample(props: React.ComponentProps<typeof Tabs>) {
  return (
    <Tabs defaultValue="dados" {...props}>
      <TabsList aria-label="Seções">
        <TabsTrigger value="dados">Dados</TabsTrigger>
        <TabsTrigger value="endereco">Endereço</TabsTrigger>
        <TabsTrigger value="revisao" disabled>
          Revisão
        </TabsTrigger>
      </TabsList>
      <TabsContent value="dados">Conteúdo de dados</TabsContent>
      <TabsContent value="endereco">Conteúdo de endereço</TabsContent>
      <TabsContent value="revisao">Conteúdo de revisão</TabsContent>
    </Tabs>
  )
}

describe("Tabs (shadcn-govbr)", () => {
  it("expõe uma tablist rotulada com abas", () => {
    render(<Sample />)
    expect(screen.getByRole("tablist", { name: "Seções" })).toBeInTheDocument()
    expect(screen.getAllByRole("tab")).toHaveLength(3)
  })

  it("mostra apenas o painel da aba selecionada", () => {
    render(<Sample />)
    expect(screen.getByText("Conteúdo de dados")).toBeVisible()
    expect(screen.queryByText("Conteúdo de endereço")).not.toBeInTheDocument()
  })

  it("troca de aba ao clicar, atualizando aria-selected", async () => {
    render(<Sample />)
    const dados = screen.getByRole("tab", { name: "Dados" })
    const endereco = screen.getByRole("tab", { name: "Endereço" })
    expect(dados).toHaveAttribute("aria-selected", "true")
    await userEvent.click(endereco)
    expect(endereco).toHaveAttribute("aria-selected", "true")
    expect(dados).toHaveAttribute("aria-selected", "false")
    expect(screen.getByText("Conteúdo de endereço")).toBeVisible()
  })

  it("navega entre abas com as setas do teclado", async () => {
    render(<Sample />)
    const dados = screen.getByRole("tab", { name: "Dados" })
    dados.focus()
    await userEvent.keyboard("{ArrowRight}")
    expect(screen.getByRole("tab", { name: "Endereço" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  })

  it("aba desabilitada não é selecionável por clique", async () => {
    render(<Sample />)
    const revisao = screen.getByRole("tab", { name: "Revisão" })
    expect(revisao).toBeDisabled()
    await userEvent.click(revisao)
    expect(revisao).toHaveAttribute("aria-selected", "false")
  })

  it("a raiz serve os tokens de densidade do DS", () => {
    const { rerender } = render(<Sample data-testid="raiz" />)
    const raiz = screen.getByTestId("raiz")
    expect(raiz).toHaveAttribute("data-size", "medium")
    expect(raiz.className).toContain("[--tab-size:var(--tab-medium)]")
    expect(raiz.className).toContain("[--tab-padding:var(--spacing-scale-3x)]")

    rerender(<Sample data-testid="raiz" size="large" />)
    const grande = screen.getByTestId("raiz")
    expect(grande).toHaveAttribute("data-size", "large")
    expect(grande.className).toContain("[--tab-size:var(--tab-large)]")
  })

  it("a borda da aba usa longhands (não o shorthand border-bottom)", () => {
    render(<Sample />)
    const aba = screen.getByRole("tab", { name: "Dados" })
    expect(aba.className).toContain(
      "[border-bottom-width:var(--surface-width-lg)]"
    )
    expect(aba.className).toContain(
      "data-[state=active]:[border-bottom-color:var(--tab-active-border)]"
    )
    expect(aba.className).not.toContain("[border-bottom:")
  })

  it("inverted remapeia os tokens e a cor da aba ativa, sem classe dark:", () => {
    render(<Sample data-testid="raiz" inverted />)
    const raiz = screen.getByTestId("raiz")
    expect(raiz).toHaveAttribute("data-inverted")
    expect(raiz.className).toContain("[--color:var(--color-dark)]")
    expect(raiz.className).toContain(
      "[--tab-active-border:var(--background-light)]"
    )
    expect(raiz.className).toContain("[--tab-active-color:var(--color)]")
    expect(raiz.className).not.toMatch(/\bdark:/)
  })

  it("renderiza o ícone como decorativo, fora do nome acessível", () => {
    render(
      <Tabs defaultValue="a">
        <TabsList aria-label="Seções">
          <TabsTrigger value="a" icon={<svg data-testid="icone" />}>
            Todos
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">Painel</TabsContent>
      </Tabs>
    )
    expect(screen.getByRole("tab", { name: "Todos" })).toBeInTheDocument()
    expect(screen.getByTestId("icone").parentElement).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("mostra o contador e o descreve com countLabel", () => {
    render(
      <Tabs defaultValue="a" counter>
        <TabsList aria-label="Seções" containerClassName="teste-nav">
          <TabsTrigger value="a" count="(124)" countLabel="124 resultados">
            Todos
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">Painel</TabsContent>
      </Tabs>
    )
    expect(screen.getByText("(124)")).toBeInTheDocument()
    // O texto visível é decorativo; o nome acessível traz o rótulo do contador.
    expect(
      screen.getByRole("tab", { name: "Todos 124 resultados" })
    ).toBeInTheDocument()
    // A navegação reserva a faixa do contador, como `[data-counter=true]`.
    const nav = document.querySelector('[data-slot="tabs-nav"]')
    expect(nav?.className).toContain("teste-nav")
    expect(nav?.className).toContain("pb-[var(--tab-counter-offset)]")
  })

  it("sem countLabel o contador entra no nome acessível da aba", () => {
    render(
      <Tabs defaultValue="a" counter>
        <TabsList aria-label="Seções">
          <TabsTrigger value="a" count="(124)">
            Todos
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">Painel</TabsContent>
      </Tabs>
    )
    expect(screen.getByRole("tab", { name: "Todos (124)" })).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade com ícone e contador", async () => {
    const { container } = render(
      <Tabs defaultValue="a" counter>
        <TabsList aria-label="Seções">
          <TabsTrigger
            value="a"
            icon={<svg />}
            count="(124)"
            countLabel="124 resultados"
          >
            Todos
          </TabsTrigger>
          <TabsTrigger value="b" count="(74)" countLabel="74 resultados">
            Notícias
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">Painel Todos</TabsContent>
        <TabsContent value="b">Painel Notícias</TabsContent>
      </Tabs>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
