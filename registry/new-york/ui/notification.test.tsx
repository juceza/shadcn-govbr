import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Notification,
  NotificationHeader,
  NotificationBody,
  NotificationStatus,
} from "./notification"
import { Item } from "./item"

describe("Notification (shadcn-govbr)", () => {
  it("expõe uma região rotulada (padrão 'Notificações')", () => {
    render(
      <Notification>
        <NotificationHeader>Notificações</NotificationHeader>
      </Notification>
    )
    expect(
      screen.getByRole("region", { name: "Notificações" })
    ).toBeInTheDocument()
  })

  it("aceita rótulo customizado", () => {
    render(<Notification label="Central de avisos" />)
    expect(
      screen.getByRole("region", { name: "Central de avisos" })
    ).toBeInTheDocument()
  })

  it("compõe cabeçalho e corpo com itens", () => {
    render(
      <Notification>
        <NotificationHeader>Suas notificações</NotificationHeader>
        <NotificationBody>
          <ul>
            <Item asChild>
              <li>Mensagem 1</li>
            </Item>
            <Item asChild>
              <li>Mensagem 2</li>
            </Item>
          </ul>
        </NotificationBody>
      </Notification>
    )
    expect(screen.getByText("Suas notificações")).toBeInTheDocument()
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })

  it("serve largura, altura e padding como token do DS", () => {
    render(<Notification data-testid="n" />)
    const el = screen.getByTestId("n")
    expect(el.className).toContain("[--notification-width:50vw]")
    expect(el.className).toContain("max-w-[var(--notification-width)]")
    expect(el.className).toContain(
      "[--notification-padding:var(--spacing-scale-2x)_var(--spacing-scale-4x)]"
    )
    // Abaixo de 576px o painel toma a tela e o padding encolhe.
    expect(el.className).toContain("max-[576px]:[--notification-width:100vw]")
    expect(el.className).toContain(
      "max-[576px]:[--notification-padding:var(--spacing-scale-base)_var(--spacing-scale-2x)]"
    )
  })

  it("o padding das linhas vem do corpo, não do próprio corpo", () => {
    render(
      <Notification>
        <NotificationBody data-testid="b">
          <Item>Mensagem</Item>
        </NotificationBody>
      </Notification>
    )
    const body = screen.getByTestId("b")
    expect(body.className).toContain(
      "[&_[data-slot=item]]:p-[var(--notification-padding)]"
    )
    expect(body.className).toContain("[&_[data-slot=item]]:relative")
    // O corpo em si não paga padding — no DS ele fica nas linhas.
    expect(body.className).not.toContain("px-[var(--spacing-scale-4x)]")
  })

  it("o marcador de status é decorativo e posicionado como no DS", () => {
    render(
      <Notification>
        <NotificationBody>
          <Item>
            <NotificationStatus data-testid="s" />
            Mensagem
          </Item>
        </NotificationBody>
      </Notification>
    )
    const status = screen.getByTestId("s")
    expect(status).toHaveAttribute("aria-hidden", "true")
    expect(status.className).toContain("left-[var(--spacing-scale-base)]")
    expect(status.className).toContain("top-[var(--spacing-scale-3x)]")
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <Notification>
        <NotificationHeader>Notificações</NotificationHeader>
        <NotificationBody>Sem novas notificações.</NotificationBody>
      </Notification>
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
