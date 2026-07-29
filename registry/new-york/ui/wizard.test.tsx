import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Wizard,
  WizardProgress,
  WizardPanels,
  WizardPanel,
  WizardActions,
} from "./wizard"

function Sample({ onFinish }: { onFinish?: () => void }) {
  return (
    <Wizard steps={["Dados", "Endereço", "Revisão"]} onFinish={onFinish}>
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
  it("mostra o progresso e o primeiro painel ativo", () => {
    render(<Sample />)
    expect(screen.getByRole("list", { name: "Progresso" })).toBeInTheDocument()
    expect(screen.getByText("Painel de dados")).toBeVisible()
    expect(screen.getByText("Painel de endereço")).not.toBeVisible()
  })

  it("marca a etapa atual com aria-current", () => {
    render(<Sample />)
    const items = screen.getAllByRole("listitem")
    expect(items[0]).toHaveAttribute("aria-current", "step")
    expect(items[1]).not.toHaveAttribute("aria-current")
  })

  it("avança e volta pelas ações", async () => {
    render(<Sample />)
    await userEvent.click(screen.getByRole("button", { name: "Avançar" }))
    expect(screen.getByText("Painel de endereço")).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Voltar" }))
    expect(screen.getByText("Painel de dados")).toBeVisible()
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
    const finish = screen.getByRole("button", { name: "Concluir" })
    expect(finish).toBeInTheDocument()
    await userEvent.click(finish)
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it("permite pular para uma etapa pelo indicador de progresso", async () => {
    render(<Sample />)
    await userEvent.click(
      screen.getByRole("button", { name: "Etapa 3: Revisão" })
    )
    expect(screen.getByText("Painel de revisão")).toBeVisible()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
