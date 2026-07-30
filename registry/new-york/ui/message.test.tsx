import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Message, MessageTitle, MessageBody } from "./message"

describe("Message (shadcn-govbr)", () => {
  it("expõe role=alert com título e corpo", () => {
    render(
      <Message variant="success">
        <MessageTitle>Sucesso</MessageTitle>
        <MessageBody>Operação concluída.</MessageBody>
      </Message>
    )
    const alert = screen.getByRole("alert")
    expect(alert).toHaveTextContent("Sucesso")
    expect(alert).toHaveTextContent("Operação concluída.")
  })

  it("mostra um ícone de status decorativo por variante", () => {
    render(
      <Message variant="danger">
        <MessageTitle>Erro</MessageTitle>
      </Message>
    )
    const icon = document.querySelector('[data-slot="message-icon"]')
    expect(icon).toHaveAttribute("aria-hidden", "true")
    expect(icon?.querySelector(".svg-inline--fa")).not.toBeNull()
  })

  it("permite ocultar o ícone", () => {
    render(
      <Message variant="info" hideIcon>
        <MessageTitle>Aviso</MessageTitle>
      </Message>
    )
    expect(document.querySelector('[data-slot="message-icon"]')).toBeNull()
  })

  it("é uma caixa tingida, sem faixa colorida à esquerda", () => {
    render(
      <Message variant="success" data-testid="m">
        <MessageBody>ok</MessageBody>
      </Message>
    )
    const el = screen.getByTestId("m")
    expect(el.className).toContain("bg-[var(--message-background)]")
    expect(el.className).not.toContain("border-left")
    expect(el.className).not.toContain("--message-feedback")
  })

  it("no warning o ícone fica na tinta padrão, não em amarelo", () => {
    render(
      <Message variant="warning" data-testid="m">
        <MessageBody>atenção</MessageBody>
      </Message>
    )
    const el = screen.getByTestId("m")
    expect(el.className).toContain("[--message-color-icon:var(--color)]")
    expect(el.className).not.toContain("[--message-color-icon:var(--warning)]")
  })

  it("o conteúdo perde o padding esquerdo quando há ícone", () => {
    const { rerender } = render(
      <Message variant="info">
        <MessageBody>com ícone</MessageBody>
      </Message>
    )
    let content = document.querySelector('[data-slot="message-content"]')!
    expect(content.className).toContain("pl-0")
    rerender(
      <Message variant="info" hideIcon>
        <MessageBody>sem ícone</MessageBody>
      </Message>
    )
    content = document.querySelector('[data-slot="message-content"]')!
    expect(content.className).toContain("pl-[var(--spacing-scale-2x)]")
  })

  it("não renderiza botão de fechar sem onClose", () => {
    render(
      <Message>
        <MessageTitle>Sem fechar</MessageTitle>
      </Message>
    )
    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })

  it("renderiza e aciona o botão de fechar quando onClose é passado", async () => {
    const onClose = vi.fn()
    render(
      <Message variant="warning" onClose={onClose}>
        <MessageTitle>Atenção</MessageTitle>
      </Message>
    )
    const closeBtn = screen.getByRole("button", { name: "Fechar mensagem" })
    await userEvent.click(closeBtn)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <Message variant="success" onClose={() => {}}>
        <MessageTitle>Pronto</MessageTitle>
        <MessageBody>
          Veja os <a href="/detalhes">detalhes</a>.
        </MessageBody>
      </Message>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
