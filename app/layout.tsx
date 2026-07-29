import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "shadcn-govbr — vitrine de componentes",
  description:
    "Vitrine dos componentes do Design System gov.br distribuídos como registry do shadcn/ui. Projeto não oficial.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // A tipografia vem do tema (Rawline via @font-face), não do next/font.
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  )
}
