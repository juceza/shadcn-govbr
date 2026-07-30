import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipText,
  TooltipSubtext,
} from "./tooltip"

function Sample(props: React.ComponentProps<typeof TooltipContent>) {
  return (
    <Tooltip>
      <TooltipTrigger>Ajuda</TooltipTrigger>
      <TooltipContent {...props}>
        {props.children ?? "Texto de apoio"}
      </TooltipContent>
    </Tooltip>
  )
}

describe("Tooltip (shadcn-govbr)", () => {
  it("não mostra o conteúdo até interagir", () => {
    render(<Sample />)
    expect(screen.queryByText("Texto de apoio")).not.toBeInTheDocument()
  })

  it("mostra o tooltip ao focar o gatilho", async () => {
    render(<Sample />)
    const trigger = screen.getByRole("button", { name: "Ajuda" })
    trigger.focus()
    // Radix renderiza o conteúdo (role tooltip) ao focar.
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Texto de apoio"
    )
  })

  it("mostra o tooltip ao passar o mouse pelo gatilho", async () => {
    render(<Sample />)
    await userEvent.hover(screen.getByRole("button", { name: "Ajuda" }))
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Texto de apoio"
    )
  })

  it("associa o tooltip ao gatilho por aria-describedby quando aberto", async () => {
    render(<Sample />)
    const trigger = screen.getByRole("button", { name: "Ajuda" })
    trigger.focus()
    await screen.findByRole("tooltip")
    expect(trigger).toHaveAttribute("aria-describedby")
  })

  it("esconde o tooltip ao desfocar (Escape)", async () => {
    render(<Sample />)
    const trigger = screen.getByRole("button", { name: "Ajuda" })
    trigger.focus()
    await screen.findByRole("tooltip")
    await userEvent.keyboard("{Escape}")
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument()
  })

  it("serve a ênfase e a densidade como token no próprio balão", async () => {
    render(<Sample variant="warning" size="small" />)
    screen.getByRole("button", { name: "Ajuda" }).focus()
    const balao = await screen.findByRole("tooltip")
    expect(balao).toHaveAttribute("data-variant", "warning")
    // O balão é quem serve o bloco de tokens (ele sai num portal).
    expect(balao.className).toContain("[--tooltip-background:var(--warning)]")
    // Amarelo é superfície clara → tinta escura, como o core faz no aviso.
    expect(balao.className).toContain("[--color:var(--color-light)]")
    expect(balao.className).toContain(
      "[--tooltip-padding:var(--spacing-scale-base)]"
    )
  })

  it("aceita título e texto auxiliar como partes do DS", async () => {
    render(
      <Sample>
        <TooltipText>Fulano de Tal da Silva</TooltipText>
        <TooltipSubtext>Diretor Presidente</TooltipSubtext>
      </Sample>
    )
    screen.getByRole("button", { name: "Ajuda" }).focus()
    const balao = await screen.findByRole("tooltip")
    expect(balao).toHaveTextContent("Fulano de Tal da Silva")
    expect(balao).toHaveTextContent("Diretor Presidente")
    expect(balao.querySelector('[data-slot="tooltip-text"]')).toBeInTheDocument()
    expect(
      balao.querySelector('[data-slot="tooltip-subtext"]')
    ).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade com o tooltip aberto", async () => {
    const { baseElement } = render(
      <Sample>
        <TooltipText>Fulano de Tal da Silva</TooltipText>
        <TooltipSubtext>Diretor Presidente</TooltipSubtext>
      </Sample>
    )
    screen.getByRole("button", { name: "Ajuda" }).focus()
    await screen.findByRole("tooltip")
    // A regra "region" é best-practice de landmarks de página (o conteúdo é
    // portalado para o body no teste), não do componente — desabilitada aqui.
    expect(
      await axe(baseElement, { rules: { region: { enabled: false } } })
    ).toHaveNoViolations()
  })
})
