import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import { Upload } from "./upload"

function file(name: string, size = 8) {
  return new File(["x".repeat(size)], name, { type: "text/plain" })
}

describe("Upload (shadcn-govbr)", () => {
  it("expõe um input de arquivo com nome acessível vindo do rótulo", () => {
    render(<Upload id="doc" label="Envio de documentos" />)
    const input = screen.getByLabelText(/Envio de documentos/)
    expect(input).toHaveAttribute("type", "file")
    expect(input).not.toHaveClass("hidden")
  })

  it("usa o texto de área do DS conforme o multiple", () => {
    const { rerender } = render(<Upload label="Envio" />)
    expect(screen.getByText("Selecione o arquivo")).toBeInTheDocument()
    rerender(<Upload label="Envio" multiple />)
    expect(screen.getByText("Selecione o(s) arquivo(s)")).toBeInTheDocument()
  })

  it("lista o arquivo selecionado, com o tamanho, e notifica onFilesChange", async () => {
    const onFilesChange = vi.fn()
    render(<Upload label="Envio" onFilesChange={onFilesChange} />)
    const input = screen.getByLabelText(/Envio/)
    await userEvent.upload(input, file("contrato.pdf", 10))
    expect(screen.getByText("contrato.pdf")).toBeInTheDocument()
    expect(screen.getByText("10 bytes")).toBeInTheDocument()
    expect(onFilesChange).toHaveBeenCalledWith([expect.any(File)])
  })

  it("remove um arquivo da lista pelo botão com nome do arquivo", async () => {
    render(<Upload label="Envio" />)
    const input = screen.getByLabelText(/Envio/)
    await userEvent.upload(input, file("foto.png"))
    await userEvent.click(
      screen.getByRole("button", { name: "Remover foto.png" })
    )
    expect(screen.queryByText("foto.png")).not.toBeInTheDocument()
  })

  it("com multiple acumula os arquivos; sem multiple substitui", async () => {
    const { rerender, unmount } = render(<Upload label="Envio" multiple />)
    await userEvent.upload(screen.getByLabelText(/Envio/), [
      file("a.txt"),
      file("b.txt"),
    ])
    expect(screen.getByText("a.txt")).toBeInTheDocument()
    expect(screen.getByText("b.txt")).toBeInTheDocument()
    rerender(<Upload label="Envio" multiple />)
    unmount()

    render(<Upload label="Envio" />)
    const single = screen.getByLabelText(/Envio/)
    await userEvent.upload(single, file("v1.txt"))
    await userEvent.upload(single, file("v2.txt"))
    expect(screen.queryByText("v1.txt")).not.toBeInTheDocument()
    expect(screen.getByText("v2.txt")).toBeInTheDocument()
  })

  it("respeita o estado desabilitado", () => {
    render(<Upload label="Envio" disabled />)
    expect(screen.getByLabelText(/Envio/)).toBeDisabled()
  })

  it.each([
    ["success", "--success"],
    ["danger", "--danger"],
    ["warning", "--warning"],
    ["info", "--info"],
  ] as const)("aplica a borda de feedback %s", (status, token) => {
    const { container } = render(<Upload label="Envio" status={status} />)
    const raiz = container.querySelector('[data-slot="upload"]')!
    expect(raiz.className).toContain(`[--upload-border-color:var(${token})]`)
    expect(raiz).toHaveAttribute("data-status", status)
  })

  it("mostra o carregamento do DS quando loading", () => {
    render(<Upload label="Envio" loading />)
    expect(screen.getByRole("status")).toBeInTheDocument()
  })

  it("pinta o arquivo inválido e mostra a mensagem no lugar do tamanho", async () => {
    render(
      <Upload
        label="Envio"
        fileError={(f) => (f.name === "ruim.exe" ? "Formato inválido" : undefined)}
      />
    )
    await userEvent.upload(screen.getByLabelText(/Envio/), file("ruim.exe"))
    expect(screen.getByText("Formato inválido")).toBeInTheDocument()
    expect(screen.getByText("ruim.exe").className).toContain(
      "text-[var(--danger)]"
    )
  })

  it("anuncia a lista por região viva", async () => {
    const { container } = render(<Upload label="Envio" />)
    await userEvent.upload(screen.getByLabelText(/Envio/), file("nota.pdf"))
    expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent(
      "1 arquivo selecionado"
    )
  })

  it("marca a área ao arrastar e usa o cursor de soltar do DS", () => {
    const { container } = render(<Upload label="Envio" />)
    const area = container.querySelector(
      '[data-slot="upload-area"]'
    ) as HTMLElement
    expect(area.className).toContain(
      "data-[drag-over]:cursor-[var(--ondrop-cursor)]"
    )
    fireEvent.dragOver(area)
    expect(area).toHaveAttribute("data-drag-over")
    expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent(
      "Solte os arquivos para enviar"
    )
  })

  it("não tem violações de acessibilidade", async () => {
    const { container } = render(
      <Upload
        id="a11y"
        label="Anexar arquivo"
        helperText="Função de prevenir erros."
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
