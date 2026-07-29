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
  it("expõe uma lista de etapas rotulada", () => {
    render(<Sample label="Cadastro" />)
    expect(screen.getByRole("list", { name: "Cadastro" })).toBeInTheDocument()
    expect(screen.getAllByRole("listitem")).toHaveLength(3)
  })

  it("marca a etapa atual com aria-current='step'", () => {
    render(<Sample currentStep={1} />)
    const items = screen.getAllByRole("listitem")
    expect(items[0]).not.toHaveAttribute("aria-current")
    expect(items[1]).toHaveAttribute("aria-current", "step")
    expect(items[2]).not.toHaveAttribute("aria-current")
  })

  it("classifica etapas em concluída/ativa/futura", () => {
    render(<Sample currentStep={1} />)
    const items = screen.getAllByRole("listitem")
    expect(items[0]).toHaveAttribute("data-state", "completed")
    expect(items[1]).toHaveAttribute("data-state", "active")
    expect(items[2]).toHaveAttribute("data-state", "upcoming")
  })

  it("numera as etapas sequencialmente", () => {
    render(<Sample />)
    expect(screen.getByText("1")).toBeInTheDocument()
    expect(screen.getByText("2")).toBeInTheDocument()
    expect(screen.getByText("3")).toBeInTheDocument()
  })

  it("com onSelect, o marcador é um botão que navega", async () => {
    const onSelect = vi.fn()
    render(
      <Steps aria-label="Cadastro" currentStep={0}>
        <Step onSelect={onSelect}>Dados</Step>
        <Step onSelect={onSelect}>Endereço</Step>
      </Steps>
    )
    await userEvent.click(screen.getByRole("button", { name: "Etapa 2" }))
    expect(onSelect).toHaveBeenCalledWith(1)
  })

  it("lança erro se Step for usado fora de Steps", () => {
    expect(() => render(<Step>Solto</Step>)).toThrow(/dentro de <Steps \/>/)
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample currentStep={1} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
