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

  it("o tamanho medium serve anel de 24px e bolinha de 16px", () => {
    render(<Sample defaultValue="manha" />)
    const manha = screen.getByRole("radio", { name: "Manhã" })
    expect(manha.className).toContain("[--radio-size:var(--spacing-scale-3x)]")
    expect(manha.className).toContain(
      "[--radio-bullet-size:var(--spacing-scale-2x)]"
    )
    // A bolinha consome o token servido pela raiz do item.
    expect(manha.querySelector("span[aria-hidden]")?.className).toContain(
      "size-[var(--radio-bullet-size)]"
    )
  })

  it("o tamanho small reduz anel e bolinha pelos tokens", () => {
    render(
      <RadioGroup aria-label="Opções" defaultValue="a">
        <label>
          <RadioGroupItem value="a" size="small" /> A
        </label>
      </RadioGroup>
    )
    const a = screen.getByRole("radio", { name: "A" })
    expect(a.className).toContain("[--radio-size:var(--spacing-scale-2xh)]")
    expect(a.className).toContain(
      "[--radio-bullet-size:calc(var(--spacing-scale-2xh)/2)]"
    )
  })

  it("marca aria-invalid e leva a borda para --danger", () => {
    render(
      <RadioGroup aria-label="Opções">
        <label>
          <RadioGroupItem value="a" aria-invalid /> A
        </label>
      </RadioGroup>
    )
    const a = screen.getByRole("radio", { name: "A" })
    expect(a).toHaveAttribute("aria-invalid")
    expect(a.className).toContain("aria-invalid:[--border-color:var(--danger)]")
  })

  it("o estado válido leva a borda para --success", () => {
    render(
      <RadioGroup aria-label="Opções">
        <label>
          <RadioGroupItem value="a" valid /> A
        </label>
      </RadioGroup>
    )
    const a = screen.getByRole("radio", { name: "A" })
    expect(a).toHaveAttribute("data-valid")
    expect(a.className).toContain("data-[valid]:[--border-color:var(--success)]")
  })

  it("orientation horizontal muda o aria-orientation (e o layout segue)", () => {
    render(<Sample orientation="horizontal" />)
    const grupo = screen.getByRole("radiogroup", { name: "Turno" })
    expect(grupo).toHaveAttribute("aria-orientation", "horizontal")
    expect(grupo.className).toContain(
      "[&[aria-orientation=horizontal]]:flex-row"
    )
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample defaultValue="manha" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
