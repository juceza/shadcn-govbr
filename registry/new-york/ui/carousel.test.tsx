import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
} from "./carousel"

function Sample() {
  return (
    <Carousel aria-label="Destaques">
      <CarouselContent>
        <CarouselItem>Slide 1</CarouselItem>
        <CarouselItem>Slide 2</CarouselItem>
        <CarouselItem>Slide 3</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  )
}

describe("Carousel (shadcn-govbr)", () => {
  it("expõe uma região com aria-roledescription='carousel'", () => {
    render(<Sample />)
    const region = screen.getByRole("region", { name: "Destaques" })
    expect(region).toHaveAttribute("aria-roledescription", "carousel")
  })

  it("marca cada slide como group com aria-roledescription='slide'", () => {
    render(<Sample />)
    const slides = screen.getAllByRole("group")
    expect(slides.length).toBe(3)
    slides.forEach((s) =>
      expect(s).toHaveAttribute("aria-roledescription", "slide")
    )
  })

  it("renderiza controles com nomes acessíveis e ícones decorativos", () => {
    render(<Sample />)
    expect(
      screen.getByRole("button", { name: "Slide anterior" })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Próximo slide" })
    ).toBeInTheDocument()
    // Os ícones das setas são decorativos.
    document.querySelectorAll(".svg-inline--fa").forEach((svg) => {
      expect(svg).toHaveAttribute("aria-hidden", "true")
    })
  })

  it("as setas são o botão terciário circular do DS", () => {
    render(<Sample />)
    const prev = screen.getByRole("button", { name: "Slide anterior" })
    expect(prev).toHaveAttribute("data-slot", "carousel-previous")
    // `circle` e a ênfase terciária vêm do Button gov.br.
    expect(prev.className).toContain("rounded-full")
    expect(prev.className).toContain("text-[var(--interactive)]")
  })

  it("a raiz não força a tinta clara do modo invertido", () => {
    render(<Sample />)
    const region = screen.getByRole("region", { name: "Destaques" })
    expect(region.className).not.toContain("--color-dark")
    expect(region.className).toContain("min-h-[var(--carousel-min-height)]")
  })

  it("lança erro se um subcomponente for usado fora do <Carousel />", () => {
    // Silencia o erro esperado do React.
    const spy = () => render(<CarouselNext />)
    expect(spy).toThrow(/dentro de um <Carousel \/>/)
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
