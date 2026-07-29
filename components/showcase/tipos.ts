import type * as React from "react"

/** Uma amostra da vitrine — sempre corresponde a um item do `registry.json`. */
export type Demo = {
  /** `name` do item no registry.json; também é a âncora (`#id`) da seção. */
  id: string
  /** Nome exibido no título da seção. */
  nome: string
  /** Página do componente no gov.br/ds, quando existe. */
  doc?: string
  /** O que aparece na área de preview. */
  demo: React.ReactNode
}

/** Agrupamento das amostras no sumário e no corpo da página. */
export type Categoria = {
  id: string
  titulo: string
  demos: Demo[]
}
