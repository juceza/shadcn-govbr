import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Cookiebar,
  CookiebarTitle,
  CookiebarBody,
  CookiebarActions,
} from "./cookiebar"

function Sample({
  open = true,
  onAccept = () => {},
}: {
  open?: boolean
  onAccept?: () => void
}) {
  return (
    <Cookiebar open={open}>
      <CookiebarTitle>Este site usa cookies</CookiebarTitle>
      <CookiebarBody>
        Utilizamos cookies para melhorar sua experiência. Veja a{" "}
        <a href="/privacidade">política de privacidade</a>.
      </CookiebarBody>
      <CookiebarActions>
        <button type="button" onClick={onAccept}>
          Aceitar todos
        </button>
        <button type="button">Configurar</button>
      </CookiebarActions>
    </Cookiebar>
  )
}

describe("Cookiebar (shadcn-govbr)", () => {
  it("expõe uma região rotulada com título, corpo e ações", () => {
    render(<Sample />)
    expect(
      screen.getByRole("region", { name: "Aviso de cookies" })
    ).toBeInTheDocument()
    expect(screen.getByText("Este site usa cookies")).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: "política de privacidade" })
    ).toBeInTheDocument()
  })

  it("não renderiza nada quando open é false", () => {
    render(<Sample open={false} />)
    expect(screen.queryByRole("region")).not.toBeInTheDocument()
  })

  it("aciona a ação de aceitar", async () => {
    const onAccept = vi.fn()
    render(<Sample onAccept={onAccept} />)
    await userEvent.click(screen.getByRole("button", { name: "Aceitar todos" }))
    expect(onAccept).toHaveBeenCalledTimes(1)
  })

  it("aceita rótulo customizado", () => {
    render(
      <Cookiebar label="Preferências de cookies">
        <CookiebarTitle>Cookies</CookiebarTitle>
      </Cookiebar>
    )
    expect(
      screen.getByRole("region", { name: "Preferências de cookies" })
    ).toBeInTheDocument()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Sample />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
