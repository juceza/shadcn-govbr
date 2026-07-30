"use client"

import * as React from "react"

import { DemoRow } from "@/components/showcase/demo-section"
import type { Categoria } from "@/components/showcase/tipos"
import { Container, Row } from "@/registry/new-york/ui/grid"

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

function GridDemo() {
  // Uma "coluna" pintada: o número delas muda com a faixa (4 / 8 / 12), então
  // renderizamos 12 e escondemos as que não existem na faixa atual.
  const colunas = Array.from({ length: 12 }, (_, i) => i)

  return (
    <>
      <DemoRow
        titulo="Container + Row (redimensione a janela: 4 colunas < 576px, 8 até 1279px, 12 daí em diante)"
        className="w-full"
      >
        <Container className="bg-[var(--background-alternative)] py-[var(--spacing-scale-2x)]">
          <Row>
            {colunas.map((i) => (
              <div
                key={i}
                aria-hidden="true"
                className={[
                  "h-[var(--spacing-scale-7x)] bg-[var(--interactive-light)]",
                  // 5ª a 8ª colunas só existem a partir de 576px; 9ª a 12ª, de 1280px.
                  i >= 8
                    ? "hidden min-[1280px]:block"
                    : i >= 4
                      ? "hidden min-[576px]:block"
                      : "",
                ].join(" ")}
              />
            ))}
          </Row>
        </Container>
      </DemoRow>
      <DemoRow titulo="Vão responsivo com o utilitário nativo (col-span-*)" className="w-full">
        <Container className="bg-[var(--background-alternative)] py-[var(--spacing-scale-2x)]">
          <Row className="gap-y-[var(--grid-gutter)]">
            <div className="col-span-4 bg-[var(--interactive-light)] p-[var(--spacing-scale-2x)] text-[var(--color-dark)] min-[1280px]:col-span-8">
              conteúdo principal
            </div>
            <div className="col-span-4 bg-[var(--interactive-light)] p-[var(--spacing-scale-2x)] text-[var(--color-dark)]">
              apoio
            </div>
          </Row>
        </Container>
      </DemoRow>
      <DemoRow titulo="Container fluid (mantém a margem, tira a trava de largura)" className="w-full">
        <Container
          fluid
          className="bg-[var(--background-alternative)] py-[var(--spacing-scale-2x)]"
        >
          <p className="m-0 [font-size:var(--font-size-scale-down-01)]">
            Acompanha a viewport; o Container padrão trava o conteúdo em
            1200px (desktop) e 1520px (tv).
          </p>
        </Container>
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
    {
      id: "grid",
      nome: "Grid (container, linha e colunas)",
      doc: "https://www.gov.br/ds/fundamentos-visuais/grid",
      demo: <GridDemo />,
    },
  ],
}
