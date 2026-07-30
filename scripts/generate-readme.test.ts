import { describe, it, expect } from "vitest"

import { separaGeracao, readmeRegerado } from "./generate-readme.mjs"

describe("tabela de itens do README", () => {
  it("está em dia com o registry.json", () => {
    const { novo, atual } = readmeRegerado()
    // Se este teste falhar, alguém mudou a descrição de um item (ou adicionou um
    // item) sem regerar o README. Rode: corepack pnpm readme:build
    expect(novo).toBe(atual)
  })
})

describe("separaGeracao", () => {
  it("extrai a geração do parêntese e limpa o prefixo", () => {
    const { geracao, texto } = separaGeracao(
      "Botão do Design System gov.br (geração 1): variantes primary."
    )
    expect(geracao).toBe(1)
    expect(texto).toBe("Botão gov.br: variantes primary.")
  })

  it("aceita o parêntese com nota depois do número", () => {
    const { geracao, texto } = separaGeracao(
      "Interruptor gov.br (geração 2, conferido contra o UIKIT no Figma): trilha clara."
    )
    expect(geracao).toBe(2)
    expect(texto).toBe("Interruptor gov.br: trilha clara.")
  })

  it("aceita a geração em frase separada (formato do tema)", () => {
    const { geracao, texto } = separaGeracao("Tokens do gov.br. Geração 2. Gerado por x.")
    expect(geracao).toBe(2)
    expect(texto).toBe("Tokens do gov.br. Gerado por x.")
  })

  it("devolve geração nula quando o item não declara uma", () => {
    expect(separaGeracao("Sem marcador.")).toEqual({
      geracao: null,
      texto: "Sem marcador.",
    })
  })
})
