// Upload — shadcn-govbr · geração 1
// Campo de envio de arquivos do Design System gov.br (.br-upload). Extraído do
// core.css; estilo lastreado em token. Uma área tracejada (clicável e com
// arrastar-e-soltar) aciona um input de arquivo oculto; os arquivos escolhidos
// aparecem numa lista com botão de remover. Embute ícones (Font Awesome) → este
// item traz o Font Awesome. Ver CHANGELOG.md (item "upload").
"use client"

import * as React from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUpload, faTrash } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

type UploadProps = Omit<React.ComponentProps<"input">, "type" | "onChange"> & {
  /** Texto instrucional da área de envio. */
  label?: string
  /** Notifica a lista atual de arquivos a cada mudança. */
  onFilesChange?: (files: File[]) => void
}

function Upload({
  id,
  className,
  label = "Selecione o arquivo",
  multiple,
  disabled,
  onFilesChange,
  ...props
}: UploadProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [files, setFiles] = React.useState<File[]>([])
  const [dragOver, setDragOver] = React.useState(false)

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
    commit(multiple ? [...files, ...incoming] : incoming.slice(0, 1))
  }

  function removeAt(index: number) {
    commit(files.filter((_, i) => i !== index))
  }

  return (
    <div data-slot="upload" className={cn("w-full max-w-[550px]", className)}>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => addFiles(e.target.files)}
        {...props}
      />
      <label
        htmlFor={inputId}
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
          "flex min-h-[var(--spacing-scale-5x)] w-full cursor-pointer items-center gap-[var(--spacing-scale-base)]",
          "[border:var(--surface-width-sm)_dashed_var(--interactive)] rounded-[var(--surface-rounder-sm)]",
          "px-[var(--spacing-scale-2x)] py-[var(--spacing-scale-base)]",
          "text-[var(--interactive)] italic [font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-regular)]",
          "transition-[background-image] [transition-duration:var(--duration-fast)]",
          "data-[drag-over]:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
          disabled && "cursor-not-allowed [opacity:var(--disabled)]"
        )}
      >
        <FontAwesomeIcon
          icon={faUpload}
          aria-hidden="true"
          className="shrink-0 pointer-events-none"
        />
        <span>{label}</span>
      </label>

      {files.length > 0 && (
        <ul
          data-slot="upload-list"
          className="m-0 mt-[var(--spacing-scale-base)] list-none p-0"
        >
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-[var(--spacing-scale-base)] py-[var(--spacing-scale-half)] text-[var(--color)]"
            >
              <span className="truncate [font-size:var(--font-size-scale-base)]">
                {file.name}
              </span>
              <button
                type="button"
                onClick={() => removeAt(index)}
                aria-label={`Remover ${file.name}`}
                className={cn(
                  "inline-flex size-[var(--spacing-scale-4x)] shrink-0 items-center justify-center",
                  "rounded-full border-0 bg-transparent cursor-pointer text-[var(--interactive)]",
                  "transition-[background-image] [transition-duration:var(--duration-fast)]",
                  "hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
                  "outline-none focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
                  "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
                  "focus-visible:[outline-color:var(--focus-color)]",
                  "[&_.svg-inline--fa]:pointer-events-none"
                )}
              >
                <FontAwesomeIcon icon={faTrash} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { Upload }
