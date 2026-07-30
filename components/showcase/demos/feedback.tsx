"use client"

import * as React from "react"
import { faCar, faUser } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

import { DemoRow } from "@/components/showcase/demo-section"
import type { Categoria } from "@/components/showcase/tipos"
import { Button } from "@/registry/new-york/ui/button"
import {
  Cookiebar,
  CookiebarActions,
  CookiebarBody,
  CookiebarTitle,
} from "@/registry/new-york/ui/cookiebar"
import { Item } from "@/registry/new-york/ui/item"
import { Loading } from "@/registry/new-york/ui/loading"
import {
  Message,
  MessageBody,
  MessageTitle,
} from "@/registry/new-york/ui/message"
import {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "@/registry/new-york/ui/modal"
import {
  Notification,
  NotificationBody,
  NotificationHeader,
  NotificationStatus,
} from "@/registry/new-york/ui/notification"
import { Tag, TagSelect } from "@/registry/new-york/ui/tag"
import {
  Tooltip,
  TooltipContent,
  TooltipSubtext,
  TooltipText,
  TooltipTrigger,
} from "@/registry/new-york/ui/tooltip"

function MessageDemo() {
  const [visivel, setVisivel] = React.useState(true)

  return (
    <div className="flex flex-col gap-[var(--spacing-scale-2x)]">
      <Message variant="success">
        <MessageTitle>Sucesso</MessageTitle>
        <MessageBody>Seu cadastro foi enviado.</MessageBody>
      </Message>
      <Message variant="danger">
        <MessageTitle>Erro</MessageTitle>
        <MessageBody>Não foi possível concluir a operação.</MessageBody>
      </Message>
      <Message variant="warning">
        <MessageTitle>Atenção</MessageTitle>
        <MessageBody>Confira os dados antes de enviar.</MessageBody>
      </Message>
      <Message variant="info">
        <MessageTitle>Informação</MessageTitle>
        <MessageBody>O prazo de análise é de até 30 dias.</MessageBody>
      </Message>
      {visivel ? (
        <Message variant="info" onClose={() => setVisivel(false)}>
          <MessageTitle>Dispensável</MessageTitle>
          <MessageBody>Esta mensagem pode ser fechada.</MessageBody>
        </Message>
      ) : (
        <Button variant="secondary" onClick={() => setVisivel(true)}>
          Mostrar a mensagem fechada
        </Button>
      )}
    </div>
  )
}

function LoadingDemo() {
  return (
    <>
      <DemoRow titulo="Indeterminado">
        <Loading size="sm" />
        <Loading size="md" />
      </DemoRow>
      <DemoRow titulo="Determinado (progresso)">
        <Loading value={35} label="Enviando arquivo" />
        <Loading value={80} label="Processando" />
      </DemoRow>
    </>
  )
}

function ModalDemo() {
  return (
    <Modal>
      <ModalTrigger asChild>
        <Button>Abrir o modal</Button>
      </ModalTrigger>
      <ModalContent size="medium">
        <ModalHeader>
          <ModalTitle>Confirmar envio</ModalTitle>
          <ModalDescription>Esta ação não pode ser desfeita.</ModalDescription>
        </ModalHeader>
        <ModalBody>
          Ao confirmar, o formulário será enviado para análise do órgão
          responsável.
        </ModalBody>
        <ModalFooter className="gap-[var(--spacing-scale-base)]">
          <ModalClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </ModalClose>
          <ModalClose asChild>
            <Button>Confirmar</Button>
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

function TooltipDemo() {
  return (
    <>
      <DemoRow titulo="Ênfases (passe o mouse ou dê foco)">
        {(["info", "success", "warning", "danger"] as const).map((variante) => (
          <Tooltip key={variante}>
            <TooltipTrigger asChild>
              <Button variant="secondary">{variante}</Button>
            </TooltipTrigger>
            <TooltipContent variant={variante}>
              Dica na variante {variante}.
            </TooltipContent>
          </Tooltip>
        ))}
      </DemoRow>
      <DemoRow titulo="Texto principal + texto auxiliar">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary">Perfil</Button>
          </TooltipTrigger>
          <TooltipContent>
            <TooltipText>Fulano de Tal da Silva</TooltipText>
            <TooltipSubtext>Diretor Presidente</TooltipSubtext>
          </TooltipContent>
        </Tooltip>
      </DemoRow>
      <DemoRow titulo="Posições">
        {(["top", "right", "bottom", "left"] as const).map((lado) => (
          <Tooltip key={lado}>
            <TooltipTrigger asChild>
              <Button variant="secondary">{lado}</Button>
            </TooltipTrigger>
            <TooltipContent side={lado}>
              <TooltipText>Seta em {lado}</TooltipText>
              <TooltipSubtext>O Radix reposiciona se faltar espaço</TooltipSubtext>
            </TooltipContent>
          </Tooltip>
        ))}
      </DemoRow>
      <DemoRow titulo="Densidades (small / medium / large)">
        {(["small", "medium", "large"] as const).map((densidade) => (
          <Tooltip key={densidade}>
            <TooltipTrigger asChild>
              <Button variant="secondary">{densidade}</Button>
            </TooltipTrigger>
            <TooltipContent size={densidade}>
              <TooltipText>Densidade {densidade}</TooltipText>
              <TooltipSubtext>Muda o respiro interno do balão</TooltipSubtext>
            </TooltipContent>
          </Tooltip>
        ))}
      </DemoRow>
    </>
  )
}

function NotificationDemo() {
  return (
    <Notification className="max-w-[360px]" label="Suas notificações">
      <NotificationHeader>
        <strong>Notificações</strong>
      </NotificationHeader>
      <NotificationBody>
        <ul className="m-0 list-none p-0">
          <Item asChild interactive>
            <li>
              <NotificationStatus className="size-[var(--spacing-scale-base)] rounded-full bg-[var(--warning)]" />
              Sua solicitação foi recebida.
            </li>
          </Item>
          <Item asChild interactive>
            <li>
              <NotificationStatus className="size-[var(--spacing-scale-base)] rounded-full bg-[var(--warning)]" />
              Documento pendente de assinatura.
            </li>
          </Item>
          <Item asChild interactive>
            <li>Análise concluída.</li>
          </Item>
        </ul>
      </NotificationBody>
    </Notification>
  )
}

function CookiebarDemo() {
  const [aberta, setAberta] = React.useState(false)

  return (
    <>
      <Button variant="secondary" onClick={() => setAberta(true)}>
        Mostrar o aviso de cookies
      </Button>
      <p className="m-0 [font-size:var(--font-size-scale-down-01)]">
        A barra é fixa no rodapé da janela — role a tela se necessário.
      </p>
      <Cookiebar open={aberta}>
        <CookiebarTitle>Este site usa cookies</CookiebarTitle>
        <CookiebarBody>
          Utilizamos cookies para melhorar a sua experiência. Você pode escolher
          quais grupos aceitar.
        </CookiebarBody>
        <CookiebarActions className="flex flex-wrap gap-[var(--spacing-scale-base)] pt-[var(--spacing-scale-2x)]">
          <Button variant="secondary" onClick={() => setAberta(false)}>
            Configurar
          </Button>
          <Button onClick={() => setAberta(false)}>Aceitar todos</Button>
        </CookiebarActions>
      </Cookiebar>
    </>
  )
}

function TagDemo() {
  const [etiquetas, setEtiquetas] = React.useState([
    "Educação",
    "Saúde",
    "Trabalho",
  ])

  return (
    <>
      <DemoRow titulo="Tipos">
        <Tag>Texto</Tag>
        <Tag variant="interactive">Interativa</Tag>
        <Tag variant="count" emphasis="danger" srLabel="12 não lidas">
          12
        </Tag>
        <Tag variant="status" emphasis="success" srLabel="Status: online" />
        <Tag
          variant="icon"
          emphasis="info"
          icon={<FontAwesomeIcon icon={faUser} />}
          srLabel="Usuário"
        />
      </DemoRow>
      <DemoRow titulo="Ênfases">
        <Tag emphasis="success">Sucesso</Tag>
        <Tag emphasis="danger">Erro</Tag>
        <Tag emphasis="warning">Atenção</Tag>
        <Tag emphasis="info">Informação</Tag>
      </DemoRow>
      <DemoRow titulo="Tamanhos">
        <Tag size="small">Small</Tag>
        <Tag size="medium">Medium</Tag>
        <Tag size="large">Large</Tag>
      </DemoRow>
      <DemoRow titulo="Seleção múltipla">
        <TagSelect defaultChecked icon={<FontAwesomeIcon icon={faCar} />}>
          Bicicleta
        </TagSelect>
        <TagSelect>Barco</TagSelect>
        <TagSelect disabled>Carro</TagSelect>
      </DemoRow>
      <DemoRow titulo="Removíveis">
        {etiquetas.map((etiqueta) => (
          <Tag
            key={etiqueta}
            variant="interactive"
            onRemove={() =>
              setEtiquetas((atual) => atual.filter((e) => e !== etiqueta))
            }
            removeLabel={`Remover ${etiqueta}`}
          >
            {etiqueta}
          </Tag>
        ))}
        {etiquetas.length === 0 && (
          <Button
            variant="secondary"
            onClick={() => setEtiquetas(["Educação", "Saúde", "Trabalho"])}
          >
            Restaurar etiquetas
          </Button>
        )}
      </DemoRow>
    </>
  )
}

export const FEEDBACK: Categoria = {
  id: "feedback",
  titulo: "Feedback e sobreposições",
  demos: [
    {
      id: "message",
      nome: "Message",
      doc: "https://www.gov.br/ds/components/message",
      demo: <MessageDemo />,
    },
    {
      id: "loading",
      nome: "Loading",
      doc: "https://www.gov.br/ds/components/loading",
      demo: <LoadingDemo />,
    },
    {
      id: "modal",
      nome: "Modal",
      doc: "https://www.gov.br/ds/components/modal",
      demo: <ModalDemo />,
    },
    {
      id: "tooltip",
      nome: "Tooltip",
      doc: "https://www.gov.br/ds/components/tooltip",
      demo: <TooltipDemo />,
    },
    {
      id: "notification",
      nome: "Notification",
      doc: "https://www.gov.br/ds/components/notification",
      demo: <NotificationDemo />,
    },
    {
      id: "cookiebar",
      nome: "Cookiebar",
      doc: "https://www.gov.br/ds/components/cookiebar",
      demo: <CookiebarDemo />,
    },
    {
      id: "tag",
      nome: "Tag",
      doc: "https://www.gov.br/ds/components/tag",
      demo: <TagDemo />,
    },
  ],
}
