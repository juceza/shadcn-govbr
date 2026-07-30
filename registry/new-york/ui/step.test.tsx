import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Steps, Step } from "./step"

function Sample(props: React.ComponentProps<typeof Steps>) {
  return (
    <Steps aria-label="Cadastro" {...props}>
      <Step>Dados</Step>
      <Step>Endereço</Step>
      <Step>Revisão</Step>
    </Steps>
  )
}

describe("Step (shadcn-govbr)", () => {
  it("expõe a lista de etapas como listbox rotulado, com uma opção por etapa", () => {
    render(<Sample />)
    const lista = screen.getByRole("listbox", { name: "Cadastro" })
    expect(lista).toHaveAttribute("aria-orientation", "horizontal")
    expect(screen.getAllByRole("option")).toHaveLength(3)
  })

  it("nomeia cada etapa pelo rótulo e informa posição/tamanho do conjunto", () => {
    render(<Sample />)
    const etapa = screen.getByRole("option", { name: "Endereço" })
    expect(etapa).toHaveAttribute("aria-posinset", "2")
    expect(etapa).toHaveAttribute("aria-setsize", "3")
  })

  it("marca a etapa atual com aria-current='step' e aria-selected", () => {
    render(<Sample currentStep={1} />)
    const etapas = screen.getAllByRole("option")
    expect(etapas[0]).not.toHaveAttribute("aria-current")
    expect(etapas[0]).toHaveAttribute("aria-selected", "false")
    expect(etapas[1]).toHaveAttribute("aria-current", "step")
    expect(etapas[1]).toHaveAttribute("aria-selected", "true")
    expect(etapas[1]).toHaveAttribute("data-state", "active")
  })

  it("numera as etapas sequencialmente no tipo padrão", () => {
    render(<Sample />)
    expect(screen.getByText("1")).toBeInTheDocument()
    expect(screen.getByText("2")).toBeInTheDocument()
    expect(screen.getByText("3")).toBeInTheDocument()
  })

  it("no tipo text mostra apenas a etapa atual como 'n/total'", () => {
    render(<Sample type="text" currentStep={1} />)
    expect(screen.getByText("2/3")).toBeInTheDocument()
    // Os rótulos continuam na árvore de acessibilidade.
    expect(screen.getByRole("option", { name: "Revisão" })).toBeInTheDocument()
  })

  it("no tipo simple mantém o nome acessível de cada ponto", () => {
    render(<Sample type="simple" currentStep={0} />)
    expect(screen.getAllByRole("option")).toHaveLength(3)
    expect(screen.getByRole("option", { name: "Dados" })).toHaveAttribute(
      "aria-current",
      "step"
    )
  })

  it("navega ao clicar na etapa", async () => {
    const onSelect = vi.fn()
    render(
      <Steps aria-label="Cadastro" currentStep={0}>
        <Step onSelect={onSelect}>Dados</Step>
        <Step onSelect={onSelect}>Endereço</Step>
      </Steps>
    )
    await userEvent.click(screen.getByRole("option", { name: "Endereço" }))
    expect(onSelect).toHaveBeenCalledWith(1)
  })

  it("não navega quando a etapa está desabilitada", async () => {
    const onSelect = vi.fn()
    render(
      <Steps aria-label="Cadastro">
        <Step onSelect={onSelect}>Dados</Step>
        <Step onSelect={onSelect} disabled>
          Endereço
        </Step>
      </Steps>
    )
    const etapa = screen.getByRole("option", { name: "Endereço" })
    expect(etapa).toBeDisabled()
    await userEvent.click(etapa)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it("sinaliza a situação da etapa com data-alert", () => {
    render(
      <Steps aria-label="Pedido" currentStep={2}>
        <Step alert="success">Conta</Step>
        <Step alert="danger">Pagamento</Step>
        <Step>Fim</Step>
      </Steps>
    )
    expect(screen.getByRole("option", { name: "Conta" })).toHaveAttribute(
      "data-alert",
      "success"
    )
    expect(screen.getByRole("option", { name: "Pagamento" })).toHaveAttribute(
      "data-alert",
      "danger"
    )
  })

  it("lança erro se Step for usado fora de Steps", () => {
    expect(() => render(<Step>Solto</Step>)).toThrow(/dentro de <Steps \/>/)
  })

  it("não tem violações de acessibilidade (numerado, horizontal)", async () => {
    const { container } = render(<Sample currentStep={1} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade (vertical, invertido, com alerta)", async () => {
    const { container } = render(
      <Steps
        aria-label="Pedido"
        orientation="vertical"
        inverted
        currentStep={1}
        size="large"
      >
        <Step alert="success">Recebido</Step>
        <Step alert="warning">Em análise</Step>
        <Step disabled>Concluído</Step>
      </Steps>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade (simple e text)", async () => {
    const simples = render(<Sample type="simple" />)
    expect(await axe(simples.container)).toHaveNoViolations()
    const texto = render(<Sample type="text" />)
    expect(await axe(texto.container)).toHaveNoViolations()
  })
})
