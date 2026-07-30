import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

// O theme.css é GERADO por scripts/generate-theme.mjs. Estes testes travam o
// que o consumidor recebe: a escala tipográfica do gov.br e — sobretudo — as
// regras que a APLICAM. A escala sozinha já estava certa há gerações; o que
// faltava (e este arquivo impede de sumir de novo) era o `@layer base` aplicar
// o corpo em 14px/1,45 e os papéis h1–h6 do DS.
//
// Conferido contra o UIKIT do Figma, nó 20:824 (`font-type`) — ver
// docs/decisoes/tipografia-rawline.md.

const THEME_CSS = readFileSync(
  resolve(__dirname, "theme.css"),
  "utf8"
)

/** Extrai o corpo do último bloco `@layer base { … }` do arquivo. */
const layerBase = (() => {
  const start = THEME_CSS.indexOf("@layer base {")
  expect(start, "o theme.css precisa ter um @layer base").toBeGreaterThan(-1)
  return THEME_CSS.slice(start)
})()

/** Pega o corpo da regra de um seletor dentro do @layer base. */
function rule(selector: string, from: string = layerBase): string {
  const re = new RegExp(
    `(^|\\n)\\s*${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`
  )
  const m = from.match(re)
  expect(m, `regra "${selector}" ausente do @layer base`).not.toBeNull()
  return m![2]
}

/** O trecho dentro do `@media (min-width: 576px)` do @layer base. */
const wideMedia = (() => {
  const start = layerBase.indexOf("@media (min-width: 576px)")
  expect(start, "falta a media query de 576px").toBeGreaterThan(-1)
  return layerBase.slice(start)
})()

describe("theme.css — escala tipográfica", () => {
  it("serve os nove pesos do gov.br, de thin (100) a black (900)", () => {
    const pesos: [string, string][] = [
      ["thin", "100"],
      ["extra-light", "200"],
      ["light", "300"],
      ["regular", "400"],
      ["medium", "500"],
      ["semi-bold", "600"],
      ["bold", "700"],
      ["extra-bold", "800"],
      ["black", "900"],
    ]
    for (const [nome, valor] of pesos) {
      expect(THEME_CSS).toContain(`--font-weight-${nome}: ${valor};`)
    }
  })

  it("serve os tamanhos que o UIKIT desenha, com a base em 14px", () => {
    // Faixa usada pelos papéis do nó 20:824 (down-01 … up-06).
    const tamanhos: [string, string][] = [
      ["down-01", "11.662px"],
      ["base", "14px"],
      ["up-01", "16.8px"],
      ["up-02", "20.16px"],
      ["up-03", "24.192px"],
      ["up-04", "29.036px"],
      ["up-05", "34.832px"],
      ["up-06", "41.804px"],
    ]
    for (const [nome, valor] of tamanhos) {
      const token =
        nome === "base"
          ? `--font-size-scale-base: ${valor};`
          : `--font-size-scale-${nome}: ${valor};`
      expect(THEME_CSS).toContain(token)
    }
  })

  it("serve as três entrelinhas e a família com a Rawline à frente", () => {
    expect(THEME_CSS).toContain("--font-line-height-low: 1.15;")
    expect(THEME_CSS).toContain("--font-line-height-medium: 1.45;")
    expect(THEME_CSS).toContain("--font-line-height-high: 1.85;")
    expect(THEME_CSS).toContain(
      "--font-family-base: Rawline,Raleway,sans-serif;"
    )
  })
})

describe("theme.css — @font-face da Rawline", () => {
  it("declara os nove pesos em normal e itálico (18 faces)", () => {
    expect(THEME_CSS.match(/@font-face/g)).toHaveLength(18)
    for (const peso of [100, 200, 300, 400, 500, 600, 700, 800, 900]) {
      expect(THEME_CSS).toContain(`rawline-${peso}.woff2`)
      expect(THEME_CSS).toContain(`rawline-${peso}i.woff2`)
    }
  })

  it("usa font-display: swap em toda face, para não sumir com o texto", () => {
    expect(THEME_CSS.match(/font-display: swap;/g)).toHaveLength(18)
  })
})

describe("theme.css — corpo do texto (body do @govbr-ds/core)", () => {
  const body = rule("body")

  it("aplica a escala do DS, e não o padrão de 16px do navegador", () => {
    expect(body).toContain("font-size: var(--font-size);")
    expect(body).toContain("--font-size: var(--font-size-scale-base);")
    expect(body).toContain("line-height: var(--line-height);")
    expect(body).toContain("--line-height: var(--font-line-height-medium);")
  })

  it("declara os aliases contextuais que os componentes leem", () => {
    // `pagination.tsx` escreve [font-weight:var(--font-weight)]: sem este
    // alias a declaração é inválida e o navegador a descarta em silêncio.
    expect(body).toContain("--font-weight: var(--font-weight-regular);")
    expect(body).toContain("font-weight: var(--font-weight);")
  })

  it("aplica a família Rawline", () => {
    expect(body).toContain("font-family: var(--font-family-base);")
  })
})

describe("theme.css — papéis h1–h6 (UIKIT nó 20:824)", () => {
  // Retrato = coluna `-4col` do Figma; largo = coluna de desktop.
  const papeis: [string, string, string, string, string][] = [
    // [seletor, tamanho retrato, peso retrato, tamanho largo, peso largo]
    ["h1, .h1", "up-04", "medium", "up-06", "light"],
    ["h2, .h2", "up-03", "semi-bold", "up-05", "regular"],
    ["h3, .h3", "up-02", "bold", "up-04", "medium"],
    ["h4, .h4", "up-01", "bold", "up-03", "semi-bold"],
    ["h5, .h5", "base", "extra-bold", "up-02", "bold"],
    ["h6, .h6", "down-01", "extra-bold", "up-01", "extra-bold"],
  ]

  it.each(papeis)(
    "%s: retrato em %s/%s e, a partir de 576px, %s/%s",
    (seletor, tamRetrato, pesoRetrato, tamLargo, pesoLargo) => {
      const size = (n: string) =>
        n === "base"
          ? "font-size: var(--font-size-scale-base);"
          : `font-size: var(--font-size-scale-${n});`

      const retrato = rule(seletor)
      expect(retrato).toContain(size(tamRetrato))
      expect(retrato).toContain(`font-weight: var(--font-weight-${pesoRetrato});`)
      // Cabeçalho usa a entrelinha curta do DS.
      expect(retrato).toContain("line-height: var(--font-line-height-low);")

      const largo = rule(seletor, wideMedia)
      expect(largo).toContain(size(tamLargo))
      expect(largo).toContain(`font-weight: var(--font-weight-${pesoLargo});`)
    }
  )

  it("h5 e h6 vão em caixa alta, como o UIKIT desenha", () => {
    expect(rule("h5, .h5")).toContain("text-transform: uppercase;")
    expect(rule("h6, .h6")).toContain("text-transform: uppercase;")
  })

  it("as classes .h1–.h6 acompanham os elementos", () => {
    // É o que permite corrigir aparência sem quebrar a hierarquia semântica:
    // <h3 className="h2"> mantém o nível certo com o peso visual desejado.
    for (const n of [1, 2, 3, 4, 5, 6]) {
      expect(layerBase).toMatch(new RegExp(`h${n}, \\.h${n}\\s*\\{`))
    }
  })

  it("o parágrafo fica no corpo de 14px/1,45 do core.css", () => {
    const p = rule("p")
    expect(p).toContain("font-size: var(--font-size-scale-base);")
    expect(p).toContain("font-weight: var(--font-weight-regular);")
    expect(p).toContain("line-height: var(--font-line-height-medium);")
  })
})

describe("theme.css — regras não negociáveis", () => {
  it("não traz paleta escura — o DS gov.br ainda não define uma", () => {
    // Nada de `.dark`/`[data-theme=dark]`/prefers-color-scheme. (Os tokens
    // `--*-dark` do gov.br são outra coisa: pares claro/escuro de contraste
    // que o componente escolhe, não um tema alternativo do sistema.)
    expect(THEME_CSS).not.toMatch(/prefers-color-scheme/)
    expect(THEME_CSS).not.toMatch(/(^|\n|\s)\.dark\b/)
    expect(THEME_CSS).not.toMatch(/\[data-theme=["']?dark/)
  })

  it("os papéis tipográficos ficam em @layer base, para o consumidor poder sobrescrever", () => {
    // Fora da camada base, um utilitário do Tailwind perderia para estas
    // regras de elemento e o consumidor precisaria de !important.
    const foraDaCamada = THEME_CSS.slice(0, THEME_CSS.indexOf("@layer base {"))
    expect(foraDaCamada).not.toMatch(/(^|\n)\s*h1, \.h1\s*\{/)
    expect(foraDaCamada).not.toMatch(/(^|\n)\s*p\s*\{/)
  })
})
