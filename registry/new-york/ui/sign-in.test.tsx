import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { SignIn } from "./sign-in"

describe("SignIn (shadcn-govbr)", () => {
  it("renderiza um <button> com o rótulo de entrada", () => {
    render(<SignIn>Entrar</SignIn>)
    expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument()
  })

  it("dispara onClick quando habilitado", async () => {
    const onClick = vi.fn()
    render(<SignIn onClick={onClick}>Entrar com gov.br</SignIn>)
    await userEvent.click(
      screen.getByRole("button", { name: "Entrar com gov.br" })
    )
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("não dispara onClick quando desabilitado", async () => {
    const onClick = vi.fn()
    render(
      <SignIn disabled onClick={onClick}>
        Entrar
      </SignIn>
    )
    await userEvent.click(screen.getByRole("button", { name: "Entrar" }))
    expect(onClick).not.toHaveBeenCalled()
  })

  it("aplica largura total com block", () => {
    render(<SignIn block>Entrar</SignIn>)
    expect(screen.getByRole("button", { name: "Entrar" }).className).toContain(
      "w-full"
    )
  })

  it("com asChild delega o elemento (ex.: link)", () => {
    render(
      <SignIn asChild>
        <a href="/login">Entrar</a>
      </SignIn>
    )
    const link = screen.getByRole("link", { name: "Entrar" })
    expect(link).toHaveAttribute("href", "/login")
  })

  it("mantém ícone decorativo sem afetar o nome acessível", async () => {
    render(
      <SignIn>
        <svg aria-hidden="true" focusable="false" />
        Entrar
      </SignIn>
    )
    const btn = screen.getByRole("button", { name: "Entrar" })
    expect(await axe(btn)).toHaveNoViolations()
  })
})
