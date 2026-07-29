import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { RadioGroup, RadioGroupItem } from "./radio-group"

function Sample(props: React.ComponentProps<typeof RadioGroup>) {
  return (
    <RadioGroup aria-label="Turno" {...props}>
      <label>
        <RadioGroupItem value="manha" /> Manhã
      </label>
      <label>
        <RadioGroupItem value="tarde" /> Tarde
      </label>
      <label>
        <RadioGroupItem value="noite" /> Noite
      </label>
    </RadioGroup>
  )
}

describe("RadioGroup (shadcn-govbr)", () => {
  it("expõe um radiogroup com opções nomeadas", () => {
    render(<Sample />)
    expect(screen.getByRole("radiogroup", { name: "Turno" })).toBeInTheDocument()
    expect(screen.getAllByRole("radio")).toHaveLength(3)
  })

  it("seleciona uma opção ao clicar", async () => {
    render(<Sample />)
    const tarde = screen.getByRole("radio", { name: "Tarde" })
    await userEvent.click(tarde)
    expect(tarde).toBeChecked()
  })

  it("é exclusivo: selecionar uma desmarca a anterior", async () => {
    render(<Sample />)
    const manha = screen.getByRole("radio", { name: "Manhã" })
    const noite = screen.getByRole("radio", { name: "Noite" })
    await userEvent.click(manha)
    expect(manha).toBeChecked()
    await userEvent.click(noite)
    expect(manha).not.toBeChecked()
    expect(noite).toBeChecked()
  })

  it("é operável por teclado (Espaço seleciona o rádio focado)", async () => {
    render(<Sample />)
    const tarde = screen.getByRole("radio", { name: "Tarde" })
    tarde.focus()
    await userEvent.keyboard(" ")
    expect(tarde).toBeChecked()
  })

  it("respeita disabled por item", async () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup aria-label="Opções" onValueChange={onValueChange}>
        <label>
          <RadioGroupItem value="a" disabled /> A
        </label>
      </RadioGroup>
    )
    await userEvent.click(screen.getByRole("radio", { name: "A" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample defaultValue="manha" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
