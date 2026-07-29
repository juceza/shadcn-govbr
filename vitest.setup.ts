import "@testing-library/jest-dom/vitest"
import * as matchers from "vitest-axe/matchers"
import { expect, vi } from "vitest"

expect.extend(matchers)

// jsdom não implementa matchMedia nem ResizeObserver. Bibliotecas como o embla
// (base do Carousel) dependem deles no mount. Polyfills mínimos para o ambiente
// de teste — não afetam o código publicado.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: () => false,
    }) as unknown as MediaQueryList
}

if (!globalThis.ResizeObserver) {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
}

if (!globalThis.IntersectionObserver) {
  globalThis.IntersectionObserver = class {
    root = null
    rootMargin = ""
    thresholds = []
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  } as unknown as typeof IntersectionObserver
}

// jsdom não implementa a API de Pointer Capture nem scrollIntoView, exigidas por
// componentes Radix baseados em pointer (ex.: Select). Stubs para o ambiente de
// teste — não afetam o código publicado.
if (!Element.prototype.hasPointerCapture) {
  Element.prototype.hasPointerCapture = () => false
  Element.prototype.setPointerCapture = () => {}
  Element.prototype.releasePointerCapture = () => {}
}
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {}
}
