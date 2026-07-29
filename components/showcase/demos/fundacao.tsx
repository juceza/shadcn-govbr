"use client"

import * as React from "react"

import { DemoRow } from "@/components/showcase/demo-section"
import type { Categoria } from "@/components/showcase/tipos"

/** Amostra de um token de cor: quadro colorido + nome da variável. */
function Cor({ token, nome }: { token: string; nome: string }) {
  return (
    <div className="flex flex-col gap-[var(--spacing-scale-half)]">
      <div
        aria-hidden="true"
        className="size-[64px] [border:var(--surface-width-sm)_solid_var(--border-color)]"
        style={{ backgroundColor: `var(${token})` }}
      />
      <code className="[font-size:var(--font-size-scale-down-02)]">{token}</code>
      <span className="text-[var(--muted-foreground)] [font-size:var(--font-size-scale-down-02)]">
        {nome}
      </span>
    </div>
  )
}

function TemaDemo() {
  return (
    <>
      <DemoRow titulo="Cores semânticas">
        <Cor token="--interactive" nome="Ação/links" />
        <Cor token="--interactive-light" nome="Fundo da ação primária" />
        <Cor token="--success" nome="Sucesso" />
        <Cor token="--danger" nome="Perigo" />
        <Cor token="--warning" nome="Atenção" />
        <Cor token="--info" nome="Informação" />
        <Cor token="--focus-color" nome="Foco (dourado)" />
      </DemoRow>
      <DemoRow titulo="Tipografia Rawline" className="flex flex-col gap-[var(--spacing-scale-base)]">
        <p className="m-0 [font-size:var(--font-size-scale-up-06)] [font-weight:var(--font-weight-bold)]">
          Escala up-06 · bold
        </p>
        <p className="m-0 [font-size:var(--font-size-scale-up-03)] [font-weight:var(--font-weight-semi-bold)]">
          Escala up-03 · semibold
        </p>
        <p className="m-0 [font-size:var(--font-size-scale-base)]">
          Escala base · regular — o texto corrido usa a fonte Rawline (OFL),
          servida pelo próprio registry.
        </p>
        <p className="m-0 [font-size:var(--font-size-scale-down-01)] text-[var(--muted-foreground)]">
          Escala down-01 · texto de apoio
        </p>
      </DemoRow>
      <DemoRow titulo="Espaçamento" className="flex flex-wrap items-end gap-[var(--spacing-scale-base)]">
        {["base", "2x", "3x", "4x", "5x"].map((escala) => (
          <div key={escala} className="flex flex-col items-center gap-[var(--spacing-scale-half)]">
            <div
              aria-hidden="true"
              className="bg-[var(--interactive)]"
              style={{
                width: `var(--spacing-scale-${escala})`,
                height: `var(--spacing-scale-${escala})`,
              }}
            />
            <code className="[font-size:var(--font-size-scale-down-02)]">
              {escala}
            </code>
          </div>
        ))}
      </DemoRow>
    </>
  )
}

export const FUNDACAO: Categoria = {
  id: "fundacao",
  titulo: "Fundação",
  demos: [
    {
      id: "theme",
      nome: "Theme (tokens gov.br)",
      doc: "https://www.gov.br/ds/fundamentos-visuais",
      demo: <TemaDemo />,
    },
  ],
}
