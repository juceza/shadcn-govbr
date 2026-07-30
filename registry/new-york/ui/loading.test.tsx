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

  it("aplica o tamanho md escolhendo o diâmetro do DS", () => {
    render(<Loading size="md" data-testid="l" />)
    const raiz = screen.getByTestId("l")
    expect(raiz.className).toContain(
      "[--loading-size:var(--loading-indetermined-diameter-md)]"
    )
    expect(raiz.className).toContain("[--loading-indetermined-diameter-md:44px]")
    const spinner = document.querySelector('[aria-hidden="true"]') as HTMLElement
    expect(spinner.className).toContain("size-[var(--loading-size)]")
    expect(spinner.className).toContain("border-4")
  })

  it("o anel dá uma volta a cada 1,3s, como o spinAround do DS", () => {
    render(<Loading />)
    const spinner = document.querySelector('[aria-hidden="true"]') as HTMLElement
    expect(spinner.className).toContain("[animation-duration:1.3s]")
    expect(spinner.className).toContain("border-2")
  })

  it("o progresso determinado usa o diâmetro em token", () => {
    render(<Loading value={42} data-testid="l" />)
    const raiz = screen.getByTestId("l")
    expect(raiz.className).toContain("[--loading-diameter:84px]")
    expect(raiz.className).toContain("size-[var(--loading-diameter)]")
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
