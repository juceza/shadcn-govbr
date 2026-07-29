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

  it("reflete o estado desabilitado", () => {
    render(<Sample disabled />)
    expect(screen.getByRole("combobox", { name: "Estado" })).toBeDisabled()
  })

  it("não tem violações de acessibilidade (fechado)", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
