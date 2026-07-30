"use client"

import * as React from "react"
import { faRightToBracket } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { DemoRow } from "@/components/showcase/demo-section"
import type { Categoria } from "@/components/showcase/tipos"
import { Button } from "@/registry/new-york/ui/button"
import { Checkbox } from "@/registry/new-york/ui/checkbox"
import { DateTimePicker } from "@/registry/new-york/ui/datetimepicker"
import { Input } from "@/registry/new-york/ui/input"
import { Label } from "@/registry/new-york/ui/label"
import { RadioGroup, RadioGroupItem } from "@/registry/new-york/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/new-york/ui/select"
import { SignIn } from "@/registry/new-york/ui/sign-in"
import {
  Slider,
  SliderLabel,
  SliderScale,
} from "@/registry/new-york/ui/slider"
import { Switch, SwitchStatus } from "@/registry/new-york/ui/switch"
import { Textarea } from "@/registry/new-york/ui/textarea"
import { Upload } from "@/registry/new-york/ui/upload"

function ButtonDemo() {
  return (
    <>
      <DemoRow titulo="Variantes">
        <Button variant="primary">Primário</Button>
        <Button variant="secondary">Secundário</Button>
        <Button variant="tertiary">Terciário</Button>
        <Button variant="success">Sucesso</Button>
        <Button variant="danger">Perigo</Button>
        <Button variant="warning">Atenção</Button>
        <Button variant="info">Informação</Button>
      </DemoRow>
      <DemoRow titulo="Densidades">
        <Button size="xsmall">Extra pequeno</Button>
        <Button size="small">Pequeno</Button>
        <Button size="medium">Médio</Button>
        <Button size="large">Grande</Button>
      </DemoRow>
      <DemoRow titulo="Estados">
        <Button loading>Carregando</Button>
        <Button active>Ativado</Button>
        <Button disabled>Desabilitado</Button>
        <Button circle aria-label="Adicionar">
          +
        </Button>
        <Button variant="secondary" circle loading aria-label="Processando" />
      </DemoRow>
      <DemoRow titulo="Bloco" className="w-full max-w-[420px]">
        <Button block>Ocupa a largura toda</Button>
      </DemoRow>
    </>
  )
}

function InputDemo() {
  return (
    <>
      <DemoRow titulo="Tamanhos" className="grid gap-[var(--spacing-scale-2x)] max-w-[420px]">
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-small">Pequeno</Label>
          <Input id="in-small" inputSize="small" placeholder="Nome" />
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-medium">Médio (padrão)</Label>
          <Input id="in-medium" placeholder="Nome" />
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-large">Grande</Label>
          <Input id="in-large" inputSize="large" placeholder="Nome" />
        </div>
        {/* O destaque tem fundo --gray-2 e dispensa borda: como o painel da
            vitrine é da mesma família de cinza, mostramos sobre branco, que é
            onde o UIKIT o usa (a busca do cabeçalho). */}
        <div className="flex flex-col gap-[var(--spacing-scale-half)] bg-[var(--background)] p-[var(--spacing-scale-base)]">
          <Label htmlFor="in-highlight">Destaque</Label>
          <Input id="in-highlight" inputSize="highlight" placeholder="Buscar" />
        </div>
      </DemoRow>
      <DemoRow titulo="Estados" className="grid gap-[var(--spacing-scale-2x)] max-w-[420px]">
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-invalid">Inválido</Label>
          <Input
            id="in-invalid"
            aria-invalid
            defaultValue="email-invalido"
            aria-describedby="in-invalid-erro"
          />
          <span
            id="in-invalid-erro"
            className="text-[var(--danger)] [font-size:var(--font-size-scale-down-01)]"
          >
            Informe um e-mail válido.
          </span>
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-disabled">Desabilitado</Label>
          <Input id="in-disabled" disabled defaultValue="Somente leitura" />
        </div>
      </DemoRow>
      <DemoRow
        titulo="Feedback"
        className="grid gap-[var(--spacing-scale-2x)] max-w-[420px]"
      >
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-success">Correto</Label>
          <Input id="in-success" status="success" defaultValue="000.000.000-00" />
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-warning">Atenção</Label>
          <Input id="in-warning" status="warning" defaultValue="Revise o campo" />
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="in-info">Informativo</Label>
          <Input id="in-info" status="info" placeholder="Placeholder" />
        </div>
      </DemoRow>
    </>
  )
}

function TextareaDemo() {
  return (
    <div className="grid gap-[var(--spacing-scale-2x)] max-w-[520px]">
      <div className="flex flex-col gap-[var(--spacing-scale-half)]">
        <Label htmlFor="ta-medium">Descrição</Label>
        <Textarea id="ta-medium" rows={3} placeholder="Conte o que aconteceu" />
      </div>
      <div className="flex flex-col gap-[var(--spacing-scale-half)]">
        <Label htmlFor="ta-invalid">Descrição (inválida)</Label>
        <Textarea id="ta-invalid" rows={2} aria-invalid defaultValue="" />
      </div>
      <div className="flex flex-col gap-[var(--spacing-scale-half)]">
        <Label htmlFor="ta-success">Descrição (correta)</Label>
        <Textarea
          id="ta-success"
          rows={2}
          status="success"
          defaultValue="Relato registrado."
        />
      </div>
    </div>
  )
}

function CheckboxDemo() {
  const [indeterminado, setIndeterminado] = React.useState<
    boolean | "indeterminate"
  >("indeterminate")

  return (
    <>
      <DemoRow titulo="Estados">
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox id="cb-1" defaultChecked />
          <Label htmlFor="cb-1">Marcado</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox id="cb-2" />
          <Label htmlFor="cb-2">Desmarcado</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox
            id="cb-3"
            checked={indeterminado}
            onCheckedChange={setIndeterminado}
          />
          <Label htmlFor="cb-3">Indeterminado</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox id="cb-4" aria-invalid />
          <Label htmlFor="cb-4">Inválido</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox id="cb-valido" valid defaultChecked />
          <Label htmlFor="cb-valido">Válido</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox id="cb-5" disabled />
          <Label htmlFor="cb-5">Desabilitado</Label>
        </div>
      </DemoRow>
      <DemoRow titulo="Tamanhos">
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox id="cb-sm" size="small" defaultChecked />
          <Label htmlFor="cb-sm">Small</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Checkbox id="cb-md" defaultChecked />
          <Label htmlFor="cb-md">Medium</Label>
        </div>
      </DemoRow>
    </>
  )
}

const TURNOS = [
  ["manha", "Manhã"],
  ["tarde", "Tarde"],
  ["noite", "Noite"],
] as const

function RadioDemo() {
  return (
    <>
      <DemoRow titulo="Vertical (padrão)">
        <RadioGroup defaultValue="manha" aria-label="Turno de atendimento">
          {TURNOS.map(([valor, rotulo]) => (
            <label
              key={valor}
              className="flex items-center gap-[var(--spacing-scale-base)]"
            >
              <RadioGroupItem value={valor} /> {rotulo}
            </label>
          ))}
        </RadioGroup>
      </DemoRow>
      <DemoRow titulo="Horizontal">
        <RadioGroup
          orientation="horizontal"
          defaultValue="tarde"
          aria-label="Turno em linha"
        >
          {TURNOS.map(([valor, rotulo]) => (
            <label
              key={valor}
              className="flex items-center gap-[var(--spacing-scale-base)]"
            >
              <RadioGroupItem value={valor} /> {rotulo}
            </label>
          ))}
        </RadioGroup>
      </DemoRow>
      <DemoRow titulo="Tamanhos">
        <RadioGroup defaultValue="md" aria-label="Tamanhos do rádio">
          <label className="flex items-center gap-[var(--spacing-scale-base)]">
            <RadioGroupItem value="sm" size="small" /> Small
          </label>
          <label className="flex items-center gap-[var(--spacing-scale-base)]">
            <RadioGroupItem value="md" /> Medium
          </label>
        </RadioGroup>
      </DemoRow>
      <DemoRow titulo="Estados">
        <RadioGroup defaultValue="valido" aria-label="Estados do rádio">
          <label className="flex items-center gap-[var(--spacing-scale-base)]">
            <RadioGroupItem value="valido" valid /> Válido
          </label>
          <label className="flex items-center gap-[var(--spacing-scale-base)]">
            <RadioGroupItem value="invalido" aria-invalid /> Inválido
          </label>
          <label className="flex items-center gap-[var(--spacing-scale-base)]">
            <RadioGroupItem value="desabilitado" disabled /> Desabilitado
          </label>
        </RadioGroup>
      </DemoRow>
    </>
  )
}

function SwitchDemo() {
  return (
    <>
      <DemoRow titulo="Tamanhos">
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Switch id="sw-sm" size="small" defaultChecked />
          <Label htmlFor="sw-sm">Small</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Switch id="sw-md" defaultChecked />
          <Label htmlFor="sw-md">Medium</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Switch id="sw-lg" size="large" />
          <Label htmlFor="sw-lg">Large</Label>
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Switch id="sw-off" disabled />
          <Label htmlFor="sw-off">Desabilitado</Label>
        </div>
      </DemoRow>
      <DemoRow titulo="Com marca (✓/✗) e texto de estado">
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Label htmlFor="sw-icon">Notificações</Label>
          <Switch id="sw-icon" icon defaultChecked />
          <SwitchStatus className="ml-0" />
        </div>
        <div className="flex items-center gap-[var(--spacing-scale-base)]">
          <Label htmlFor="sw-status">Newsletter</Label>
          <Switch id="sw-status" icon />
          <SwitchStatus className="ml-0" enabled="Sim" disabled="Não" />
        </div>
      </DemoRow>
    </>
  )
}

const REGUA = [0, 20, 40, 60, 80, 100]

function SliderDemo() {
  const [simples, setSimples] = React.useState([40])
  const [faixa, setFaixa] = React.useState([40, 80])
  const [vertical, setVertical] = React.useState([40])

  return (
    <>
      <DemoRow
        titulo="Faixa única, com passos (steps)"
        className="w-full max-w-[420px] items-start"
      >
        <div className="flex w-full items-center gap-[var(--spacing-scale-2x)]">
          <div className="flex-1">
            <SliderLabel id="sl-simples">Percentual</SliderLabel>
            <Slider
              aria-labelledby="sl-simples"
              value={simples}
              onValueChange={setSimples}
              step={20}
              steps
              formatValue={(valor) => `${valor} por cento`}
            />
            <SliderScale>
              {REGUA.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </SliderScale>
          </div>
          <Input
            aria-label="Valor selecionado"
            inputSize="small"
            className="w-[var(--spacing-scale-9x)] text-center"
            readOnly
            value={simples[0]}
          />
        </div>
      </DemoRow>

      <DemoRow
        titulo="Faixa única, contínua"
        className="w-full max-w-[420px] items-start"
      >
        <div className="flex w-full items-center gap-[var(--spacing-scale-2x)]">
          <div className="flex-1">
            <SliderLabel id="sl-continuo">Volume</SliderLabel>
            <Slider aria-labelledby="sl-continuo" defaultValue={[40]} />
            <SliderScale>
              <span>0</span>
              <span>100</span>
            </SliderScale>
          </div>
        </div>
      </DemoRow>

      <DemoRow
        titulo="Faixa dupla (dois manípulos)"
        className="w-full max-w-[520px] items-start"
      >
        <div className="flex w-full items-center gap-[var(--spacing-scale-2x)]">
          <Input
            aria-label="Início da faixa"
            inputSize="small"
            className="w-[var(--spacing-scale-9x)] text-center"
            readOnly
            value={faixa[0]}
          />
          <div className="flex-1">
            <SliderLabel id="sl-faixa">Faixa de preço</SliderLabel>
            <Slider
              aria-labelledby="sl-faixa"
              value={faixa}
              onValueChange={setFaixa}
              step={20}
              steps
              thumbLabels={["Valor mínimo", "Valor máximo"]}
              formatValue={(valor) => `R$ ${valor}`}
            />
            <SliderScale>
              {REGUA.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </SliderScale>
          </div>
          <Input
            aria-label="Fim da faixa"
            inputSize="small"
            className="w-[var(--spacing-scale-9x)] text-center"
            readOnly
            value={faixa[1]}
          />
        </div>
      </DemoRow>

      <DemoRow
        titulo="Densidades do manípulo"
        className="w-full max-w-[420px] items-start gap-[var(--spacing-scale-3x)]"
      >
        <div className="w-full">
          <SliderLabel id="sl-high">Alta (16px)</SliderLabel>
          <Slider aria-labelledby="sl-high" density="high" defaultValue={[40]} />
        </div>
        <div className="w-full">
          <SliderLabel id="sl-medium">Média (20px, padrão)</SliderLabel>
          <Slider aria-labelledby="sl-medium" defaultValue={[40]} />
        </div>
        <div className="w-full">
          <SliderLabel id="sl-low">Baixa (24px)</SliderLabel>
          <Slider aria-labelledby="sl-low" density="low" defaultValue={[40]} />
        </div>
        <div className="w-full">
          <SliderLabel id="sl-off">Desabilitado</SliderLabel>
          <Slider aria-labelledby="sl-off" disabled defaultValue={[40]} />
        </div>
      </DemoRow>

      <DemoRow titulo="Vertical (mínimo em cima, como o UIKIT desenha)">
        <div className="flex flex-col items-center gap-[var(--spacing-scale-base)]">
          <SliderLabel id="sl-vertical">Nível</SliderLabel>
          <div className="flex h-[240px] items-stretch gap-[var(--spacing-scale-base)]">
            <Slider
              aria-labelledby="sl-vertical"
              orientation="vertical"
              value={vertical}
              onValueChange={setVertical}
              step={20}
              steps
            />
            <SliderScale orientation="vertical">
              {REGUA.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </SliderScale>
          </div>
          <Input
            aria-label="Nível selecionado"
            inputSize="small"
            className="w-[var(--spacing-scale-9x)] text-center"
            readOnly
            value={vertical[0]}
          />
        </div>
      </DemoRow>
    </>
  )
}

const UFS = [
  { valor: "df", nome: "Distrito Federal" },
  { valor: "sp", nome: "São Paulo" },
  { valor: "rj", nome: "Rio de Janeiro" },
  { valor: "mg", nome: "Minas Gerais" },
]

function SelectDemo() {
  return (
    <>
      <DemoRow
        titulo="Estados"
        className="grid gap-[var(--spacing-scale-2x)] max-w-[420px]"
      >
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="sel-padrao">Unidade da federação</Label>
          <Select defaultValue="df">
            <SelectTrigger id="sel-padrao">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {UFS.map((uf) => (
                <SelectItem key={uf.valor} value={uf.valor}>
                  {uf.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="sel-placeholder">Com placeholder</Label>
          <Select>
            <SelectTrigger id="sel-placeholder">
              <SelectValue placeholder="Selecione o item" />
            </SelectTrigger>
            <SelectContent>
              {UFS.map((uf) => (
                <SelectItem key={uf.valor} value={uf.valor}>
                  {uf.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="sel-disabled">Desabilitado</Label>
          <Select disabled>
            <SelectTrigger id="sel-disabled">
              <SelectValue placeholder="Selecione o item" />
            </SelectTrigger>
            <SelectContent>
              {UFS.map((uf) => (
                <SelectItem key={uf.valor} value={uf.valor}>
                  {uf.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </DemoRow>
      <DemoRow
        titulo="Feedback"
        className="grid gap-[var(--spacing-scale-2x)] max-w-[420px]"
      >
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="sel-danger">Inválido</Label>
          <Select>
            <SelectTrigger
              id="sel-danger"
              status="danger"
              aria-invalid
              aria-describedby="sel-danger-erro"
            >
              <SelectValue placeholder="Selecione o item" />
            </SelectTrigger>
            <SelectContent>
              {UFS.map((uf) => (
                <SelectItem key={uf.valor} value={uf.valor}>
                  {uf.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span
            id="sel-danger-erro"
            className="text-[var(--danger)] [font-size:var(--font-size-scale-down-01)]"
          >
            Escolha uma unidade da federação.
          </span>
        </div>
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="sel-success">Correto</Label>
          <Select defaultValue="mg">
            <SelectTrigger id="sel-success" status="success">
              <SelectValue placeholder="Selecione o item" />
            </SelectTrigger>
            <SelectContent>
              {UFS.map((uf) => (
                <SelectItem key={uf.valor} value={uf.valor}>
                  {uf.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </DemoRow>
      <DemoRow
        titulo="Agrupado"
        className="grid gap-[var(--spacing-scale-2x)] max-w-[420px]"
      >
        <div className="flex flex-col gap-[var(--spacing-scale-half)]">
          <Label htmlFor="sel-grupo">Região</Label>
          <Select>
            <SelectTrigger id="sel-grupo">
              <SelectValue placeholder="Selecione o item" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Centro-Oeste</SelectLabel>
                <SelectItem value="df">Distrito Federal</SelectItem>
                <SelectItem value="go">Goiás</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Sudeste</SelectLabel>
                <SelectItem value="sp">São Paulo</SelectItem>
                <SelectItem value="rj">Rio de Janeiro</SelectItem>
                <SelectItem value="mg">Minas Gerais</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </DemoRow>
    </>
  )
}

function DateTimePickerDemo() {
  return (
    <DemoRow titulo="Modos" className="flex flex-wrap gap-[var(--spacing-scale-3x)]">
      <div className="flex flex-col gap-[var(--spacing-scale-half)]">
        <Label htmlFor="dtp-data">Data</Label>
        <DateTimePicker id="dtp-data" defaultValue={new Date(2026, 6, 29)} />
      </div>
      <div className="flex flex-col gap-[var(--spacing-scale-half)]">
        <Label htmlFor="dtp-datahora">Data e hora</Label>
        <DateTimePicker
          id="dtp-datahora"
          mode="datetime"
          defaultValue={new Date(2026, 6, 29, 14, 30)}
        />
      </div>
    </DemoRow>
  )
}

function UploadDemo() {
  return (
    <>
      <DemoRow titulo="Padrão" className="flex w-full max-w-[550px] flex-col gap-[var(--spacing-scale-2x)]">
        <Upload
          label="Envio de arquivos"
          helperText="Função de prevenir erros."
          multiple
        />
      </DemoRow>
      <DemoRow titulo="Feedback (borda de estado)" className="flex w-full max-w-[550px] flex-col gap-[var(--spacing-scale-2x)]">
        <Upload label="Envio de arquivos" status="danger" />
        <Upload label="Envio de arquivos" status="success" />
      </DemoRow>
      <DemoRow titulo="Carregando" className="flex w-full max-w-[550px] flex-col gap-[var(--spacing-scale-2x)]">
        <Upload label="Envio de arquivos" loading />
      </DemoRow>
      <DemoRow titulo="Desabilitado" className="flex w-full max-w-[550px] flex-col gap-[var(--spacing-scale-2x)]">
        <Upload label="Envio de arquivos" disabled />
      </DemoRow>
    </>
  )
}

function SignInDemo() {
  return (
    <>
      <DemoRow titulo="Ênfases (tipo interno)">
        <SignIn>
          <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
          Entrar
        </SignIn>
        <SignIn variant="primary">
          <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
          Entrar
        </SignIn>
        <SignIn disabled>Entrar (desabilitado)</SignIn>
      </DemoRow>
      <DemoRow titulo="Densidades (alta, média e baixa)">
        <SignIn size="small">Entrar com gov.br</SignIn>
        <SignIn>Entrar com gov.br</SignIn>
        <SignIn size="large">Entrar com gov.br</SignIn>
      </DemoRow>
      <DemoRow titulo="Tipo icônico (circle)">
        <SignIn circle size="small" aria-label="Entrar com gov.br">
          <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
        </SignIn>
        <SignIn circle aria-label="Entrar com gov.br">
          <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
        </SignIn>
        <SignIn circle variant="primary" size="large" aria-label="Entrar com gov.br">
          <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
        </SignIn>
      </DemoRow>
      <DemoRow titulo="Sobre fundo escuro (inverted)">
        <div className="flex flex-wrap items-center gap-[var(--spacing-scale-2x)] bg-[var(--blue-warm-vivid-90)] p-[var(--spacing-scale-2x)]">
          <SignIn inverted>
            <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
            Entrar
          </SignIn>
          <SignIn inverted variant="primary">
            <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
            Entrar
          </SignIn>
          <SignIn inverted circle aria-label="Entrar com gov.br">
            <FontAwesomeIcon icon={faRightToBracket} aria-hidden="true" />
          </SignIn>
        </div>
      </DemoRow>
    </>
  )
}

export const FORMULARIOS: Categoria = {
  id: "formularios",
  titulo: "Formulários e entrada de dados",
  demos: [
    {
      id: "button",
      nome: "Button",
      doc: "https://www.gov.br/ds/components/button",
      demo: <ButtonDemo />,
    },
    {
      id: "input",
      nome: "Input",
      doc: "https://www.gov.br/ds/components/input",
      demo: <InputDemo />,
    },
    {
      id: "textarea",
      nome: "Textarea",
      doc: "https://www.gov.br/ds/components/textarea",
      demo: <TextareaDemo />,
    },
    {
      id: "checkbox",
      nome: "Checkbox",
      doc: "https://www.gov.br/ds/components/checkbox",
      demo: <CheckboxDemo />,
    },
    {
      id: "radio-group",
      nome: "Radio",
      doc: "https://www.gov.br/ds/components/radio",
      demo: <RadioDemo />,
    },
    {
      id: "switch",
      nome: "Switch",
      doc: "https://www.gov.br/ds/components/switch",
      demo: <SwitchDemo />,
    },
    {
      id: "slider",
      nome: "Slider",
      // O gov.br/ds não publica página para o slider — o componente só existe
      // no UIKIT do Figma (nós 348:2333 e 355:2301).
      demo: <SliderDemo />,
    },
    {
      id: "select",
      nome: "Select",
      doc: "https://www.gov.br/ds/components/select",
      demo: <SelectDemo />,
    },
    {
      id: "datetimepicker",
      nome: "DateTimePicker",
      doc: "https://www.gov.br/ds/components/datetimepicker",
      demo: <DateTimePickerDemo />,
    },
    {
      id: "upload",
      nome: "Upload",
      doc: "https://www.gov.br/ds/components/upload",
      demo: <UploadDemo />,
    },
    {
      id: "sign-in",
      nome: "Sign-in",
      doc: "https://www.gov.br/ds/components/sign-in",
      demo: <SignInDemo />,
    },
  ],
}
