"use client"

import * as React from "react"
import { faBars } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { DemoSection } from "@/components/showcase/demo-section"
import { CONTEUDO } from "@/components/showcase/demos/conteudo"
import { FEEDBACK } from "@/components/showcase/demos/feedback"
import { FORMULARIOS } from "@/components/showcase/demos/formularios"
import { FUNDACAO } from "@/components/showcase/demos/fundacao"
import { NAVEGACAO } from "@/components/showcase/demos/navegacao"
import type { Categoria } from "@/components/showcase/tipos"
import {
  Footer,
  FooterInfo,
  FooterLink,
  FooterLogo,
} from "@/registry/new-york/ui/footer"
import {
  Header,
  HeaderBottom,
  HeaderInfo,
  HeaderLogo,
  HeaderMenu,
  HeaderSign,
  HeaderSubtitle,
  HeaderTitle,
  HeaderTop,
} from "@/registry/new-york/ui/header"
import {
  Menu,
  MenuBody,
  MenuClose,
  MenuContent,
  MenuFolder,
  MenuItem,
  MenuTrigger,
} from "@/registry/new-york/ui/menu"
import { SkipLink, SkipLinkItem } from "@/registry/new-york/ui/skip-link"

const CATEGORIAS: Categoria[] = [
  FUNDACAO,
  FORMULARIOS,
  NAVEGACAO,
  FEEDBACK,
  CONTEUDO,
]

type ShowcaseProps = {
  /** Descrições dos itens vindas do `registry.json`, indexadas pelo `name`. */
  descricoes: Record<string, string>
  /** URL base do registry publicado (usada no bloco de instalação). */
  registryUrl: string
}

function Showcase({ descricoes, registryUrl }: ShowcaseProps) {
  const total = CATEGORIAS.reduce((soma, c) => soma + c.demos.length, 0)

  return (
    <>
      <SkipLink full>
        <SkipLinkItem href="#conteudo" accessKey="1">
          Ir para o conteúdo
        </SkipLinkItem>
      </SkipLink>

      <Header sticky>
        <HeaderTop>
          <HeaderLogo>
            <HeaderSign>shadcn-govbr</HeaderSign>
          </HeaderLogo>
        </HeaderTop>
        <HeaderBottom>
          <HeaderMenu>
            {/* O próprio menu de navegação da vitrine é o componente Menu. */}
            <Menu>
              <MenuTrigger aria-label="Abrir o índice de componentes">
                <FontAwesomeIcon icon={faBars} aria-hidden="true" />
              </MenuTrigger>
              <MenuContent title="Componentes">
                <MenuBody>
                  {CATEGORIAS.map((categoria) => (
                    <MenuFolder key={categoria.id} title={categoria.titulo}>
                      {categoria.demos.map((demo) => (
                        // Fecha o drawer ao navegar para a âncora.
                        <MenuClose asChild key={demo.id}>
                          <MenuItem href={`#${demo.id}`}>{demo.nome}</MenuItem>
                        </MenuClose>
                      ))}
                    </MenuFolder>
                  ))}
                </MenuBody>
              </MenuContent>
            </Menu>
            <HeaderInfo>
              <HeaderTitle>Vitrine de componentes</HeaderTitle>
              <HeaderSubtitle>
                Design System gov.br como registry do shadcn/ui
              </HeaderSubtitle>
            </HeaderInfo>
          </HeaderMenu>
        </HeaderBottom>
      </Header>

      <main
        id="conteudo"
        // Focável por programa para que o atalho realmente mova o foco.
        tabIndex={-1}
        className="mx-auto w-full max-w-[var(--grid-desktop-maxwidth)] px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-4x)]"
      >
        <section className="flex flex-col gap-[var(--spacing-scale-2x)]">
          <h1 className="m-0 [font-size:var(--font-size-scale-up-06)] [font-weight:var(--font-weight-bold)]">
            {total} itens do registry, renderizados de verdade
          </h1>
          <p className="m-0 max-w-[70ch]">
            Cada seção usa o componente publicado no registry — a página é, ao
            mesmo tempo, documentação e teste visual. Projeto{" "}
            <strong>não oficial</strong>: o Design System gov.br é do SERPRO/
            Ministério da Gestão.
          </p>
          <p className="m-0">
            Instalação:{" "}
            <code className="bg-[var(--gray-2)] px-[var(--spacing-scale-half)]">
              npx shadcn@latest add {registryUrl}/r/button.json
            </code>
          </p>
        </section>

        <nav
          aria-label="Índice de componentes"
          className="my-[var(--spacing-scale-4x)] flex flex-col gap-[var(--spacing-scale-3x)]"
        >
          {CATEGORIAS.map((categoria) => (
            <div
              key={categoria.id}
              className="flex flex-col gap-[var(--spacing-scale-base)]"
            >
              <h2 className="m-0 [font-size:var(--font-size-scale-up-02)] [font-weight:var(--font-weight-semi-bold)]">
                {categoria.titulo}
              </h2>
              <ul className="m-0 flex list-none flex-wrap gap-[var(--spacing-scale-base)] p-0">
                {categoria.demos.map((demo) => (
                  <li key={demo.id}>
                    <a
                      href={`#${demo.id}`}
                      className="inline-block bg-[var(--background)] px-[var(--spacing-scale-baseh)] py-[var(--spacing-scale-half)] text-[var(--interactive)] no-underline [box-shadow:var(--surface-shadow-sm)]"
                    >
                      {demo.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {CATEGORIAS.map((categoria) => (
          <section
            key={categoria.id}
            id={categoria.id}
            aria-labelledby={`${categoria.id}-titulo`}
            className="mb-[var(--spacing-scale-5x)] flex flex-col gap-[var(--spacing-scale-2x)] scroll-mt-[calc(var(--spacing-scale-10x)+var(--spacing-scale-6x))]"
          >
            <h2
              id={`${categoria.id}-titulo`}
              className="m-0 [border-bottom:var(--surface-width-md)_solid_var(--interactive)] pb-[var(--spacing-scale-base)] [font-size:var(--font-size-scale-up-04)] [font-weight:var(--font-weight-bold)]"
            >
              {categoria.titulo}
            </h2>
            {categoria.demos.map((demo) => (
              <DemoSection
                key={demo.id}
                id={demo.id}
                nome={demo.nome}
                descricao={descricoes[demo.id]}
                doc={demo.doc}
              >
                {demo.demo}
              </DemoSection>
            ))}
          </section>
        ))}
      </main>

      <Footer>
        <FooterLogo>
          <strong>shadcn-govbr</strong>
        </FooterLogo>
        <FooterInfo>
          Projeto não oficial. Design System gov.br (@govbr-ds/core, MIT) do
          SERPRO; fonte Rawline sob OFL; ícones Font Awesome Free (CC BY 4.0).{" "}
          <FooterLink href="https://www.gov.br/ds">
            Documentação oficial do DS
          </FooterLink>
        </FooterInfo>
      </Footer>
    </>
  )
}

export { Showcase }
