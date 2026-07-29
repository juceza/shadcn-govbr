import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion"

function Sample() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="a">
        <AccordionTrigger>Título A</AccordionTrigger>
        <AccordionContent>Conteúdo A</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Título B</AccordionTrigger>
        <AccordionContent>Conteúdo B</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

describe("Accordion (shadcn-govbr)", () => {
  it("cada item expõe um botão com nome acessível vindo do título", () => {
    render(<Sample />)
    expect(screen.getByRole("button", { name: "Título A" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Título B" })).toBeInTheDocument()
  })

  it("começa fechado: gatilho com aria-expanded=false e conteúdo ausente", () => {
    render(<Sample />)
    const trigger = screen.getByRole("button", { name: "Título A" })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByText("Conteúdo A")).not.toBeInTheDocument()
  })

  it("clicar no gatilho abre o item e revela o conteúdo associado", async () => {
    render(<Sample />)
    const trigger = screen.getByRole("button", { name: "Título A" })
    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    const region = screen.getByRole("region", { name: "Título A" })
    expect(region).toHaveTextContent("Conteúdo A")
  })

  it("modo single: abrir um item fecha o outro", async () => {
    render(<Sample />)
    const a = screen.getByRole("button", { name: "Título A" })
    const b = screen.getByRole("button", { name: "Título B" })
    await userEvent.click(a)
    expect(a).toHaveAttribute("aria-expanded", "true")
    await userEvent.click(b)
    expect(a).toHaveAttribute("aria-expanded", "false")
    expect(b).toHaveAttribute("aria-expanded", "true")
  })

  it("collapsible: clicar num item aberto o fecha", async () => {
    render(<Sample />)
    const a = screen.getByRole("button", { name: "Título A" })
    await userEvent.click(a)
    expect(a).toHaveAttribute("aria-expanded", "true")
    await userEvent.click(a)
    expect(a).toHaveAttribute("aria-expanded", "false")
  })

  it("é operável por teclado (Enter alterna o item focado)", async () => {
    render(<Sample />)
    const a = screen.getByRole("button", { name: "Título A" })
    a.focus()
    await userEvent.keyboard("{Enter}")
    expect(a).toHaveAttribute("aria-expanded", "true")
  })

  it("a seta é decorativa (aria-hidden) e não vira nome acessível", () => {
    render(<Sample />)
    const svg = document.querySelector(".svg-inline--fa")
    expect(svg).not.toBeNull()
    // A seta fica dentro/associada a um elemento aria-hidden.
    expect(svg?.closest("[aria-hidden='true']")).not.toBeNull()
    expect(screen.getByRole("button", { name: "Título A" })).toHaveAccessibleName(
      "Título A"
    )
  })

  it("não tem violações de acessibilidade (fechado e aberto)", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
    await userEvent.click(screen.getByRole("button", { name: "Título A" }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
