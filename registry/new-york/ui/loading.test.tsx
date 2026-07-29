import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import { Loading } from "./loading"

describe("Loading (shadcn-govbr)", () => {
  it("modo indeterminado expõe role=status com rótulo acessível padrão", () => {
    render(<Loading />)
    const status = screen.getByRole("status")
    expect(status).toHaveAccessibleName("Carregando")
  })

  it("aceita rótulo customizado", () => {
    render(<Loading label="Processando pagamento" />)
    expect(screen.getByRole("status")).toHaveAccessibleName(
      "Processando pagamento"
    )
  })

  it("aplica o tamanho md quando pedido", () => {
    render(<Loading size="md" />)
    const spinner = document.querySelector('[aria-hidden="true"]') as HTMLElement
    expect(spinner.style.width).toBe("44px")
  })

  it("modo determinado expõe role=progressbar com aria-valuenow", () => {
    render(<Loading value={42} />)
    const bar = screen.getByRole("progressbar")
    expect(bar).toHaveAttribute("aria-valuenow", "42")
    expect(bar).toHaveAttribute("aria-valuemin", "0")
    expect(bar).toHaveAttribute("aria-valuemax", "100")
    expect(bar).toHaveTextContent("42%")
  })

  it("limita o valor determinado ao intervalo 0–100", () => {
    const { rerender } = render(<Loading value={150} />)
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "100"
    )
    rerender(<Loading value={-10} />)
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0")
  })

  it("não tem violações de acessibilidade (ambos os modos)", async () => {
    const { container, rerender } = render(<Loading />)
    expect(await axe(container)).toHaveNoViolations()
    rerender(<Loading value={70} label="Enviando" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
