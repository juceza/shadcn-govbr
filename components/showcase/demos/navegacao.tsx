"use client"

import * as React from "react"
import {
  faBars,
  faBuildingColumns,
  faChevronUp,
  faFileLines,
  faHeadset,
  faHouse,
  faLayerGroup,
  faNewspaper,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { DemoRow } from "@/components/showcase/demo-section"
import type { Categoria } from "@/components/showcase/tipos"
import {
  Breadcrumb,
  BreadcrumbHome,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/new-york/ui/breadcrumb"
import { Button } from "@/registry/new-york/ui/button"
import { Divider } from "@/registry/new-york/ui/divider"
import {
  Footer,
  FooterAssigns,
  FooterBottom,
  FooterColumn,
  FooterColumns,
  FooterInfo,
  FooterLink,
  FooterLogo,
  FooterSocial,
} from "@/registry/new-york/ui/footer"
import {
  Header,
  HeaderActions,
  HeaderBottom,
  HeaderFunctions,
  HeaderInfo,
  HeaderLinks,
  HeaderLogo,
  HeaderMenu,
  HeaderSearch,
  HeaderSign,
  HeaderSubtitle,
  HeaderTitle,
  HeaderTop,
} from "@/registry/new-york/ui/header"
import { Input } from "@/registry/new-york/ui/input"
import { MagicButton } from "@/registry/new-york/ui/magic-button"
import {
  Menu,
  MenuBody,
  MenuContent,
  MenuFolder,
  MenuFooter,
  MenuItem,
  MenuTrigger,
} from "@/registry/new-york/ui/menu"
import {
  Pagination,
  PaginationArrows,
  PaginationContent,
  PaginationEllipsis,
  PaginationEllipsisItem,
  PaginationGoToPage,
  PaginationInformation,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPerPage,
  PaginationPrevious,
} from "@/registry/new-york/ui/pagination"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/new-york/ui/select"
import { SignIn } from "@/registry/new-york/ui/sign-in"
import { SkipLink, SkipLinkItem } from "@/registry/new-york/ui/skip-link"
import { Step, Steps } from "@/registry/new-york/ui/step"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/new-york/ui/tabs"
import {
  Wizard,
  WizardActions,
  WizardPanel,
  WizardPanels,
  WizardProgress,
} from "@/registry/new-york/ui/wizard"

function HeaderDemo() {
  return (
    <div className="bg-[var(--background)]">
      <Header>
        <HeaderTop>
          <HeaderLogo>
            <HeaderSign>Ministério de Exemplo</HeaderSign>
          </HeaderLogo>
          <HeaderActions>
            <HeaderLinks aria-label="Acesso rápido">
              <a href="#header">Link de acesso 1</a>
              <a href="#header">Link de acesso 2</a>
            </HeaderLinks>
            <HeaderFunctions>
              <button type="button" aria-label="Órgãos do governo">
                <FontAwesomeIcon icon={faBuildingColumns} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Fale conosco">
                <FontAwesomeIcon icon={faHeadset} aria-hidden="true" />
              </button>
            </HeaderFunctions>
            <SignIn size="small">Entrar</SignIn>
          </HeaderActions>
        </HeaderTop>
        <HeaderBottom>
          <HeaderMenu>
            <Menu>
              <MenuTrigger aria-label="Abrir menu de navegação">
                <FontAwesomeIcon icon={faBars} aria-hidden="true" />
              </MenuTrigger>
              <MenuContent title="Navegação">
                <MenuBody>
                  <MenuItem href="#header">Início</MenuItem>
                </MenuBody>
              </MenuContent>
            </Menu>
            <HeaderInfo>
              <HeaderTitle>Portal de Exemplo</HeaderTitle>
              <HeaderSubtitle>Serviços digitais do cidadão</HeaderSubtitle>
            </HeaderInfo>
          </HeaderMenu>
          <HeaderSearch aria-label="Buscar no portal">
            {/* No UIKIT a busca do cabeçalho é o input-highlight (56px). */}
            <Input
              inputSize="highlight"
              aria-label="Buscar"
              placeholder="O que você procura?"
            />
          </HeaderSearch>
        </HeaderBottom>
      </Header>
    </div>
  )
}

function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="secondary">
          <FontAwesomeIcon icon={faBars} aria-hidden="true" />
          Abrir o menu
        </Button>
      </MenuTrigger>
      <MenuContent title="Navegação">
        <MenuBody>
          <MenuItem
            href="#menu"
            active
            icon={<FontAwesomeIcon icon={faHouse} aria-hidden="true" />}
          >
            Início
          </MenuItem>
          <MenuItem href="#menu" disabled>
            Em manutenção
          </MenuItem>
          <MenuFolder
            title="Serviços"
            icon={<FontAwesomeIcon icon={faFileLines} aria-hidden="true" />}
          >
            <MenuItem href="#menu">Emitir certidão</MenuItem>
            <MenuItem href="#menu">Consultar processo</MenuItem>
          </MenuFolder>
        </MenuBody>
        <MenuFooter>
          <p className="m-0 [font-size:var(--font-size-scale-down-01)]">
            Rodapé do menu
          </p>
        </MenuFooter>
      </MenuContent>
    </Menu>
  )
}

function FooterDemo() {
  return (
    <Footer>
      <FooterLogo>
        <strong>gov.br</strong>
      </FooterLogo>
      <FooterColumns>
        <FooterColumn title="Serviços">
          <FooterLink href="#footer">Emitir certidão</FooterLink>
          <FooterLink href="#footer">Consultar processo</FooterLink>
        </FooterColumn>
        <FooterColumn title="Institucional">
          <FooterLink href="#footer">Quem somos</FooterLink>
          <FooterLink href="#footer">Transparência</FooterLink>
        </FooterColumn>
      </FooterColumns>
      <FooterBottom>
        <FooterSocial title="Título">
          <a href="#footer" aria-label="Perfil no Facebook">
            <span aria-hidden="true">f</span>
          </a>
          <a href="#footer" aria-label="Perfil no X">
            <span aria-hidden="true">X</span>
          </a>
        </FooterSocial>
        <FooterAssigns>
          <span>Assinatura do órgão</span>
        </FooterAssigns>
      </FooterBottom>
      <FooterInfo>
        Todo o conteúdo deste site está publicado sob licença Creative Commons.
      </FooterInfo>
    </Footer>
  )
}

function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbHome>
          <Button asChild variant="tertiary" circle aria-label="Página inicial">
            <a href="#breadcrumb">
              <FontAwesomeIcon icon={faHouse} aria-hidden="true" />
            </a>
          </Button>
        </BreadcrumbHome>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#breadcrumb">Serviços</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Consulta de processo</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

function PaginationDemo() {
  const [pagina, setPagina] = React.useState(2)

  function irPara(n: number) {
    return (evento: React.MouseEvent) => {
      evento.preventDefault()
      setPagina(n)
    }
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#pagination"
            onClick={irPara(Math.max(1, pagina - 1))}
          />
        </PaginationItem>
        {[1, 2, 3].map((n) => (
          <PaginationItem key={n}>
            <PaginationLink
              href="#pagination"
              isActive={pagina === n}
              onClick={irPara(n)}
            >
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          {/* Com filhos, a ellipsis vira o botão que abre as páginas omitidas. */}
          <PaginationEllipsis>
            {[4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
              <PaginationEllipsisItem
                key={n}
                href="#pagination"
                aria-label={`Página ${n}`}
                onClick={irPara(n)}
              >
                {n}
              </PaginationEllipsisItem>
            ))}
          </PaginationEllipsis>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#pagination" onClick={irPara(12)}>
            12
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext
            href="#pagination"
            onClick={irPara(Math.min(12, pagina + 1))}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function PaginationContextualDemo() {
  const [porPagina, setPorPagina] = React.useState("10")
  const [pagina, setPagina] = React.useState("1")
  const total = 100
  const inicio = (Number(pagina) - 1) * Number(porPagina) + 1
  const fim = Math.min(total, inicio + Number(porPagina) - 1)

  return (
    <Pagination className="w-full max-w-[640px] justify-between">
      <PaginationPerPage>
        <label htmlFor="pagination-por-pagina">Exibir</label>
        <Select value={porPagina} onValueChange={setPorPagina}>
          <SelectTrigger id="pagination-por-pagina">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["10", "20", "30"].map((n) => (
              <SelectItem key={n} value={n}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </PaginationPerPage>
      <Divider
        orientation="vertical"
        className="mx-[var(--spacing-scale-2x)] h-[var(--pagination-size)]"
      />
      <PaginationInformation>
        {inicio}–{fim} de {total} itens
      </PaginationInformation>
      <PaginationGoToPage>
        <label htmlFor="pagination-ir-para">Página</label>
        <Select value={pagina} onValueChange={setPagina}>
          <SelectTrigger id="pagination-ir-para">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Array.from(
              { length: Math.ceil(total / Number(porPagina)) },
              (_, i) => String(i + 1)
            ).map((n) => (
              <SelectItem key={n} value={n}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </PaginationGoToPage>
      <PaginationArrows>
        <PaginationPrevious href="#pagination" />
        <PaginationNext href="#pagination" />
      </PaginationArrows>
    </Pagination>
  )
}

function TabsDemo() {
  return (
    <>
      <DemoRow titulo="Padrão (com aba desabilitada)" className="w-full">
        <Tabs defaultValue="dados" className="w-full max-w-[520px]">
          <TabsList aria-label="Seções do cadastro">
            <TabsTrigger value="dados">Dados pessoais</TabsTrigger>
            <TabsTrigger value="endereco">Endereço</TabsTrigger>
            <TabsTrigger value="revisao" disabled>
              Revisão
            </TabsTrigger>
          </TabsList>
          <TabsContent value="dados">
            Nome, CPF e data de nascimento.
          </TabsContent>
          <TabsContent value="endereco">
            CEP, logradouro e município.
          </TabsContent>
          <TabsContent value="revisao">Confira antes de enviar.</TabsContent>
        </Tabs>
      </DemoRow>
      <DemoRow titulo="Com ícone e contador (densidade alta)" className="w-full">
        <Tabs
          defaultValue="todos"
          size="small"
          counter
          className="w-full max-w-[520px]"
        >
          <TabsList aria-label="Resultados da busca">
            <TabsTrigger
              value="todos"
              icon={<FontAwesomeIcon icon={faLayerGroup} />}
              count="(124)"
              countLabel="124 resultados"
            >
              Todos
            </TabsTrigger>
            <TabsTrigger
              value="noticias"
              icon={<FontAwesomeIcon icon={faNewspaper} />}
              count="(74)"
              countLabel="74 resultados"
            >
              Notícias
            </TabsTrigger>
            <TabsTrigger
              value="servicos"
              icon={<FontAwesomeIcon icon={faScrewdriverWrench} />}
              count="(16)"
              countLabel="16 resultados"
            >
              Serviços
            </TabsTrigger>
          </TabsList>
          <TabsContent value="todos">Painel Todos</TabsContent>
          <TabsContent value="noticias">Painel Notícias</TabsContent>
          <TabsContent value="servicos">Painel Serviços</TabsContent>
        </Tabs>
      </DemoRow>
      <DemoRow titulo="Fundo escuro (inverted)" className="w-full">
        <div className="w-full max-w-[520px] bg-[var(--gray-60)] p-[var(--spacing-scale-2x)]">
          <Tabs defaultValue="sobre" inverted>
            <TabsList aria-label="Seções do portal">
              <TabsTrigger value="sobre">Sobre</TabsTrigger>
              <TabsTrigger value="todos">Todos</TabsTrigger>
              <TabsTrigger value="midias">Mídias</TabsTrigger>
            </TabsList>
            <TabsContent value="sobre">Painel Sobre</TabsContent>
            <TabsContent value="todos">Painel Todos</TabsContent>
            <TabsContent value="midias">Painel Mídias</TabsContent>
          </Tabs>
        </div>
      </DemoRow>
    </>
  )
}

function StepDemo() {
  const [atual, setAtual] = React.useState(1)

  return (
    <>
      <DemoRow titulo="Horizontal (clique em uma etapa)" className="w-full">
        <Steps
          aria-label="Cadastro"
          currentStep={atual}
          className="w-full max-w-[520px]"
        >
          <Step onSelect={setAtual}>Dados</Step>
          <Step onSelect={setAtual}>Endereço</Step>
          <Step onSelect={setAtual}>Revisão</Step>
        </Steps>
      </DemoRow>
      <DemoRow titulo="Vertical">
        <Steps aria-label="Etapas do pedido" currentStep={1} orientation="vertical">
          <Step>Recebido</Step>
          <Step>Em análise</Step>
          <Step>Concluído</Step>
        </Steps>
      </DemoRow>
      <DemoRow titulo="Situações (sucesso, atenção, erro) e etapa desabilitada">
        <Steps aria-label="Compra" currentStep={1} className="w-full max-w-[520px]">
          <Step alert="success">Acesse sua conta</Step>
          <Step alert="warning">Dados da entrega</Step>
          <Step alert="danger">Pagamento</Step>
          <Step disabled>Finalizar</Step>
        </Steps>
      </DemoRow>
      <DemoRow titulo="Com ícone">
        <Steps
          aria-label="Atendimento"
          type="icon"
          currentStep={1}
          className="w-full max-w-[520px]"
        >
          <Step icon={<FontAwesomeIcon icon={faHouse} />}>Início</Step>
          <Step icon={<FontAwesomeIcon icon={faFileLines} />}>Documentos</Step>
          <Step icon={<FontAwesomeIcon icon={faHeadset} />}>Atendimento</Step>
        </Steps>
      </DemoRow>
      <DemoRow titulo="Indicador vazio" className="w-full">
        <Steps
          aria-label="Vazio"
          type="void"
          currentStep={1}
          className="w-full max-w-[320px]"
        >
          <Step>Etapa 1</Step>
          <Step>Etapa 2</Step>
          <Step>Etapa 3</Step>
        </Steps>
      </DemoRow>
      <DemoRow titulo="Simples (pontinhos) e textual">
        <Steps aria-label="Simples" type="simple" currentStep={1}>
          <Step>Etapa 1</Step>
          <Step>Etapa 2</Step>
          <Step>Etapa 3</Step>
          <Step>Etapa 4</Step>
          <Step>Etapa 5</Step>
        </Steps>
        <Steps aria-label="Textual" type="text" currentStep={1}>
          <Step>Etapa 1</Step>
          <Step>Etapa 2</Step>
          <Step>Etapa 3</Step>
          <Step>Etapa 4</Step>
          <Step>Etapa 5</Step>
        </Steps>
      </DemoRow>
    </>
  )
}

function WizardDemo() {
  return (
    <div className="flex w-full flex-col gap-[var(--spacing-scale-4x)]">
      <DemoRow titulo="Horizontal">
        <Wizard
          steps={["Dados", "Endereço", "Revisão", { label: "Envio", disabled: true }]}
          onCancel={() => {}}
          className="w-full max-w-[720px]"
        >
          <WizardProgress />
          <WizardPanels>
            <WizardPanel>Informe nome e CPF.</WizardPanel>
            <WizardPanel>Informe CEP e logradouro.</WizardPanel>
            <WizardPanel>Confira os dados e conclua.</WizardPanel>
            <WizardPanel>Acompanhe o envio.</WizardPanel>
          </WizardPanels>
          <WizardActions />
        </Wizard>
      </DemoRow>
      <DemoRow titulo="Vertical">
        <Wizard
          steps={["Dados", "Endereço", "Revisão"]}
          orientation="vertical"
          onCancel={() => {}}
          className="w-full max-w-[720px]"
        >
          <WizardProgress />
          <WizardPanels>
            <WizardPanel>Informe nome e CPF.</WizardPanel>
            <WizardPanel>Informe CEP e logradouro.</WizardPanel>
            <WizardPanel>Confira os dados e conclua.</WizardPanel>
          </WizardPanels>
          <WizardActions />
        </Wizard>
      </DemoRow>
    </div>
  )
}

function SkipLinkDemo() {
  const barra = React.useRef<HTMLAnchorElement>(null)
  const empilhado = React.useRef<HTMLAnchorElement>(null)

  return (
    <>
      {/* `full`: a barra horizontal do UIKIT — desliza inteira ao receber foco. */}
      <SkipLink full>
        <SkipLinkItem ref={barra} href="#conteudo" accessKey="1">
          Ir para o Conteúdo
        </SkipLinkItem>
        <SkipLinkItem href="#conteudo" accessKey="2">
          Ir para Navegação
        </SkipLinkItem>
        <SkipLinkItem href="#conteudo" accessKey="3">
          Ir para Busca
        </SkipLinkItem>
        <SkipLinkItem href="#conteudo" accessKey="4">
          Ir para o Mapa do Site
        </SkipLinkItem>
      </SkipLink>

      {/* Padrão do core: os atalhos ficam empilhados e cada um desliza sozinho. */}
      <SkipLink>
        <SkipLinkItem ref={empilhado} href="#conteudo" accessKey="5">
          Ir para o Conteúdo (empilhado)
        </SkipLinkItem>
        <SkipLinkItem href="#conteudo" accessKey="6">
          Ir para Navegação (empilhado)
        </SkipLinkItem>
      </SkipLink>

      <p className="m-0 [font-size:var(--font-size-scale-down-01)]">
        Os atalhos ficam fora da tela até receber foco. Acione os botões abaixo
        (ou pressione Tab a partir do topo da página) para vê-los deslizar do
        topo. A etiqueta mostra a tecla de acesso (<kbd>accesskey</kbd>).
      </p>
      <DemoRow titulo="Variantes">
        <Button variant="secondary" onClick={() => barra.current?.focus()}>
          Focar a barra (full)
        </Button>
        <Button variant="secondary" onClick={() => empilhado.current?.focus()}>
          Focar o atalho empilhado
        </Button>
      </DemoRow>
    </>
  )
}

function MagicButtonDemo() {
  return (
    <DemoRow titulo="Tamanhos">
      <MagicButton size="small" aria-label="Voltar ao topo">
        <FontAwesomeIcon icon={faChevronUp} aria-hidden="true" />
      </MagicButton>
      <MagicButton aria-label="Voltar ao topo">
        <FontAwesomeIcon icon={faChevronUp} aria-hidden="true" />
      </MagicButton>
      <MagicButton size="large" aria-label="Voltar ao topo">
        <FontAwesomeIcon icon={faChevronUp} aria-hidden="true" />
      </MagicButton>
      <MagicButton circle={false}>
        <FontAwesomeIcon icon={faChevronUp} aria-hidden="true" />
        Voltar ao topo
      </MagicButton>
    </DemoRow>
  )
}

export const NAVEGACAO: Categoria = {
  id: "navegacao",
  titulo: "Navegação e estrutura",
  demos: [
    {
      id: "header",
      nome: "Header",
      doc: "https://www.gov.br/ds/components/header",
      demo: <HeaderDemo />,
    },
    {
      id: "menu",
      nome: "Menu",
      doc: "https://www.gov.br/ds/components/menu",
      demo: <MenuDemo />,
    },
    {
      id: "footer",
      nome: "Footer",
      doc: "https://www.gov.br/ds/components/footer",
      demo: <FooterDemo />,
    },
    {
      id: "breadcrumb",
      nome: "Breadcrumb",
      doc: "https://www.gov.br/ds/components/breadcrumb",
      demo: <BreadcrumbDemo />,
    },
    {
      id: "pagination",
      nome: "Pagination",
      doc: "https://www.gov.br/ds/components/pagination",
      demo: (
        <>
          <DemoRow titulo="Padrão (a ellipsis abre as páginas omitidas)">
            <PaginationDemo />
          </DemoRow>
          <DemoRow titulo="Contextual" className="w-full">
            <PaginationContextualDemo />
          </DemoRow>
        </>
      ),
    },
    {
      id: "tabs",
      nome: "Tab",
      doc: "https://www.gov.br/ds/components/tab",
      demo: <TabsDemo />,
    },
    {
      id: "step",
      nome: "Step",
      doc: "https://www.gov.br/ds/components/step",
      demo: <StepDemo />,
    },
    {
      id: "wizard",
      nome: "Wizard",
      doc: "https://www.gov.br/ds/components/wizard",
      demo: <WizardDemo />,
    },
    {
      id: "skip-link",
      nome: "Skip-Link",
      doc: "https://www.gov.br/ds/components/skip-link",
      demo: <SkipLinkDemo />,
    },
    {
      id: "magic-button",
      nome: "Magic Button",
      doc: "https://www.gov.br/ds/components/magic-button",
      demo: <MagicButtonDemo />,
    },
  ],
}
