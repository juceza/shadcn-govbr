// Skip Link — shadcn-govbr · geração 1
// Barra de links de pular navegação do Design System gov.br (.br-skiplink).
// Geometria, estrutura e ARIA conferidos contra o UIKIT no Figma (nó 152:2533,
// única variante `type=Default`) e contra
// @govbr-ds/core/dist/components/skiplink/skiplink.css + examples.html.
//
// No DS o .br-skiplink é o *container* (<nav role="menubar">) e cada atalho é um
// .br-item (<a role="menuitem">) com a tecla de acesso mostrada numa .br-tag —
// por isso este item **reaproveita** os itens `item` e `tag` do registry em vez
// de reimplementar o estilo da linha e da etiqueta.
//
// O truque de esconder é o do DS: `top: -100vh` com position absolute/fixed —
// nunca display:none/visibility:hidden, que tirariam o link da ordem de foco.
// Ver CHANGELOG.md (item "skip-link").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Item } from "@/registry/new-york/ui/item"
import { Tag } from "@/registry/new-york/ui/tag"

type SkipLinkContextValue = {
  /** `.br-skiplink.full`: barra horizontal única que desliza inteira. */
  full: boolean
  /** Mostra a etiqueta com a tecla de acesso (prop `showTag` do UIKIT). */
  showTag: boolean
}

const SkipLinkContext = React.createContext<SkipLinkContextValue>({
  full: false,
  showTag: true,
})

type SkipLinkProps = React.ComponentProps<"nav"> &
  Partial<SkipLinkContextValue>

function SkipLink({
  className,
  full = false,
  showTag = true,
  ...props
}: SkipLinkProps) {
  // No modo `full` quem desliza é a barra: o DS usa :focus-within. O estado é
  // espelhado em data-state para ficar observável (e testável) sem depender de
  // CSS computado.
  const [visible, setVisible] = React.useState(false)

  return (
    <SkipLinkContext.Provider value={{ full, showTag }}>
      <nav
        data-slot="skip-link"
        // ARIA do DS oficial (examples.html do core): menubar + menuitem. Os
        // links seguem tabuláveis um a um — não há gestão de tabindex.
        role="menubar"
        data-full={full || undefined}
        data-state={visible ? "visible" : "hidden"}
        onFocus={() => full && setVisible(true)}
        onBlur={(event) => {
          if (!full) return
          if (event.currentTarget.contains(event.relatedTarget as Node | null))
            return
          setVisible(false)
        }}
        className={cn(
          // Bloco de tokens do .br-skiplink: servido aqui, consumido abaixo e
          // pelos itens.
          "[--skiplink-layer:var(--z-index-layer-4)]",
          "[--skiplink-margin:var(--spacing-scale-2x)]",
          "[--skiplink-min-width:300px]",
          "[--skiplink-shadow:var(--surface-shadow-lg)]",
          "[--skiplink-duration:150ms]",
          "[--skiplink-timing-function:ease-out]",
          "fixed left-[var(--skiplink-margin)] z-[var(--skiplink-layer)]",
          "inline-flex",
          full
            ? [
                "flex-row top-[-100vh]",
                "[box-shadow:var(--skiplink-shadow)]",
                "[transition-property:top]",
                "[transition-duration:var(--skiplink-duration)]",
                "[transition-timing-function:var(--skiplink-timing-function)]",
                "focus-within:top-0 data-[state=visible]:top-0",
              ]
            : "flex-col top-0",
          className
        )}
        {...props}
      />
    </SkipLinkContext.Provider>
  )
}

type SkipLinkItemProps = React.ComponentProps<"a"> & {
  /** Sobrescreve o `showTag` da barra para este atalho. */
  showTag?: boolean
}

function SkipLinkItem({
  className,
  showTag,
  accessKey,
  children,
  ...props
}: SkipLinkItemProps) {
  const { full, showTag: showTagFromRoot } = React.useContext(SkipLinkContext)
  const [visible, setVisible] = React.useState(false)
  const comTag = (showTag ?? showTagFromRoot) && Boolean(accessKey)

  return (
    <Item
      asChild
      interactive
      className={cn(
        // O UIKIT desenha a linha com 60px de altura: 28px da etiqueta mais
        // --spacing-scale-2x acima e abaixo. O .br-item consome
        // --item-padding-y, então basta servi-lo aqui.
        "[--item-padding-y:var(--spacing-scale-2x)]",
        // A tinta da linha é interativa (azul), como no UIKIT; a sobreposição
        // de hover/pressed do .br-item segue --color-rgb, então apontamos esse
        // token para o rgb interativo em vez de repintar nada à mão.
        "[--color:var(--interactive)] [--color-rgb:var(--interactive-rgb)]",
        "inline-flex w-auto items-center whitespace-nowrap no-underline",
        "gap-[var(--spacing-scale-2x)]",
        "[font-size:var(--font-size-scale-up-01)]",
        "[font-weight:var(--font-weight-semi-bold)]",
        full
          ? // .br-skiplink.full a: fica no fluxo da barra, sem sombra própria.
            "relative top-0 min-w-0 shadow-none"
          : [
              // .br-skiplink a: todos empilhados no mesmo ponto, fora da tela,
              // e cada um desliza sozinho ao receber foco.
              "absolute top-[-100vh] min-w-[var(--skiplink-min-width)]",
              "[box-shadow:var(--skiplink-shadow)]",
              "[transition-property:top]",
              "[transition-duration:var(--skiplink-duration)]",
              "[transition-timing-function:var(--skiplink-timing-function)]",
              "focus:top-0 data-[state=visible]:top-0",
            ],
        className
      )}
    >
      <a
        data-slot="skip-link-item"
        role="menuitem"
        accessKey={accessKey}
        data-state={visible ? "visible" : "hidden"}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        {...props}
      >
        {children}
        {comTag && (
          <Tag
            aria-hidden="true"
            // Etiqueta de texto (28px, como o UIKIT desenha), pintada de azul
            // pelo gancho de ênfase do DS — o mesmo papel do `bg-*` do core.
            className="[--tag-background:var(--interactive)] [--tag-color:var(--color-dark)]"
          >
            {accessKey}
          </Tag>
        )}
      </a>
    </Item>
  )
}

export { SkipLink, SkipLinkItem }
