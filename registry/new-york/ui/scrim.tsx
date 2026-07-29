// Scrim — shadcn-govbr · geração 1
// Utilitário de sobreposição do Design System gov.br (.br-scrim). Extraído do
// core.css; estilo lastreado em token. Três modos:
//   - "foco": backdrop full-screen (escurece a tela para destacar um conteúdo);
//   - "inibicao": esmaece um container (indica área inativa);
//   - "legibilidade": faixa inferior para legibilidade de texto sobre imagem.
// A camada de escurecimento é decorativa (aria-hidden). Sem ícone → sem Font
// Awesome. Ver CHANGELOG.md (item "scrim").
"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type ScrimProps = React.ComponentProps<"div"> & {
  variant?: "foco" | "inibicao" | "legibilidade"
  /** Só para "foco": controla a exibição do backdrop. */
  active?: boolean
  /** Só para "legibilidade": conteúdo da faixa de texto. */
  text?: React.ReactNode
}

function Scrim({
  className,
  variant = "foco",
  active = true,
  text,
  children,
  ...props
}: ScrimProps) {
  if (variant === "inibicao") {
    return (
      <div
        data-slot="scrim"
        data-variant="inibicao"
        className={cn("relative", className)}
        {...props}
      >
        {children}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--surface-overlay-scrim)]"
        />
      </div>
    )
  }

  if (variant === "legibilidade") {
    return (
      <div
        data-slot="scrim"
        data-variant="legibilidade"
        className={cn("relative", className)}
        {...props}
      >
        {children}
        <div
          data-slot="scrim-text"
          className="absolute bottom-0 left-0 w-full bg-[var(--surface-overlay-text)] px-[var(--spacing-scale-baseh)] py-[var(--spacing-scale-3x)]"
        >
          {text}
        </div>
      </div>
    )
  }

  // foco: backdrop full-screen que centraliza o conteúdo.
  return (
    <div
      data-slot="scrim"
      data-variant="foco"
      data-state={active ? "active" : "inactive"}
      aria-hidden={!active || undefined}
      hidden={!active}
      className={cn(
        "fixed inset-0 z-[999] grid place-items-center",
        "bg-[var(--surface-overlay-scrim)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { Scrim }
