// Empty — shadcn-govbr · geração 1
// Estado vazio ("não encontramos o que você está procurando") do Design System
// gov.br. Estende o Empty do shadcn/ui — mesma anatomia e mesmos `data-slot`
// (Empty/Header/Media/Title/Description/Content) — trocando o tema do shadcn
// pelos tokens do @govbr-ds/core.
//
// Procedência (ver CHANGELOG.md, item "empty"):
// - o UIKIT **não desenha** um bloco de estado vazio. O nó `136:923` chamado
//   "empty" é um quadrado de 32×32 (`--icon-size-2x`) com uma única `surface`
//   em Gray/gray-01 e opacidade 0: é o **espaço reservado da mídia**, não o
//   componente. Daí `--empty-media-size` nascer em `--icon-size-2x`;
// - o `@govbr-ds/core` também não tem componente `empty`. O único precedente é
//   o `.br-item.not-found` que o `select` injeta por JS (ilustração + a frase
//   "Não encontramos o que você está procurando!") — markup interno daquele
//   componente, sem CSS próprio.
// A ilustração/ícone é **conteúdo do consumidor** (`EmptyMedia`), não vem
// embutida. Sem ícone próprio → não declara Font Awesome.
"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type EmptyProps = React.ComponentProps<"div"> & {
  /**
   * Anuncia o bloco em leitor de tela (`role="status"` + `aria-live="polite"`).
   * Mantenha ligado quando o estado vazio aparece **depois** de uma busca ou
   * filtro — é a troca de conteúdo que precisa ser falada. Desligue
   * (`announce={false}`) quando ele já nasce na tela junto com a página e o
   * texto é alcançável pela leitura normal.
   */
  announce?: boolean
}

function Empty({ className, announce = true, ...props }: EmptyProps) {
  return (
    <div
      data-slot="empty"
      role={announce ? "status" : undefined}
      aria-live={announce ? "polite" : undefined}
      className={cn(
        // A raiz **serve** os tokens do bloco; as partes apenas os consomem,
        // então dá para retunar o estado vazio inteiro sobrescrevendo-os.
        "[--empty-padding:var(--spacing-scale-4x)]",
        "[--empty-padding-lg:var(--spacing-scale-6x)]",
        "[--empty-gap:var(--spacing-scale-3x)]",
        "[--empty-media-size:var(--icon-size-2x)]",
        "flex min-w-0 flex-1 flex-col items-center justify-center text-center",
        "gap-[var(--empty-gap)]",
        // Respiro do DS: 32px, que abre para 48px a partir do breakpoint de
        // 576px (o `md:p-12` do shadcn traduzido para o breakpoint do gov.br).
        "p-[var(--empty-padding)] min-[576px]:p-[var(--empty-padding-lg)]",
        // Sem borda e sem cantos arredondados — o gov.br não arredonda
        // superfície (mesma regra do Card).
        "bg-[var(--background)] text-[var(--color)]",
        className
      )}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "flex min-w-0 flex-col items-center text-center",
        "gap-[var(--spacing-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  [
    "flex shrink-0 items-center justify-center",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&_img]:max-w-full",
  ].join(" "),
  {
    variants: {
      variant: {
        /** Só o espaço: a ilustração do consumidor manda no próprio tamanho. */
        default: "bg-transparent",
        /**
         * Espaço reservado do UIKIT (nó `136:923`): quadrado de
         * `--empty-media-size` tingido com a superfície alternativa do DS.
         */
        icon: [
          "size-[var(--empty-media-size)]",
          "bg-[var(--background-alternative)] text-[var(--color)]",
          "[&_svg:not([class*='size-'])]:size-[var(--icon-size-base)]",
        ].join(" "),
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant}
      // A ilustração de um estado vazio é decorativa: o que informa é o título.
      // O consumidor pode reverter passando `aria-hidden={false}`.
      aria-hidden="true"
      className={cn(emptyMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

type EmptyTitleProps = React.ComponentProps<"div"> & {
  /** Renderize como `<h2>`/`<h3>` para encaixar o título na hierarquia da página. */
  asChild?: boolean
}

function EmptyTitle({ className, asChild = false, ...props }: EmptyTitleProps) {
  const Comp = asChild ? Slot : "div"
  return (
    <Comp
      data-slot="empty-title"
      // Mesma escala do título de Card no UIKIT: --font-size-scale-up-02.
      className={cn(
        "m-0",
        "[font-size:var(--font-size-scale-up-02)]",
        "[font-weight:var(--font-weight-semi-bold)]",
        "[line-height:var(--font-line-height-medium)]",
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      // Igual ao Card: a hierarquia vem do tamanho e do peso, não de uma tinta
      // esmaecida — o gov.br não expõe token de texto "muted".
      className={cn(
        "m-0",
        "[font-size:var(--font-size-scale-base)]",
        "[line-height:var(--font-line-height-medium)]",
        "[&_a]:text-[var(--interactive)] [&_a]:underline",
        "[&_a]:[font-weight:var(--font-weight-semi-bold)]",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full min-w-0 flex-col items-center",
        "gap-[var(--spacing-scale-2x)]",
        "[font-size:var(--font-size-scale-base)]",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  emptyMediaVariants,
}
