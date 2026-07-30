import { describe, it, expect, vi } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Wizard,
  WizardProgress,
  WizardPanels,
  WizardPanel,
  WizardActions,
} from "./wizard"

function Sample({
  onFinish,
  onCancel,
  orientation,
}: {
  onFinish?: () => void
  onCancel?: () => void
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <Wizard
      steps={["Dados", "Endereço", { label: "Revisão", disabled: true }]}
      onFinish={onFinish}
      onCancel={onCancel}
      orientation={orientation}
    >
      <WizardProgress />
      <WizardPanels>
        <WizardPanel>Painel de dados</WizardPanel>
        <WizardPanel>Painel de endereço</WizardPanel>
        <WizardPanel>Painel de revisão</WizardPanel>
      </WizardPanels>
      <WizardActions />
    </Wizard>
  )
}

describe("Wizard (shadcn-govbr)", () => {
  it("reaproveita o Step do registry para o progresso", () => {
    render(<Sample />)
    const progresso = screen.getByRole("listbox", { name: "Progresso" })
    expect(progresso).toBeInTheDocument()
    expect(screen.getAllByRole("option")).toHaveLength(3)
  })

  it("mostra apenas o painel da etapa atual", () => {
    render(<Sample />)
    expect(screen.getByText("Painel de dados")).toBeVisible()
    expect(screen.getByText("Painel de endereço")).not.toBeVisible()
  })

  it("anuncia a etapa atual e associa o painel a ela", () => {
    render(<Sample />)
    const [primeira, segunda] = screen.getAllByRole("option")
    expect(primeira).toHaveAttribute("aria-current", "step")
    expect(primeira).toHaveAttribute("aria-selected", "true")
    expect(segunda).not.toHaveAttribute("aria-current")

    const painel = screen.getByRole("region", { name: "Dados" })
    expect(painel).toHaveAttribute(
      "id",
      primeira.getAttribute("aria-controls")
    )
  })

  it("avança e volta pelas ações", async () => {
    render(<Sample />)
    await userEvent.click(screen.getByRole("button", { name: "Avançar" }))
    expect(screen.getByText("Painel de endereço")).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Voltar" }))
    expect(screen.getByText("Painel de dados")).toBeVisible()
  })

  it("move o foco para o painel ao trocar de etapa", async () => {
    render(<Sample />)
    await userEvent.click(screen.getByRole("button", { name: "Avançar" }))
    await waitFor(() =>
      expect(screen.getByRole("region", { name: "Endereço" })).toHaveFocus()
    )
  })

  it("desabilita 'Voltar' na primeira etapa", () => {
    render(<Sample />)
    expect(screen.getByRole("button", { name: "Voltar" })).toBeDisabled()
  })

  it("na última etapa mostra 'Concluir' e chama onFinish", async () => {
    const onFinish = vi.fn()
    render(<Sample onFinish={onFinish} />)
    await userEvent.click(screen.getByRole("button", { name: "Avançar" }))
    await userEvent.click(screen.getByRole("button", { name: "Avançar" }))
    const concluir = screen.getByRole("button", { name: "Concluir" })
    await userEvent.click(concluir)
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it("permite pular para uma etapa pelo indicador de progresso", async () => {
    render(<Sample />)
    await userEvent.click(screen.getByRole("option", { name: "Endereço" }))
    expect(screen.getByText("Painel de endereço")).toBeVisible()
  })

  it("não navega por uma etapa desabilitada", async () => {
    render(<Sample />)
    const revisao = screen.getByRole("option", { name: "Revisão" })
    expect(revisao).toBeDisabled()
    await userEvent.click(revisao)
    expect(screen.getByText("Painel de dados")).toBeVisible()
  })

  it("só mostra 'Cancelar' quando há onCancel", async () => {
    const onCancel = vi.fn()
    const { rerender } = render(<Sample />)
    expect(screen.queryByRole("button", { name: "Cancelar" })).toBeNull()
    rerender(<Sample onCancel={onCancel} />)
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it("não tem violações de acessibilidade (horizontal)", async () => {
    const { container } = render(<Sample onCancel={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade (vertical)", async () => {
    const { container } = render(<Sample orientation="vertical" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
