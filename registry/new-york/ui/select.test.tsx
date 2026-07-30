import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./select"

function Sample(props: React.ComponentProps<typeof Select>) {
  return (
    <Select {...props}>
      <SelectTrigger aria-label="Estado">
        <SelectValue placeholder="Selecione" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="sp">São Paulo</SelectItem>
        <SelectItem value="rj">Rio de Janeiro</SelectItem>
        <SelectItem value="mg">Minas Gerais</SelectItem>
      </SelectContent>
    </Select>
  )
}

describe("Select (shadcn-govbr)", () => {
  it("expõe um combobox rotulado com placeholder", () => {
    render(<Sample />)
    const trigger = screen.getByRole("combobox", { name: "Estado" })
    expect(trigger).toHaveTextContent("Selecione")
  })

  it("mostra o valor padrão selecionado", () => {
    render(<Sample defaultValue="rj" />)
    expect(screen.getByRole("combobox", { name: "Estado" })).toHaveTextContent(
      "Rio de Janeiro"
    )
  })

  it("abre a lista e seleciona uma opção", async () => {
    const onValueChange = vi.fn()
    render(<Sample onValueChange={onValueChange} />)
    const trigger = screen.getByRole("combobox", { name: "Estado" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Minas Gerais" })
    await userEvent.click(option)
    expect(onValueChange).toHaveBeenCalledWith("mg")
    expect(trigger).toHaveTextContent("Minas Gerais")
  })

  it("marca a opção selecionada para a tecnologia assistiva", async () => {
    render(<Sample defaultValue="rj" />)
    await userEvent.click(screen.getByRole("combobox", { name: "Estado" }))
    const selecionada = await screen.findByRole("option", {
      name: "Rio de Janeiro",
    })
    expect(selecionada).toHaveAttribute("aria-selected", "true")
    expect(selecionada).toHaveAttribute("data-state", "checked")
    expect(
      screen.getByRole("option", { name: "São Paulo" })
    ).toHaveAttribute("aria-selected", "false")
  })

  it("abre e escolhe pelo teclado", async () => {
    const onValueChange = vi.fn()
    render(<Sample onValueChange={onValueChange} />)
    const trigger = screen.getByRole("combobox", { name: "Estado" })
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    await userEvent.keyboard("{ArrowDown}{Enter}")
    expect(onValueChange).toHaveBeenCalledWith("rj")
    expect(trigger).toHaveTextContent("Rio de Janeiro")
  })

  it("reflete o estado desabilitado", () => {
    render(<Sample disabled />)
    expect(screen.getByRole("combobox", { name: "Estado" })).toBeDisabled()
  })

  it("expõe o feedback do DS no gatilho pela prop status", () => {
    render(
      <Select>
        <SelectTrigger aria-label="Estado" status="danger" aria-invalid>
          <SelectValue placeholder="Selecione" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="sp">São Paulo</SelectItem>
        </SelectContent>
      </Select>
    )
    const trigger = screen.getByRole("combobox", { name: "Estado" })
    expect(trigger).toHaveAttribute("data-status", "danger")
    expect(trigger).toHaveAttribute("aria-invalid", "true")
  })

  it("não tem violações de acessibilidade (fechado)", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade (aberto)", async () => {
    const { baseElement } = render(<Sample defaultValue="rj" />)
    await userEvent.click(screen.getByRole("combobox", { name: "Estado" }))
    expect(await screen.findByRole("listbox")).toBeInTheDocument()
    // A regra `region` é de página: o painel do Radix vive num portal fora dos
    // landmarks do harness, o que não é defeito do componente.
    expect(
      await axe(baseElement, { rules: { region: { enabled: false } } })
    ).toHaveNoViolations()
  })
})
