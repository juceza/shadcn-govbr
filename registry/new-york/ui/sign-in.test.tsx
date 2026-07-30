import * as React from "react"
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

  it("é type=button por padrão, para não enviar o formulário em volta", async () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <SignIn>Entrar</SignIn>
      </form>
    )
    const btn = screen.getByRole("button", { name: "Entrar" })
    expect(btn).toHaveAttribute("type", "button")
    await userEvent.click(btn)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("a ênfase padrão usa a superfície do sign-in e a tinta interativa", () => {
    render(<SignIn>Entrar</SignIn>)
    const { className } = screen.getByRole("button", { name: "Entrar" })
    expect(className).toContain("[--sign-in-background:var(--gray-2)]")
    expect(className).toContain("text-[var(--interactive)]")
    // O sign-in aperta o padding do botão para 16px.
    expect(className).toContain("px-[var(--spacing-scale-2x)]")
  })

  it("a ênfase primary pinta o fundo com --interactive-light", () => {
    render(<SignIn variant="primary">Entrar</SignIn>)
    const { className } = screen.getByRole("button", { name: "Entrar" })
    expect(className).toContain("[--sign-in-background:var(--interactive-light)]")
    expect(className).toContain("text-[var(--color-dark)]")
  })

  it("inverted remapeia os tokens de tinta para os pares *-dark", () => {
    render(<SignIn inverted>Entrar</SignIn>)
    const { className } = screen.getByRole("button", { name: "Entrar" })
    expect(className).toContain("[--interactive:var(--interactive-dark)]")
    expect(className).toContain("[--focus-color:var(--focus-color-dark)]")
    expect(className).toContain("[--sign-in-background:var(--background-dark)]")
    // Nenhuma classe `dark:` — a inversão é por token.
    expect(className).not.toContain("dark:")
  })

  it("o tipo icônico (circle) zera o padding e exige nome acessível", async () => {
    render(
      <SignIn circle aria-label="Entrar com gov.br">
        <svg aria-hidden="true" focusable="false" />
      </SignIn>
    )
    const btn = screen.getByRole("button", { name: "Entrar com gov.br" })
    expect(btn.className).not.toContain("px-[var(--spacing-scale-2x)]")
    expect(await axe(btn)).toHaveNoViolations()
  })

  it("limita a altura da marca em imagem ao token do DS", () => {
    render(
      <SignIn>
        Entrar com <img src="/govbr.png" alt="gov.br" />
      </SignIn>
    )
    const btn = screen.getByRole("button", { name: /Entrar com/ })
    expect(btn.className).toContain("[&_img]:max-h-[var(--sign-in-img)]")
    expect(btn.className).toContain("[--sign-in-img:var(--spacing-scale-2xh)]")
  })

  it("herda o estado de carregamento do Button (aria-busy e bloqueio)", async () => {
    const onClick = vi.fn()
    render(
      <SignIn loading onClick={onClick}>
        Entrar
      </SignIn>
    )
    const btn = screen.getByRole("button", { name: "Entrar" })
    expect(btn).toHaveAttribute("aria-busy", "true")
    await userEvent.click(btn)
    expect(onClick).not.toHaveBeenCalled()
  })
})
