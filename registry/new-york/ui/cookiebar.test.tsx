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

  it("serve os tokens do .br-cookiebar na raiz", () => {
    render(<Sample />)
    const bar = screen.getByRole("region", { name: "Aviso de cookies" })
    expect(bar.className).toContain(
      "[--cookiebar-shadow:var(--surface-shadow-lg-up)]"
    )
    expect(bar.className).toContain("[box-shadow:var(--cookiebar-shadow)]")
    expect(bar.className).toContain("z-[var(--cookiebar-layer)]")
  })

  it("a escala tipográfica sobe só a partir de 576px, como no DS", () => {
    render(<Sample />)
    const bar = screen.getByRole("region", { name: "Aviso de cookies" })
    expect(bar.className).toContain("[font-size:var(--font-size-scale-down-01)]")
    expect(bar.className).toContain(
      "min-[576px]:[font-size:var(--font-size-scale-up-01)]"
    )
  })

  it("as ações ficam à direita, com o afastamento do DS", () => {
    render(<Sample />)
    const actions = document.querySelector('[data-slot="cookiebar-actions"]')!
    expect(actions.className).toContain("justify-end")
    expect(actions.className).toContain(
      "min-[576px]:gap-[var(--spacing-scale-5x)]"
    )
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
