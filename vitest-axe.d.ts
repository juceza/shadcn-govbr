// Tipagem dos matchers do vitest-axe para o Vitest v4.
// O pacote só publica a augmentação no namespace `Vi` (Vitest ≤ 3); no v4 os
// matchers vivem em `declare module "vitest"`. Sem isto, `toHaveNoViolations`
// não é reconhecido pelo tsc (embora funcione em runtime via expect.extend).
import "vitest"
import type { AxeMatchers } from "vitest-axe/matchers"

declare module "vitest" {
  interface Assertion extends AxeMatchers {}
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}
