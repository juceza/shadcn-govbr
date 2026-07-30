"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"

import { cn } from "@/lib/utils"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      // UIKIT (nó 20:824, papel `label`): Rawline SemiBold em
      // --font-size-scale-base (14px). O shadcn original trazia `text-sm` e
      // `font-medium` — literais fora da escala do gov.br.
      className={cn(
        "flex items-center gap-2 select-none",
        "[font-size:var(--font-size-scale-base)] [font-weight:var(--font-weight-semi-bold)]",
        "leading-none",
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
