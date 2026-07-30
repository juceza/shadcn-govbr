import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import { Container, Row } from "./grid"

describe("Container (shadcn-govbr)", () => {
  it("renderiza o conteúdo e marca o slot", () => {
    render(<Container data-testid="c">conteúdo</Container>)
    const el = screen.getByTestId("c")
    expect(el).toHaveAttribute("data-slot", "container")
    expect(el).toHaveTextContent("conteúdo")
  })

  it("aplica a margem lateral por faixa a partir dos tokens do grid", () => {
    render(<Container data-testid="c" />)
    const cls = screen.getByTestId("c").className
    expect(cls).toContain("[--grid-margin:var(--grid-portrait-margin)]")
    expect(cls).toContain("min-[576px]:[--grid-margin:var(--grid-tablet-margin)]")
    expect(cls).toContain(
      "min-[1280px]:[--grid-margin:var(--grid-desktop-margin)]"
    )
    expect(cls).toContain("min-[1600px]:[--grid-margin:var(--grid-tv-margin)]")
    expect(cls).toContain("[padding-left:var(--grid-margin)]")
  })

  it("trava a largura do conteúdo somando as duas margens (border-box)", () => {
    render(<Container data-testid="c" />)
    const cls = screen.getByTestId("c").className
    expect(cls).toContain(
      "min-[1280px]:[--grid-maxwidth:var(--grid-desktop-maxwidth)]"
    )
    expect(cls).toContain("min-[1600px]:[--grid-maxwidth:var(--grid-tv-maxwidth)]")
    expect(cls).toContain(
      "[max-width:calc(var(--grid-maxwidth)_+_2_*_var(--grid-margin))]"
    )
  })

  it("fluid remove a trava de largura mas mantém as margens", () => {
    render(<Container data-testid="c" fluid />)
    const el = screen.getByTestId("c")
    expect(el).toHaveAttribute("data-fluid", "")
    expect(el.className).not.toContain("max-width:calc")
    expect(el.className).toContain("[padding-left:var(--grid-margin)]")
  })

  it("asChild preserva o elemento (e a semântica) do filho", () => {
    render(
      <Container asChild>
        <main data-testid="c">principal</main>
      </Container>
    )
    const el = screen.getByTestId("c")
    expect(el.tagName).toBe("MAIN")
    expect(el).toHaveAttribute("data-slot", "container")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <Container>
        <p>conteúdo</p>
      </Container>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe("Row (shadcn-govbr)", () => {
  it("distribui as colunas e a calha da faixa atual", () => {
    render(<Row data-testid="r" />)
    const el = screen.getByTestId("r")
    expect(el).toHaveAttribute("data-slot", "row")
    const cls = el.className
    expect(cls).toContain("grid")
    expect(cls).toContain(
      "[grid-template-columns:repeat(var(--grid-columns),minmax(0,1fr))]"
    )
    expect(cls).toContain("[column-gap:var(--grid-gutter)]")
  })

  it("serve os tokens de densidade sem depender do Container", () => {
    render(<Row data-testid="r" />)
    const cls = screen.getByTestId("r").className
    expect(cls).toContain("[--grid-columns:var(--grid-portrait-columns)]")
    expect(cls).toContain(
      "min-[576px]:[--grid-columns:var(--grid-tablet-columns)]"
    )
    expect(cls).toContain(
      "min-[1280px]:[--grid-columns:var(--grid-desktop-columns)]"
    )
    expect(cls).toContain("[--grid-gutter:var(--grid-portrait-gutter)]")
    expect(cls).toContain("min-[1600px]:[--grid-gutter:var(--grid-tv-gutter)]")
  })

  it("mantém a ordem de leitura do DOM (não usa order-*)", () => {
    render(
      <Row data-testid="r">
        <div>um</div>
        <div>dois</div>
      </Row>
    )
    const el = screen.getByTestId("r")
    expect(el.className).not.toContain("order-")
    expect(el.textContent).toBe("umdois")
  })

  it("não tem violações de acessibilidade dentro de um Container", async () => {
    const { container } = render(
      <Container>
        <Row>
          <p className="col-span-4">um</p>
          <p className="col-span-4">dois</p>
        </Row>
      </Container>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
