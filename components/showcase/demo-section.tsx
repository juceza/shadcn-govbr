import * as React from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/new-york/ui/card"

type DemoSectionProps = {
  id: string
  nome: string
  /** Descrição vinda do `registry.json` (fonte única). */
  descricao?: string
  doc?: string
  children: React.ReactNode
}

/** Casca de uma amostra: identificação do item + área de preview. */
function DemoSection({ id, nome, descricao, doc, children }: DemoSectionProps) {
  const tituloId = `${id}-titulo`
  return (
    <section
      id={id}
      aria-labelledby={tituloId}
      // Compensa a altura do header sticky quando se navega por âncora.
      className="scroll-mt-[calc(var(--spacing-scale-10x)+var(--spacing-scale-6x))]"
    >
      <Card>
        <CardHeader>
          <CardTitle
            id={tituloId}
            className="[font-size:var(--font-size-scale-up-03)]"
          >
            {nome}
          </CardTitle>
          <CardDescription>{descricao}</CardDescription>
          <div className="flex flex-wrap items-center gap-[var(--spacing-scale-2x)] pt-[var(--spacing-scale-half)] [font-size:var(--font-size-scale-down-01)]">
            <code className="text-[var(--muted-foreground)]">
              @shadcn-govbr/{id}
            </code>
            {doc && (
              <a
                href={doc}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--interactive)] underline"
              >
                Documentação no gov.br/ds
              </a>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-[var(--spacing-scale-2x)] bg-[var(--gray-2)] p-[var(--spacing-scale-3x)]">
            {children}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

/** Rótulo de uma variação dentro do preview (ex.: "Tamanhos"). */
function DemoRow({
  titulo,
  children,
  className,
}: {
  titulo: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className="flex flex-col gap-[var(--spacing-scale-base)]">
      <p className="m-0 uppercase text-[var(--muted-foreground)] [font-size:var(--font-size-scale-down-02)] [font-weight:var(--font-weight-semi-bold)] [letter-spacing:0.04em]">
        {titulo}
      </p>
      <div
        className={
          className ??
          "flex flex-wrap items-center gap-[var(--spacing-scale-2x)]"
        }
      >
        {children}
      </div>
    </div>
  )
}

export { DemoSection, DemoRow }
