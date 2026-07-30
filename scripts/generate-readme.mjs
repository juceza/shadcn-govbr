// Reescreve a tabela "Itens disponíveis" do README a partir do registry.json.
//
// Por que existe: as descrições dos itens já vivem no registry.json (é de lá que
// a vitrine as lê). A tabela do README era uma segunda cópia, feita à mão, e
// defasou — chegou a descrever estados que os componentes não têm mais. Aqui a
// tabela passa a ser derivada, e `scripts/generate-readme.test.ts` falha se
// alguém editar o README à mão sem regerar.
//
// Uso:
//   node scripts/generate-readme.mjs            # reescreve o README
//   node scripts/generate-readme.mjs --check    # só verifica (sai 1 se defasado)
import { readFileSync, writeFileSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const REGISTRY = resolve(raiz, "registry.json")
const README = resolve(raiz, "README.md")

const INICIO = "<!-- itens:início (gerado por scripts/generate-readme.mjs) -->"
const FIM = "<!-- itens:fim -->"

// "(geração 2, conferido contra o UIKIT no Figma)" ou "Geração 2." (o tema).
const GERACAO = /\(gera[çc][ãa]o\s+(\d+)[^)]*\)\s*:?\s*|\s*Gera[çc][ãa]o\s+(\d+)\.\s*/

/** Extrai o número da geração e devolve a descrição sem esse marcador. */
export function separaGeracao(descricao) {
  const achado = descricao.match(GERACAO)
  if (!achado) return { geracao: null, texto: descricao.trim() }
  const geracao = Number(achado[1] ?? achado[2])
  let texto = descricao.replace(GERACAO, achado[1] ? ": " : " ").trim()
  // O prefixo "Nome do Design System gov.br: ..." vira "Nome gov.br: ..." —
  // a tabela inteira é do gov.br, repetir o nome completo em 40 linhas é ruído.
  texto = texto.replace(/ do Design System gov\.br(?=\s*[:,])/, " gov.br")
  // Tirar o marcador de geração deixa espaço sobrando antes da pontuação.
  texto = texto.replace(/\s+([:,.;])/g, "$1").replace(/ {2,}/g, " ")
  return { geracao, texto }
}

/** Escapa o que quebraria a célula da tabela markdown. */
function celula(texto) {
  return texto.replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ")
}

export function montaTabela(registry) {
  const linhas = [
    "| Item | Tipo | Geração | Descrição |",
    "| ---- | ---- | ------- | --------- |",
  ]
  for (const item of registry.items) {
    const { geracao, texto } = separaGeracao(item.description ?? "")
    linhas.push(
      `| \`${item.name}\` | \`${item.type}\` | ${geracao ?? "—"} | ${celula(texto)} |`
    )
  }
  return linhas.join("\n")
}

export function aplica(readme, tabela) {
  const i = readme.indexOf(INICIO)
  const f = readme.indexOf(FIM)
  if (i === -1 || f === -1) {
    throw new Error(
      `README.md sem os marcadores ${INICIO} / ${FIM} — não sei onde escrever a tabela.`
    )
  }
  return readme.slice(0, i + INICIO.length) + "\n\n" + tabela + "\n\n" + readme.slice(f)
}

/** Lê registry.json + README.md do disco e devolve o README já regerado. */
export function readmeRegerado() {
  const registry = JSON.parse(readFileSync(REGISTRY, "utf8"))
  const atual = readFileSync(README, "utf8")
  return { registry, atual, novo: aplica(atual, montaTabela(registry)) }
}

// Só executa quando chamado direto — o teste importa as funções acima.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { registry, atual, novo } = readmeRegerado()
  if (process.argv.includes("--check")) {
    if (novo !== atual) {
      console.error(
        "README.md está defasado em relação ao registry.json. Rode: pnpm readme:build"
      )
      process.exit(1)
    }
    console.log(`README.md em dia (${registry.items.length} itens).`)
  } else {
    writeFileSync(README, novo)
    console.log(`README.md: tabela regerada com ${registry.items.length} itens.`)
  }
}
