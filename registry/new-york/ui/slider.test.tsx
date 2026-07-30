import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Slider,
  SliderField,
  SliderInput,
  SliderLabel,
  SliderScale,
} from "./slider"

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

  it("o campo de valor espelha o valor do campo (SliderField)", () => {
    render(
      <SliderField defaultValue={[40]}>
        <Slider aria-label="Percentual" />
        <SliderInput aria-label="Valor" />
      </SliderField>
    )
    expect(screen.getByRole("textbox", { name: "Valor" })).toHaveValue("40")
  })

  it("o campo de valor só confirma a digitação no blur ou no Enter", async () => {
    const onValueChange = vi.fn()
    render(
      <SliderField defaultValue={[40]} onValueChange={onValueChange}>
        <Slider aria-label="Percentual" />
        <SliderInput aria-label="Valor" />
      </SliderField>
    )
    const campo = screen.getByRole("textbox", { name: "Valor" })
    await userEvent.clear(campo)
    await userEvent.type(campo, "60")
    // Nada de propagar "" e "6" a caminho de "60".
    expect(onValueChange).not.toHaveBeenCalled()
    await userEvent.keyboard("{Enter}")
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith([60])
    expect(screen.getByRole("slider", { name: "Percentual" })).toHaveAttribute(
      "aria-valuenow",
      "60"
    )
  })

  it("o campo de valor limita à faixa e arredonda ao passo do campo", async () => {
    const onValueChange = vi.fn()
    render(
      <SliderField defaultValue={[40]} step={20} onValueChange={onValueChange}>
        <Slider aria-label="Percentual" steps />
        <SliderInput aria-label="Valor" />
      </SliderField>
    )
    const campo = screen.getByRole("textbox", { name: "Valor" })
    await userEvent.clear(campo)
    await userEvent.type(campo, "999{Enter}")
    expect(onValueChange).toHaveBeenLastCalledWith([100])
    await userEvent.clear(campo)
    await userEvent.type(campo, "47{Enter}")
    expect(onValueChange).toHaveBeenLastCalledWith([40])
  })

  it("o campo de valor descarta o rascunho no Escape e ignora texto inválido", async () => {
    const onValueChange = vi.fn()
    render(
      <SliderField defaultValue={[40]} onValueChange={onValueChange}>
        <Slider aria-label="Percentual" />
        <SliderInput aria-label="Valor" />
      </SliderField>
    )
    const campo = screen.getByRole("textbox", { name: "Valor" })
    await userEvent.clear(campo)
    await userEvent.type(campo, "80{Escape}")
    expect(campo).toHaveValue("40")
    expect(onValueChange).not.toHaveBeenCalled()

    await userEvent.clear(campo)
    await userEvent.tab()
    expect(onValueChange).not.toHaveBeenCalled()
    expect(campo).toHaveValue("40")
  })

  it("na faixa dupla cada campo edita seu manípulo e não cruza o vizinho", async () => {
    render(
      <SliderField defaultValue={[40, 80]} step={20}>
        <SliderInput aria-label="Início" />
        <Slider thumbLabels={["Valor mínimo", "Valor máximo"]} steps />
        <SliderInput aria-label="Fim" index={1} />
      </SliderField>
    )
    const inicio = screen.getByRole("textbox", { name: "Início" })
    expect(inicio).toHaveValue("40")
    expect(screen.getByRole("textbox", { name: "Fim" })).toHaveValue("80")

    // 100 passa do manípulo de cima: o valor para no vizinho, não o ultrapassa.
    await userEvent.clear(inicio)
    await userEvent.type(inicio, "100{Enter}")
    expect(inicio).toHaveValue("80")
    expect(
      screen.getByRole("slider", { name: "Valor máximo" })
    ).toHaveAttribute("aria-valuenow", "80")
  })

  it("o campo de valor arrastado pelo slider acompanha o manípulo", async () => {
    render(
      <SliderField defaultValue={[40]} step={20}>
        <Slider aria-label="Percentual" steps />
        <SliderInput aria-label="Valor" />
      </SliderField>
    )
    screen.getByRole("slider", { name: "Percentual" }).focus()
    await userEvent.keyboard("{ArrowRight}")
    expect(screen.getByRole("textbox", { name: "Valor" })).toHaveValue("60")
  })

  it("o campo de valor recusa existir fora de um SliderField", () => {
    const silencio = vi.spyOn(console, "error").mockImplementation(() => {})
    expect(() => render(<SliderInput aria-label="Valor" />)).toThrow(
      /SliderField/
    )
    silencio.mockRestore()
  })

  it("o Slider continua funcionando sem SliderField", async () => {
    render(<Slider aria-label="Volume" defaultValue={[40]} step={10} />)
    const thumb = screen.getByRole("slider", { name: "Volume" })
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    expect(thumb).toHaveAttribute("aria-valuenow", "50")
  })

  it("props do Slider vencem a faixa servida pelo SliderField", () => {
    render(
      <SliderField defaultValue={[3]} min={0} max={100}>
        <Slider aria-label="Nota" max={5} />
      </SliderField>
    )
    expect(screen.getByRole("slider", { name: "Nota" })).toHaveAttribute(
      "aria-valuemax",
      "5"
    )
  })

  it("avisa quando há campo de valor sem slider no mesmo SliderField", () => {
    const erro = vi.spyOn(console, "error").mockImplementation(() => {})
    render(
      <SliderField defaultValue={[40]}>
        <SliderInput aria-label="Valor" />
      </SliderField>
    )
    expect(erro).toHaveBeenCalledWith(
      expect.stringContaining("SliderInput sem nenhum Slider")
    )
    erro.mockRestore()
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

  it("não tem violações de acessibilidade (campo com slider e valor)", async () => {
    const { container } = render(
      <SliderField defaultValue={[40]} step={20} className="flex">
        <div>
          <SliderLabel id="lbl-pct">Percentual</SliderLabel>
          <Slider aria-labelledby="lbl-pct" steps />
        </div>
        <SliderInput aria-label="Valor selecionado" />
      </SliderField>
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
