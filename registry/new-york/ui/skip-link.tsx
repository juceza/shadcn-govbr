// Skip Link — shadcn-govbr · geração 1
// Link de pular navegação do Design System gov.br (.br-skiplink). Extraído do
// core.css; estilo lastreado em token. Fica fora da tela até receber foco, então
// desliza para o topo — permite ao usuário de teclado/leitor de tela pular direto
// para o conteúdo principal. Sem ícone → sem Font Awesome. Deve ser um dos
// primeiros elementos focáveis da página. Ver CHANGELOG.md (item "skip-link").
import * as React from "react"

import { cn } from "@/lib/utils"

function SkipLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <a
      data-slot="skip-link"
      className={cn(
        "fixed left-[var(--spacing-scale-2x)] top-0 z-[9999]",
        "inline-flex items-center whitespace-nowrap min-w-[300px]",
        "bg-[var(--background)] text-[var(--interactive)] no-underline",
        "[box-shadow:var(--surface-shadow-lg)]",
        "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-base)]",
        // Escondido acima da viewport; desliza para dentro ao receber foco.
        "-translate-y-[150%] transition-transform [transition-duration:var(--duration-fast)] [transition-timing-function:ease-out]",
        "focus-visible:translate-y-0 focus:translate-y-0",
        // Foco visível: outline tracejado dourado
        "outline-none",
        "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
        "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
        "focus-visible:[outline-color:var(--focus-color)]",
        className
      )}
      {...props}
    />
  )
}

export { SkipLink }
