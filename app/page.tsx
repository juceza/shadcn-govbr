import { Showcase } from "@/components/showcase/showcase"
import registry from "@/registry.json"

// Descrições vêm do registry.json: uma fonte única para o site e para o CLI.
const descricoes = Object.fromEntries(
  registry.items.map((item) => [item.name, item.description ?? ""])
)

// URL pública do registry (Pages). Em dev, cai no host local.
const registryUrl =
  process.env.NEXT_PUBLIC_REGISTRY_URL ?? "https://juceza.github.io/shadcn-govbr"

export default function Home() {
  return <Showcase descricoes={descricoes} registryUrl={registryUrl} />
}
