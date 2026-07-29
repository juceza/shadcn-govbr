import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { DateTimePicker } from "./datetimepicker"

describe("DateTimePicker (shadcn-govbr)", () => {
  it("expõe um campo de texto e um gatilho de calendário", () => {
    render(<DateTimePicker aria-label="Data" />)
    expect(screen.getByRole("textbox", { name: "Data" })).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Abrir calendário" })
    ).toBeInTheDocument()
  })

  it("abre o calendário e seleciona um dia, preenchendo o campo", async () => {
    const onChange = vi.fn()
    render(
      <DateTimePicker
        aria-label="Data"
        defaultValue={new Date(2026, 6, 15)}
        onChange={onChange}
      />
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Abrir calendário" })
    )
    // O diálogo/grade do calendário aparece.
    const grid = await screen.findByRole("grid")
    expect(grid).toBeInTheDocument()

    // Clica no dia 20 (dentro do mês exibido). O nome acessível é localizado
    // (ex.: "segunda-feira, 20 de julho de 2026").
    await userEvent.click(screen.getByRole("button", { name: /20 de julho/ }))
    expect(onChange).toHaveBeenCalledTimes(1)
    const arg = onChange.mock.calls[0][0] as Date
    expect(arg.getDate()).toBe(20)
    // Campo reflete a nova data no formato dd/MM/yyyy.
    expect(screen.getByRole("textbox", { name: "Data" })).toHaveValue(
      "20/07/2026"
    )
  })

  it("interpreta digitação manual válida no formato dd/MM/yyyy", async () => {
    const onChange = vi.fn()
    render(<DateTimePicker aria-label="Data" onChange={onChange} />)
    const field = screen.getByRole("textbox", { name: "Data" })
    await userEvent.type(field, "10/03/2026")
    await userEvent.tab()
    expect(onChange).toHaveBeenCalled()
    const arg = onChange.mock.calls.at(-1)![0] as Date
    expect(arg.getDate()).toBe(10)
    expect(arg.getMonth()).toBe(2)
    expect(arg.getFullYear()).toBe(2026)
  })

  it("no modo datetime expõe steppers de hora e minuto", async () => {
    render(
      <DateTimePicker
        aria-label="Data e hora"
        mode="datetime"
        defaultValue={new Date(2026, 6, 15, 9, 30)}
      />
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Abrir calendário" })
    )
    expect(screen.getByLabelText("Hora")).toHaveValue("09")
    expect(screen.getByLabelText("Minutos")).toHaveValue("30")

    // A seta acima do campo incrementa a hora.
    await userEvent.click(screen.getByRole("button", { name: "Aumentar hora" }))
    expect(screen.getByLabelText("Hora")).toHaveValue("10")
  })

  it("o cabeçalho do calendário traz seletor de mês e campo de ano", async () => {
    render(
      <DateTimePicker aria-label="Data" defaultValue={new Date(2026, 6, 15)} />
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Abrir calendário" })
    )
    expect(screen.getByLabelText("Mês")).toHaveValue("6")
    expect(screen.getByLabelText("Ano")).toHaveValue(2026)
    expect(
      screen.getByRole("button", { name: "Mês anterior" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Próximo mês" })
    ).toBeInTheDocument()
  })

  it("respeita disabled (campo e gatilho)", () => {
    render(<DateTimePicker aria-label="Data" disabled />)
    expect(screen.getByRole("textbox", { name: "Data" })).toBeDisabled()
    expect(
      screen.getByRole("button", { name: "Abrir calendário" })
    ).toBeDisabled()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<DateTimePicker aria-label="Data" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
