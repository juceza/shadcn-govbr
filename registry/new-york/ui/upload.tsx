// Upload — shadcn-govbr · geração 3
// Campo de envio de arquivos do Design System gov.br (.br-upload). Anatomia,
// geometria e estados conferidos contra o UIKIT no Figma (nó 75:736 — estados
// default, upload/arrastando, hover, pressed, loading, sucess, danger e
// disabled) e contra o upload.css/upload.js do @govbr-ds/core; todo estilo é
// lastreado em token — nenhum valor literal de cor/medida.
// Anatomia: rótulo visível (.upload-label) + input de arquivo (alcançável por
// teclado) + área tracejada de clicar/soltar (.upload-button) + texto de apoio
// + lista de arquivos (.upload-list), que reaproveita os itens `list`, `item`,
// `divider` e `button` do registry. Embute ícones (Font Awesome) → este item
// traz o Font Awesome. Ver CHANGELOG.md (item "upload").
"use client"

import * as React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUpload, faTrash } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/new-york/ui/button"
import { Divider } from "@/registry/new-york/ui/divider"
import { Item } from "@/registry/new-york/ui/item"
import { List } from "@/registry/new-york/ui/list"
import { Loading } from "@/registry/new-york/ui/loading"

type UploadStatus = "success" | "danger" | "warning" | "info"

type UploadProps = Omit<React.ComponentProps<"input">, "type" | "onChange"> & {
  /** Rótulo visível acima do campo (o `.upload-label` do DS). */
  label?: string
  /** Texto da área de soltar (o texto do `.upload-button`). Padrão do DS conforme `multiple`. */
  placeholder?: string
  /** Texto de apoio entre o campo e a lista (o `.text-base` do DS). */
  helperText?: React.ReactNode
  /**
   * Estados semânticos do DS (`.br-upload[data-danger]` e afins): trocam a cor
   * da borda tracejada. A mensagem correspondente é composta à parte, com o
   * item `message` — como no Input e no Textarea.
   */
  status?: UploadStatus
  /** Mostra o "Carregando…" do DS abaixo do campo (o estado `loading` do UIKIT). */
  loading?: boolean
  /** Rótulo do estado de carregamento. */
  loadingLabel?: string
  /**
   * Mensagem de erro por arquivo — é o arquivo inválido que o UIKIT desenha no
   * estado `danger`. Retorne `undefined` para os arquivos válidos.
   */
  fileError?: (file: File, index: number) => string | undefined
  /** Rótulo acessível do botão de remover; recebe o nome do arquivo. */
  removeLabel?: (fileName: string) => string
  /** Notifica a lista atual de arquivos a cada mudança. */
  onFilesChange?: (files: File[]) => void
}

// Bloco de tokens do .br-upload. A raiz serve; as partes só consomem.
// O 550px é a largura máxima do DS (`.upload-button`/`.upload-list`), que não
// tem token próprio no core — mesmo caso do --tooltip-max-width.
const uploadTokens = [
  "[--upload-max-width:550px]",
  "[--upload-min-height:var(--spacing-scale-5x)]",
  "[--upload-border-color:var(--interactive)]",
].join(" ")

const statusTokens: Record<UploadStatus, string> = {
  success: "[--upload-border-color:var(--success)]",
  danger: "[--upload-border-color:var(--danger)]",
  warning: "[--upload-border-color:var(--warning)]",
  info: "[--upload-border-color:var(--info)]",
}

/** Mesma formatação do `_calcSize` do core: bytes e depois KB/MB/GB/TB. */
function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} bytes`
  const units = ["KB", "MB", "GB", "TB"]
  let output = ""
  let approx = bytes / 1024
  let unit = 0
  while (approx >= 1 && unit < units.length) {
    output = `${approx.toFixed(2)} ${units[unit]}`
    approx /= 1024
    unit += 1
  }
  return output
}

function Upload({
  id,
  className,
  label = "Envio de arquivos",
  placeholder,
  helperText,
  status,
  loading = false,
  loadingLabel = "Carregando",
  fileError,
  removeLabel = (fileName) => `Remover ${fileName}`,
  multiple,
  disabled,
  onFilesChange,
  ...props
}: UploadProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const [files, setFiles] = React.useState<File[]>([])
  const [dragOver, setDragOver] = React.useState(false)
  const [announcement, setAnnouncement] = React.useState("")

  // Texto padrão da área, como o core monta conforme o `multiple`.
  const areaText =
    placeholder ??
    (multiple ? "Selecione o(s) arquivo(s)" : "Selecione o arquivo")

  const commit = React.useCallback(
    (next: File[]) => {
      setFiles(next)
      onFilesChange?.(next)
    },
    [onFilesChange]
  )

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return
    const incoming = Array.from(list)
    const next = multiple ? [...files, ...incoming] : incoming.slice(0, 1)
    commit(next)
    setAnnouncement(
      next.length === 1
        ? "1 arquivo selecionado"
        : `${next.length} arquivos selecionados`
    )
  }

  function removeAt(index: number) {
    const removed = files[index]
    commit(files.filter((_, i) => i !== index))
    setAnnouncement(`${removed.name} removido`)
  }

  return (
    <div
      data-slot="upload"
      data-status={status}
      className={cn(
        uploadTokens,
        status && statusTokens[status],
        "w-full max-w-[var(--upload-max-width)]",
        className
      )}
    >
      <label
        htmlFor={inputId}
        data-slot="upload-label"
        className={cn(
          "block text-[var(--color)]",
          "[font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-semi-bold)]",
          // O rótulo vem antes do input, então o `peer` não alcança: usamos
          // :has para esmaecer junto com o campo, como o UIKIT desenha.
          "[&:has(~_input:disabled)]:[opacity:var(--disabled)]"
        )}
      >
        {label}
      </label>

      {/*
        O input real fica alcançável por teclado (sr-only, não display:none como
        o core faz) e é o `peer` que leva o foco visível para a área tracejada.
      */}
      <input
        id={inputId}
        type="file"
        data-slot="upload-input"
        multiple={multiple}
        disabled={disabled}
        aria-invalid={status === "danger" || undefined}
        className="peer sr-only"
        onChange={(e) => addFiles(e.target.files)}
        {...props}
      />

      <label
        htmlFor={inputId}
        data-slot="upload-area"
        data-drag-over={dragOver || undefined}
        onDragOver={(e) => {
          if (disabled) return
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          if (disabled) return
          e.preventDefault()
          setDragOver(false)
          addFiles(e.dataTransfer.files)
        }}
        className={cn(
          "mt-[var(--spacing-scale-half)] flex w-full cursor-pointer items-center",
          "gap-[var(--spacing-scale-base)] min-h-[var(--upload-min-height)]",
          "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-half)]",
          "bg-[var(--background-light)] rounded-[var(--surface-rounder-sm)]",
          // Longhands: o shorthand `border` não é resolvido pelo tailwind-merge.
          "[border-style:dashed] [border-width:var(--surface-width-sm)]",
          "[border-color:var(--upload-border-color)]",
          "text-[var(--interactive)] italic",
          "[font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-regular)]",
          "transition-[background-image] [transition-duration:var(--duration-fast)]",
          // Hover e pressed por sobreposição, como o core faz no .upload-button.
          "peer-enabled:hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
          "peer-enabled:active:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--pressed)),rgba(var(--interactive-rgb),var(--pressed)))]",
          // Arrastando por cima: o `.dragging` do DS usa a mesma camada do hover.
          "data-[drag-over]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
          // Cursor de soltar: o DS tem token para isso (`--ondrop-cursor: copy`,
          // o cursor `copy` do UIKIT ui-cursor 143:758). É dica visual redundante
          // — o `aria-live` abaixo anuncia o mesmo estado.
          "data-[drag-over]:cursor-[var(--ondrop-cursor)]",
          // Foco de teclado do input espelhado na área (o DS usa --focus aqui,
          // com o offset de --spacing-scale-half).
          "peer-focus-visible:outline",
          "peer-focus-visible:[outline-style:var(--focus-style)]",
          "peer-focus-visible:[outline-width:var(--focus-width)]",
          "peer-focus-visible:[outline-offset:var(--spacing-scale-half)]",
          "peer-focus-visible:[outline-color:var(--focus)]",
          "peer-disabled:cursor-not-allowed peer-disabled:[opacity:var(--disabled)]"
        )}
      >
        <FontAwesomeIcon
          icon={faUpload}
          aria-hidden="true"
          className="shrink-0 pointer-events-none"
        />
        <span>{areaText}</span>
      </label>

      {/* Equivalente não-visual do arrastar e das mudanças na lista. */}
      <span aria-live="polite" className="sr-only">
        {dragOver ? "Solte os arquivos para enviar" : announcement}
      </span>

      {helperText != null && (
        <p
          data-slot="upload-helper"
          className={cn(
            "mt-[var(--spacing-scale-base)] text-[var(--color)]",
            "[font-size:var(--font-size-scale-up-01)]"
          )}
        >
          {helperText}
        </p>
      )}

      {loading && (
        <div
          data-slot="upload-loading"
          className="mt-[var(--spacing-scale-base)] flex items-center gap-[var(--spacing-scale-base)]"
        >
          <Loading size="sm" label={loadingLabel} />
          <span className="[font-size:var(--font-size-scale-base)]">
            {loadingLabel}…
          </span>
        </div>
      )}

      {files.length > 0 && (
        <List
          data-slot="upload-list"
          className="mt-[var(--spacing-scale-base)]"
        >
          {files.map((file, index) => {
            const error = fileError?.(file, index)
            return (
              <li key={`${file.name}-${index}`}>
                <Item
                  data-error={error ? "" : undefined}
                  className={cn(
                    "[--item-padding-y:var(--spacing-scale-baseh)]",
                    "flex items-center gap-[var(--spacing-scale-base)]"
                  )}
                >
                  <span
                    className={cn(
                      "flex-1 min-w-0 truncate",
                      "[font-size:var(--font-size-scale-base)]",
                      error
                        ? "text-[var(--danger)]"
                        : "text-[var(--interactive)]"
                    )}
                    title={file.name}
                  >
                    {file.name}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 whitespace-nowrap",
                      "[font-size:var(--font-size-scale-down-01)]",
                      error ? "text-[var(--danger)]" : "text-[var(--color)]"
                    )}
                  >
                    {error ?? formatFileSize(file.size)}
                  </span>
                  <Button
                    variant="tertiary"
                    size="small"
                    circle
                    type="button"
                    onClick={() => removeAt(index)}
                    aria-label={removeLabel(file.name)}
                  >
                    <FontAwesomeIcon icon={faTrash} aria-hidden="true" />
                  </Button>
                </Item>
                {index < files.length - 1 && <Divider />}
              </li>
            )
          })}
        </List>
      )}
    </div>
  )
}

export { Upload }
export type { UploadProps, UploadStatus }
