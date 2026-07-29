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

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
