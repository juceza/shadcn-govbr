"use client"

import * as React from "react"
import {
  faEllipsisVertical,
  faMagnifyingGlass,
  faSort,
  faUser,
} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { DemoRow } from "@/components/showcase/demo-section"
import type { Categoria } from "@/components/showcase/tipos"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/new-york/ui/accordion"
import { Avatar, AvatarFallback } from "@/registry/new-york/ui/avatar"
import { Button } from "@/registry/new-york/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/new-york/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/new-york/ui/carousel"
import { Divider } from "@/registry/new-york/ui/divider"
import { Item } from "@/registry/new-york/ui/item"
import { List, ListHeader } from "@/registry/new-york/ui/list"
import { Scrim } from "@/registry/new-york/ui/scrim"
import {
  Table,
  TableActions,
  TableBody,
  TableBottomBar,
  TableCaption,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
  TableTitle,
  TableTopBar,
} from "@/registry/new-york/ui/table"

function AccordionDemo() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="item-1"
      className="w-full max-w-[560px]"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger>Quem pode solicitar o serviço?</AccordionTrigger>
        <AccordionContent>
          Qualquer cidadão maior de 18 anos com conta gov.br verificada.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Quais documentos são necessários?</AccordionTrigger>
        <AccordionContent>
          Documento de identidade com foto e comprovante de residência.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Qual é o prazo de análise?</AccordionTrigger>
        <AccordionContent>Até 30 dias corridos.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function AvatarDemo() {
  return (
    <>
      <DemoRow titulo="Tamanhos (iniciais)">
        <Avatar type="letter" size="small">
          <AvatarFallback>MS</AvatarFallback>
        </Avatar>
        <Avatar type="letter" size="medium">
          <AvatarFallback>MS</AvatarFallback>
        </Avatar>
        <Avatar type="letter" size="large">
          <AvatarFallback>MS</AvatarFallback>
        </Avatar>
      </DemoRow>
      <DemoRow titulo="Com ícone">
        <Avatar size="small">
          <AvatarFallback>
            <FontAwesomeIcon icon={faUser} aria-hidden="true" />
          </AvatarFallback>
        </Avatar>
        <Avatar size="medium">
          <AvatarFallback>
            <FontAwesomeIcon icon={faUser} aria-hidden="true" />
          </AvatarFallback>
        </Avatar>
        <Avatar size="large">
          <AvatarFallback>
            <FontAwesomeIcon icon={faUser} aria-hidden="true" />
          </AvatarFallback>
        </Avatar>
      </DemoRow>
    </>
  )
}

function CardDemo() {
  return (
    <div className="grid gap-[var(--spacing-scale-2x)] sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Consulta de processo</CardTitle>
          <CardDescription>Atualizado em 29/07/2026</CardDescription>
        </CardHeader>
        <CardContent>
          Acompanhe o andamento das suas solicitações em um só lugar.
        </CardContent>
        <CardFooter>
          <Button size="small">Acessar</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Emissão de certidão</CardTitle>
          <CardDescription>Serviço digital</CardDescription>
        </CardHeader>
        <CardContent>
          Emita certidões negativas sem sair de casa, com validade nacional.
        </CardContent>
        <CardFooter>
          <Button size="small" variant="secondary">
            Saiba mais
          </Button>
        </CardFooter>
      </Card>
      <Card hFixed>
        <CardHeader>
          <CardTitle>Altura fixa</CardTitle>
          <CardDescription>
            O conteúdo rola em 250px (--card-height-fixed)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {Array.from({ length: 6 }, (_, i) => (
            <p key={i} className="mb-[var(--spacing-scale-2x)]">
              Parágrafo {i + 1}: o card de altura fixa do DS mantém o cabeçalho e
              o rodapé no lugar e rola apenas o conteúdo, com a barra de rolagem
              nos tons de cinza do design system.
            </p>
          ))}
        </CardContent>
        <CardFooter>
          <Button size="small" variant="secondary">
            Fechar
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

function CarouselDemo() {
  return (
    <Carousel aria-label="Destaques do portal" className="w-full max-w-[560px]">
      <CarouselContent>
        {["Serviços mais usados", "Prazos de análise", "Canais de atendimento"].map(
          (titulo) => (
            <CarouselItem key={titulo}>
              <div className="flex min-h-[160px] items-center justify-center bg-[var(--background)] p-[var(--spacing-scale-3x)] text-center [font-size:var(--font-size-scale-up-02)]">
                {titulo}
              </div>
            </CarouselItem>
          )
        )}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  )
}

function TableDemo() {
  return (
    // Anatomia completa do UIKIT: barra de topo, tabela e barra de rodapé.
    <TableContainer>
      <TableTopBar>
        <TableTitle>Solicitações recentes</TableTitle>
        <TableActions>
          <button type="button" aria-label="Buscar na tabela">
            <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Mais ações">
            <FontAwesomeIcon icon={faEllipsisVertical} aria-hidden="true" />
          </button>
        </TableActions>
      </TableTopBar>
      <Table>
        <TableCaption>Solicitações recentes</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Protocolo</TableHead>
            <TableHead sortable>
              Serviço{" "}
              <FontAwesomeIcon icon={faSort} aria-hidden="true" />
            </TableHead>
            <TableHead>Situação</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>2026-000123</TableCell>
            <TableCell>Certidão negativa</TableCell>
            <TableCell>Concluído</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell>2026-000124</TableCell>
            <TableCell>Consulta de processo</TableCell>
            <TableCell>Em análise</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>2026-000125</TableCell>
            <TableCell>Atualização cadastral</TableCell>
            <TableCell>Aguardando documento</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <TableBottomBar>
        <span>1-3 de 3 itens</span>
      </TableBottomBar>
    </TableContainer>
  )
}

function ListDemo() {
  return (
    <>
      <DemoRow titulo="Vertical">
        <List aria-label="Serviços" className="w-full max-w-[420px]">
          <ListHeader>Serviços em destaque</ListHeader>
          <Item asChild interactive>
            <li>Emitir certidão</li>
          </Item>
          <Divider />
          <Item asChild interactive>
            <li>Consultar processo</li>
          </Item>
          <Divider />
          <Item asChild interactive>
            <li>Atualizar cadastro</li>
          </Item>
        </List>
      </DemoRow>
      <DemoRow titulo="Horizontal (linhas dividem a fileira)">
        <List
          horizontal
          aria-label="Canais de atendimento"
          className="w-full max-w-[560px]"
        >
          <ListHeader>Canais</ListHeader>
          <Item asChild interactive>
            <li>Presencial</li>
          </Item>
          <Divider orientation="vertical" />
          <Item asChild interactive>
            <li>Telefone</li>
          </Item>
          <Divider orientation="vertical" />
          <Item asChild interactive>
            <li>Aplicativo</li>
          </Item>
        </List>
      </DemoRow>
    </>
  )
}

function ItemDemo() {
  return (
    <div className="max-w-[420px] bg-[var(--background)]">
      <Item>Linha estática</Item>
      <Item interactive tabIndex={0}>
        Linha interativa (hover e foco)
      </Item>
      <Item asChild interactive>
        <a href="#item">Linha como link</a>
      </Item>
      <Item selected>Linha selecionada</Item>
      <Item active>Linha ativada</Item>
      <Item aria-disabled>Linha desabilitada</Item>
    </div>
  )
}

function DividerDemo() {
  return (
    <>
      <DemoRow titulo="Espessuras" className="grid w-full max-w-[420px] gap-[var(--spacing-scale-2x)]">
        <Divider size="sm" />
        <Divider size="md" />
        <Divider size="lg" />
      </DemoRow>
      <DemoRow titulo="Tracejado e com rótulo" className="grid w-full max-w-[420px] gap-[var(--spacing-scale-2x)]">
        <Divider dashed />
        <Divider>ou</Divider>
      </DemoRow>
      <DemoRow titulo="Vertical">
        <div className="flex h-[64px] items-center gap-[var(--spacing-scale-2x)]">
          <span>Esquerda</span>
          <Divider orientation="vertical" />
          <span>Direita</span>
        </div>
      </DemoRow>
      <DemoRow titulo="Sobre fundo escuro (inverted)">
        <div className="grid w-full max-w-[420px] gap-[var(--spacing-scale-2x)] bg-[var(--blue-warm-vivid-90)] p-[var(--spacing-scale-2x)]">
          <Divider inverted />
          <Divider inverted dashed size="md" />
        </div>
      </DemoRow>
    </>
  )
}

function ScrimDemo() {
  const [foco, setFoco] = React.useState(false)

  return (
    <>
      <DemoRow titulo="Inibição (esmaece um bloco)">
        <Scrim variant="inibicao" className="max-w-[280px]">
          <Card className="mb-0">
            <CardHeader>
              <CardTitle>Serviço indisponível</CardTitle>
            </CardHeader>
            <CardContent>Em manutenção até as 18h.</CardContent>
          </Card>
        </Scrim>
      </DemoRow>
      <DemoRow titulo="Legibilidade (faixa sobre o conteúdo)">
        <Scrim
          variant="legibilidade"
          text="Atendimento presencial mediante agendamento."
          className="max-w-[320px]"
        >
          <div className="flex min-h-[160px] items-end bg-[var(--blue-warm-20)]" />
        </Scrim>
      </DemoRow>
      <DemoRow titulo="Foco (backdrop de tela cheia)">
        <Button variant="secondary" onClick={() => setFoco(true)}>
          Ativar o scrim de foco
        </Button>
        <Scrim active={foco} onClick={() => setFoco(false)}>
          <p className="m-0 bg-[var(--background)] p-[var(--spacing-scale-3x)]">
            Clique em qualquer lugar para fechar.
          </p>
        </Scrim>
      </DemoRow>
    </>
  )
}

export const CONTEUDO: Categoria = {
  id: "conteudo",
  titulo: "Conteúdo e apresentação de dados",
  demos: [
    {
      id: "accordion",
      nome: "Accordion",
      doc: "https://www.gov.br/ds/components/accordion",
      demo: <AccordionDemo />,
    },
    {
      id: "avatar",
      nome: "Avatar",
      doc: "https://www.gov.br/ds/components/avatar",
      demo: <AvatarDemo />,
    },
    {
      id: "card",
      nome: "Card",
      doc: "https://www.gov.br/ds/components/card",
      demo: <CardDemo />,
    },
    {
      id: "carousel",
      nome: "Carousel",
      doc: "https://www.gov.br/ds/components/carousel",
      demo: <CarouselDemo />,
    },
    {
      id: "table",
      nome: "Table",
      doc: "https://www.gov.br/ds/components/table",
      demo: <TableDemo />,
    },
    {
      id: "list",
      nome: "List",
      doc: "https://www.gov.br/ds/components/list",
      demo: <ListDemo />,
    },
    {
      id: "item",
      nome: "Item",
      doc: "https://www.gov.br/ds/components/item",
      demo: <ItemDemo />,
    },
    {
      id: "divider",
      nome: "Divider",
      doc: "https://www.gov.br/ds/components/divider",
      demo: <DividerDemo />,
    },
    {
      id: "scrim",
      nome: "Scrim",
      doc: "https://www.gov.br/ds/components/scrim",
      demo: <ScrimDemo />,
    },
  ],
}
