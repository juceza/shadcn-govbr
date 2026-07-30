// Tabs — shadcn-govbr · geração 2 (alinhado ao UIKIT do Figma)
// Abas do Design System gov.br (`.br-tab`). Anatomia conferida no UIKIT
// (nós 78:888 — a tab montada — e 78:852 — o `tab-item` com as variantes
// horizontal/vertical × default/hover/pressed/activated) e no
// node_modules/@govbr-ds/core/dist/components/tab/tab.css + examples.html.
// Estende o Tabs do shadcn/ui (Radix Tabs) — a navegação por setas é a do
// Radix (padrão WAI-ARIA), não reimplementada aqui.
// A raiz SERVE os tokens do DS (--tab-size, --tab-padding, --tab-gap,
// --tab-direction, --tab-active-*, --tab-counter-offset) e as partes apenas
// consomem. Ver CHANGELOG.md.
"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

type TabsSize = "small" | "medium" | "large"

type TabsContextValue = {
  /** `.br-tab[data-counter=true]`: reserva a faixa do contador abaixo da nav. */
  counter: boolean
}

const TabsContext = React.createContext<TabsContextValue>({ counter: false })

type TabsProps = React.ComponentProps<typeof TabsPrimitive.Root> & {
  /** Densidade do DS (`.br-tab.small|.medium|.large`). Padrão: `medium`. */
  size?: TabsSize
  /**
   * `.br-tab[data-counter=true]`: quando alguma aba mostra contador, o DS
   * reserva espaço abaixo da navegação (o contador é posicionado fora do fluxo
   * para não desalinhar a borda inferior das abas).
   */
  counter?: boolean
  /**
   * `.br-tab.inverted` / `.dark-mode` do DS: superfície escura. Só remapeia
   * tokens (nunca classes `dark:`) — e, como no core, a aba ativa passa a usar
   * `--background-light` na borda e `--color` no texto.
   */
  inverted?: boolean
}

function Tabs({
  className,
  size = "medium",
  counter = false,
  inverted = false,
  ...props
}: TabsProps) {
  return (
    <TabsContext.Provider value={{ counter }}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-size={size}
        data-counter={counter ? "" : undefined}
        data-inverted={inverted ? "" : undefined}
        className={cn(
          // Tokens do `.br-tab` servidos na raiz (as partes só consomem).
          "[--tab-padding:var(--spacing-scale-3x)]",
          "[--tab-small:var(--spacing-scale-base)]",
          "[--tab-medium:var(--spacing-scale-2x)]",
          "[--tab-large:var(--spacing-scale-3x)]",
          size === "small" && "[--tab-size:var(--tab-small)]",
          size === "medium" && "[--tab-size:var(--tab-medium)]",
          size === "large" && "[--tab-size:var(--tab-large)]",
          // UIKIT: abaixo de 576px o ícone empilha sobre o rótulo (o
          // `flex-column flex-sm-row` + `mb-1`/`mr-sm-1` do examples.html).
          "[--tab-direction:row] [--tab-gap:var(--spacing-scale-base)]",
          "max-[576px]:[--tab-direction:column] max-[576px]:[--tab-gap:var(--spacing-scale-half)]",
          // Aba ativa: cor da borda e do texto (o `.inverted` troca as duas).
          "[--tab-active-border:var(--active)] [--tab-active-color:var(--active)]",
          // Faixa reservada ao contador (`[data-counter=true] .tab-nav ul`).
          "[--tab-counter-offset:calc(var(--spacing-scale-2x)_+_var(--font-size-scale-up-02)_+_var(--spacing-scale-base))]",
          // `.br-tab.inverted` / `.dark-mode`: só remapeia tokens.
          inverted && [
            "[--color:var(--color-dark)]",
            "[--color-rgb:var(--color-dark-rgb)]",
            "[--text-color:var(--color-dark)]",
            "[--interactive:var(--interactive-dark)]",
            "[--interactive-rgb:var(--interactive-dark-rgb)]",
            "[--visited:var(--visited-dark)]",
            "[--hover:var(--hover-dark)]",
            "[--pressed:var(--pressed-dark)]",
            "[--focus-color:var(--focus-color-dark)]",
            "[--focus:var(--focus-color-dark)]",
            "[--tab-active-border:var(--background-light)]",
            "[--tab-active-color:var(--color)]",
          ],
          "flex flex-col",
          className
        )}
        {...props}
      />
    </TabsContext.Provider>
  )
}

type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List> & {
  /** Classes da caixa que rola (o `.tab-nav` do DS, envolta da lista). */
  containerClassName?: string
}

function TabsList({ className, containerClassName, ...props }: TabsListProps) {
  const { counter } = React.useContext(TabsContext)
  return (
    // `.tab-nav`: o DS separa a caixa que rola (nav) da lista que carrega a
    // borda (ul) — é o que mantém o contador dentro da área rolável.
    <div
      data-slot="tabs-nav"
      className={cn(
        "w-full overflow-x-auto",
        // `[data-counter=true]`: espaço para o contador, que fica fora do fluxo.
        // O DS reserva por `margin-bottom` na lista; aqui a reserva é
        // `padding-bottom` na caixa que rola — mesma geometria, e o espaço fica
        // dentro da área rolável (uma margem da lista escaparia dela).
        counter && "pb-[var(--tab-counter-offset)]",
        // Barra de rolagem do `.tab-nav` (o DS estiliza a do WebKit).
        "[&::-webkit-scrollbar]:h-[var(--spacing-scale-base)]",
        "[&::-webkit-scrollbar]:w-[var(--spacing-scale-base)]",
        "[&::-webkit-scrollbar-track]:bg-[var(--gray-10)]",
        "[&::-webkit-scrollbar-thumb]:bg-[var(--gray-30)]",
        "hover:[&::-webkit-scrollbar-thumb]:bg-[var(--gray-40)]",
        containerClassName
      )}
    >
      <TabsPrimitive.List
        data-slot="tabs-list"
        className={cn(
          "flex w-full items-stretch",
          // `.tab-nav ul`: borda inferior de 1px (longhands — o shorthand
          // `border-bottom` não é resolvido pelo tailwind-merge).
          "[border-bottom-width:var(--surface-width-sm)]",
          "[border-bottom-style:solid]",
          "[border-bottom-color:var(--border-color)]",
          className
        )}
        {...props}
      />
    </div>
  )
}

type TabsTriggerProps = React.ComponentProps<typeof TabsPrimitive.Trigger> & {
  /**
   * Ícone decorativo à esquerda do rótulo (empilhado acima dele abaixo de
   * 576px, como no DS). Recebe `aria-hidden` — passe qualquer nó, inclusive
   * um `<FontAwesomeIcon />`, sem que o item declare Font Awesome.
   */
  icon?: React.ReactNode
  /**
   * Contador do DS (o `.results`, ex.: `(124)`), exibido abaixo da aba. Exige
   * `counter` na raiz para que a navegação reserve o espaço.
   */
  count?: React.ReactNode
  /**
   * Texto acessível do contador (ex.: `"124 resultados"`). Quando informado, o
   * contador visível vira decorativo e este texto entra no nome da aba.
   */
  countLabel?: string
}

function TabsTrigger({
  className,
  icon,
  count,
  countLabel,
  children,
  ...props
}: TabsTriggerProps) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex items-center justify-center whitespace-nowrap text-center",
        "cursor-pointer bg-transparent",
        "px-[var(--tab-padding)] py-[var(--tab-size)]",
        "[font-size:var(--font-size-scale-up-02)] [font-weight:var(--font-weight-medium)] leading-none",
        "text-[var(--color)]",
        // Indicador: borda inferior de 4px, transparente até a aba ficar ativa.
        // Longhands por causa do tailwind-merge (o shorthand vazaria).
        "[border-bottom-width:var(--surface-width-lg)]",
        "[border-bottom-style:solid]",
        "[border-bottom-color:transparent]",
        "data-[state=active]:[border-bottom-color:var(--tab-active-border)]",
        "data-[state=active]:text-[var(--tab-active-color)]",
        "data-[state=active]:[--tab-count-weight:var(--font-weight-semi-bold)]",
        "transition-[color,border-color,background-image] [transition-duration:var(--duration-fast)]",
        // Hover e pressed por sobreposição (UIKIT: rgba do texto a 16% e 45%).
        "enabled:hover:[background-image:linear-gradient(rgba(var(--color-rgb),var(--hover)),rgba(var(--color-rgb),var(--hover)))]",
        "enabled:active:[background-image:linear-gradient(rgba(var(--color-rgb),var(--pressed)),rgba(var(--color-rgb),var(--pressed)))]",
        // Foco visível: outline tracejado, recuado 4px como o `.tab-item` do DS.
        "[--focus-offset:calc(var(--spacing-scale-half)*-1)]",
        "outline-none",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)]",
        "focus-visible:[outline-offset:var(--focus-offset)]",
        "focus-visible:[outline-color:var(--focus)]",
        "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
        className
      )}
      {...props}
    >
      <span
        data-slot="tabs-trigger-content"
        className="flex items-center justify-center gap-[var(--tab-gap)] [flex-direction:var(--tab-direction)]"
      >
        {icon != null && (
          <span
            data-slot="tabs-trigger-icon"
            aria-hidden="true"
            className="inline-flex shrink-0 items-center justify-center"
          >
            {icon}
          </span>
        )}
        {children}
      </span>
      {/* Separador só para o nome acessível: espaço em branco não vira item
          de flex, então não altera o desenho. */}
      {count != null && " "}
      {count != null && (
        <span
          data-slot="tabs-trigger-count"
          className={cn(
            "absolute left-0 right-0 [top:100%] flex justify-center",
            "mt-[var(--spacing-scale-2x)]",
            "[font-size:var(--font-size-scale-base)]",
            "[font-weight:var(--tab-count-weight,var(--font-weight-regular))]"
          )}
        >
          <span aria-hidden={countLabel ? "true" : undefined}>{count}</span>
          {countLabel && <span className="sr-only">{countLabel}</span>}
        </span>
      )}
    </TabsPrimitive.Trigger>
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        // `.tab-content .tab-panel` usa --text-color, que o DS define igual a
        // --color; o tema deste registry só serve --color.
        "text-[var(--text-color,var(--color))] pt-[var(--spacing-scale-2x)]",
        "outline-none",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
