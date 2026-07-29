import type { NextConfig } from "next"

// A vitrine é publicada como site estático no GitHub Pages, na mesma origem do
// registry (project page /shadcn-govbr/). O `next build` com output: "export"
// copia `public/` — inclusive `r/*.json` e as fontes Rawline — para `out/`, que
// é o diretório enviado ao Pages. Em dev o basePath fica vazio.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Export estático não tem otimizador de imagem em runtime.
  images: { unoptimized: true },
}

export default nextConfig
