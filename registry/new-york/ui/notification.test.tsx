import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { axe } from "vitest-axe"

import {
  Notification,
  NotificationHeader,
  NotificationBody,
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
