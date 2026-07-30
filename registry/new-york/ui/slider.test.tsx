import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Slider, SliderLabel, SliderScale } from "./slider"

describe("Slider (shadcn-govbr)", () => {
  it("renderiza um manípulo com role slider e nome acessível", () => {
    render(<Slider aria-label="Volume" defaultValue={[40]} />)
    const thumb = screen.getByRole("slider", { name: "Volume" })
    expect(thumb).toBeInTheDocument()
    expect(thumb).toHaveAttribute("aria-valuenow", "40")
  })

  it("repassa aria-labelledby da raiz para o manípulo", () => {
    render(
      <>
        <SliderLabel id="lbl-nota">Nota</SliderLabel>
        <Slider aria-labelledby="lbl-nota" defaultValue={[3]} max={5} />
      </>
    )
    expect(screen.getByRole("slider", { name: "Nota" })).toBeInTheDocument()
  })

  it("nomeia cada manípulo da faixa dupla com thumbLabels", () => {
    render(
      <Slider
        defaultValue={[40, 80]}
        thumbLabels={["Valor mínimo", "Valor máximo"]}
      />
    )
    expect(screen.getAllByRole("slider")).toHaveLength(2)
    expect(
      screen.getByRole("slider", { name: "Valor mínimo" })
    ).toHaveAttribute("aria-valuenow", "40")
    expect(
      screen.getByRole("slider", { name: "Valor máximo" })
    ).toHaveAttribute("aria-valuenow", "80")
  })

  it("é operável por teclado (setas, Home e End)", async () => {
    const onValueChange = vi.fn()
    render(
      <Slider
        aria-label="Volume"
        defaultValue={[40]}
        step={10}
        onValueChange={onValueChange}
      />
    )
    const thumb = screen.getByRole("slider", { name: "Volume" })
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    expect(thumb).toHaveAttribute("aria-valuenow", "50")
    await userEvent.keyboard("{ArrowLeft}")
    expect(thumb).toHaveAttribute("aria-valuenow", "40")
    await userEvent.keyboard("{Home}")
    expect(thumb).toHaveAttribute("aria-valuenow", "0")
    await userEvent.keyboard("{End}")
    expect(thumb).toHaveAttribute("aria-valuenow", "100")
    expect(onValueChange).toHaveBeenCalled()
  })

  it("não muda de valor quando desabilitado", async () => {
    const onValueChange = vi.fn()
    render(
      <Slider
        aria-label="Volume"
        defaultValue={[40]}
        disabled
        onValueChange={onValueChange}
      />
    )
    const thumb = screen.getByRole("slider", { name: "Volume" })
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    expect(onValueChange).not.toHaveBeenCalled()
    expect(thumb).toHaveAttribute("aria-valuenow", "40")
  })

  it("anuncia o valor por aria-valuetext quando formatValue é dado", async () => {
    render(
      <Slider
        aria-label="Preço"
        defaultValue={[40]}
        step={10}
        formatValue={(valor) => `R$ ${valor}`}
      />
    )
    const thumb = screen.getByRole("slider", { name: "Preço" })
    expect(thumb).toHaveAttribute("aria-valuetext", "R$ 40")
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    expect(thumb).toHaveAttribute("aria-valuetext", "R$ 50")
  })

  it("respeita o estado controlado", async () => {
    const onValueChange = vi.fn()
    render(
      <Slider
        aria-label="Volume"
        value={[40]}
        step={10}
        onValueChange={onValueChange}
      />
    )
    const thumb = screen.getByRole("slider", { name: "Volume" })
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    expect(onValueChange).toHaveBeenCalledWith([50])
    expect(thumb).toHaveAttribute("aria-valuenow", "40")
  })

  it("na vertical inverte o eixo, como o UIKIT desenha (mínimo em cima)", async () => {
    render(
      <Slider
        aria-label="Volume"
        orientation="vertical"
        defaultValue={[40]}
        step={10}
      />
    )
    const thumb = screen.getByRole("slider", { name: "Volume" })
    expect(thumb).toHaveAttribute("aria-orientation", "vertical")
    // Régua com o mínimo em cima: a seta para cima anda para o topo, ou seja,
    // diminui o valor.
    thumb.focus()
    await userEvent.keyboard("{ArrowUp}")
    expect(thumb).toHaveAttribute("aria-valuenow", "30")
  })

  it("aceita voltar ao eixo padrão do Radix com inverted={false}", async () => {
    render(
      <Slider
        aria-label="Volume"
        orientation="vertical"
        inverted={false}
        defaultValue={[40]}
        step={10}
      />
    )
    const thumb = screen.getByRole("slider", { name: "Volume" })
    thumb.focus()
    await userEvent.keyboard("{ArrowUp}")
    expect(thumb).toHaveAttribute("aria-valuenow", "50")
  })

  it("serve os tokens de densidade na raiz", () => {
    const { container, rerender } = render(
      <Slider aria-label="Volume" defaultValue={[40]} density="low" />
    )
    const raiz = container.querySelector("[data-slot=slider]")!
    expect(raiz.className).toContain(
      "[--slider-thumb-size:var(--slider-thumb-low)]"
    )
    rerender(
      <Slider aria-label="Volume" defaultValue={[40]} density="high" />
    )
    expect(
      container.querySelector("[data-slot=slider]")!.className
    ).toContain("[--slider-thumb-size:var(--slider-thumb-high)]")
  })

  it("só declara --slider-steps e a máscara quando steps está ligado", () => {
    const { container, rerender } = render(
      <Slider aria-label="Volume" defaultValue={[40]} step={20} />
    )
    expect(
      container.querySelector("[data-slot=slider]")!.getAttribute("style")
    ).not.toContain("--slider-steps")
    expect(
      container.querySelector("[data-slot=slider-track]")!.className
    ).not.toContain("mask-image")

    rerender(<Slider aria-label="Volume" defaultValue={[40]} step={20} steps />)
    expect(
      container.querySelector("[data-slot=slider]")!.getAttribute("style")
    ).toContain("--slider-steps: 5")
    expect(
      container.querySelector("[data-slot=slider-track]")!.className
    ).toContain("mask-image")
  })

  it("não usa o atalho `border` nem literais de cor", () => {
    const { container } = render(
      <Slider aria-label="Volume" defaultValue={[40]} />
    )
    const classes = Array.from(
      container.querySelectorAll<HTMLElement>("[data-slot^=slider]")
    ).flatMap((el) => el.className.split(/\s+/))
    expect(classes).not.toContain("border")
    // A máscara usa #000 só como canal alfa; fora dela, nenhuma cor literal.
    expect(
      classes.filter((c) => /#[0-9a-f]{3,8}/i.test(c) && !/mask/.test(c))
    ).toEqual([])
  })

  it("a régua de referência é decorativa", () => {
    render(
      <SliderScale>
        <span>0</span>
        <span>100</span>
      </SliderScale>
    )
    expect(screen.getByText("0").closest("[data-slot=slider-scale]")).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("não tem violações de acessibilidade (faixa única)", async () => {
    const { container } = render(
      <div>
        <SliderLabel id="lbl-vol">Volume</SliderLabel>
        <Slider aria-labelledby="lbl-vol" defaultValue={[40]} step={20} steps />
        <SliderScale>
          <span>0</span>
          <span>100</span>
        </SliderScale>
      </div>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it("não tem violações de acessibilidade (faixa dupla)", async () => {
    const { container } = render(
      <Slider
        defaultValue={[40, 80]}
        thumbLabels={["Valor mínimo", "Valor máximo"]}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
