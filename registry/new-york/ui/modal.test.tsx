import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { axe } from "vitest-axe"

import {
  Modal,
  ModalTrigger,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
  ModalClose,
} from "./modal"

function Sample({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <Modal defaultOpen={defaultOpen}>
      <ModalTrigger>Abrir</ModalTrigger>
      <ModalContent size="small">
        <ModalHeader>
          <ModalTitle>Confirmar ação</ModalTitle>
          <ModalDescription>Esta ação não pode ser desfeita.</ModalDescription>
        </ModalHeader>
        <ModalBody>Conteúdo do modal</ModalBody>
        <ModalFooter>
          <ModalClose>Cancelar</ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

describe("Modal (shadcn-govbr)", () => {
  it("não mostra o conteúdo até abrir", () => {
    render(<Sample />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("abre pelo gatilho e expõe role dialog rotulado pelo título", async () => {
    render(<Sample />)
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }))
    const dialog = screen.getByRole("dialog")
    expect(dialog).toHaveAccessibleName("Confirmar ação")
    expect(dialog).toHaveTextContent("Conteúdo do modal")
  })

  it("mostra o botão de fechar padrão com nome acessível", () => {
    render(<Sample defaultOpen />)
    expect(screen.getByRole("button", { name: "Fechar" })).toBeInTheDocument()
  })

  it("a caixa é reta e usa a largura em token, na camada do DS", () => {
    render(<Sample defaultOpen />)
    const dialog = screen.getByRole("dialog")
    expect(dialog.className).toContain("[--modal-medium:500px]")
    expect(dialog.className).toContain("[--modal-size:var(--modal-small)]")
    expect(dialog.className).toContain("max-w-[var(--modal-size)]")
    expect(dialog.className).toContain("z-[var(--z-index-layer-4)]")
    // O .br-modal não arredonda os cantos.
    expect(dialog.className).not.toContain("rounded-")
  })

  it("aceita as outras larguras do DS", () => {
    render(
      <Modal defaultOpen>
        <ModalContent size="large">
          <ModalHeader>
            <ModalTitle>Grande</ModalTitle>
          </ModalHeader>
        </ModalContent>
      </Modal>
    )
    expect(screen.getByRole("dialog").className).toContain(
      "[--modal-size:var(--modal-large)]"
    )
  })

  it("as ações do rodapé ficam à direita", () => {
    render(<Sample defaultOpen />)
    const footer = document.querySelector('[data-slot="modal-footer"]')!
    expect(footer.className).toContain("justify-end")
  })

  it("fecha ao acionar o ModalClose", async () => {
    render(<Sample defaultOpen />)
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("fecha com a tecla Escape", async () => {
    render(<Sample defaultOpen />)
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("não tem violações de acessibilidade quando aberto", async () => {
    const { baseElement } = render(<Sample defaultOpen />)
    expect(await axe(baseElement)).toHaveNoViolations()
  })
})
