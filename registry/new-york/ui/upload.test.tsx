import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Upload } from "./upload"

function file(name: string) {
  return new File(["conteúdo"], name, { type: "text/plain" })
}

describe("Upload (shadcn-govbr)", () => {
  it("expõe um input de arquivo com nome acessível vindo do rótulo", () => {
    render(<Upload id="doc" label="Enviar documento" />)
    expect(screen.getByLabelText("Enviar documento")).toHaveAttribute(
      "type",
      "file"
    )
  })

  it("lista o arquivo selecionado e notifica onFilesChange", async () => {
    const onFilesChange = vi.fn()
    render(<Upload label="Enviar" onFilesChange={onFilesChange} />)
    const input = screen.getByLabelText("Enviar")
    await userEvent.upload(input, file("contrato.pdf"))
    expect(screen.getByText("contrato.pdf")).toBeInTheDocument()
    expect(onFilesChange).toHaveBeenCalledWith([expect.any(File)])
  })

  it("remove um arquivo da lista", async () => {
    render(<Upload label="Enviar" />)
    const input = screen.getByLabelText("Enviar")
    await userEvent.upload(input, file("foto.png"))
    expect(screen.getByText("foto.png")).toBeInTheDocument()
    await userEvent.click(
      screen.getByRole("button", { name: "Remover foto.png" })
    )
    expect(screen.queryByText("foto.png")).not.toBeInTheDocument()
  })

  it("com multiple acumula os arquivos", async () => {
    render(<Upload label="Enviar" multiple />)
    const input = screen.getByLabelText("Enviar")
    await userEvent.upload(input, [file("a.txt"), file("b.txt")])
    expect(screen.getByText("a.txt")).toBeInTheDocument()
    expect(screen.getByText("b.txt")).toBeInTheDocument()
  })

  it("sem multiple, um novo arquivo substitui o anterior", async () => {
    render(<Upload label="Enviar" />)
    const input = screen.getByLabelText("Enviar")
    await userEvent.upload(input, file("v1.txt"))
    await userEvent.upload(input, file("v2.txt"))
    expect(screen.queryByText("v1.txt")).not.toBeInTheDocument()
    expect(screen.getByText("v2.txt")).toBeInTheDocument()
  })

  it("respeita o estado desabilitado", () => {
    render(<Upload label="Enviar" disabled />)
    expect(screen.getByLabelText("Enviar")).toBeDisabled()
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(<Upload id="a11y" label="Anexar arquivo" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
