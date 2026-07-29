// Carousel — shadcn-govbr · geração 1
// Estende o Carousel do shadcn/ui (embla-carousel-react + contexto) com a
// anatomia do Design System gov.br (.br-carousel): slideshow com transição de
// fade (plugin oficial embla-carousel-fade, como no DS), setas laterais (Font
// Awesome) e indicadores de passo (dots). Estilo lastreado em token do
// @govbr-ds/core. As setas embutem ícone → o item traz o Font Awesome.
// Ver CHANGELOG.md (item "carousel").
"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import Fade from "embla-carousel-fade"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons"

import { cn } from "@/lib/utils"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
  /** Transição de fade (padrão gov.br). Desligue para deslize horizontal. */
  fade?: boolean
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  selectedIndex: number
  scrollSnaps: number[]
  scrollTo: (index: number) => void
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error("useCarousel deve ser usado dentro de um <Carousel />")
  }
  return context
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  fade = true,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    [...(fade ? [Fade()] : []), ...(plugins ?? [])]
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([])

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setSelectedIndex(api.selectedScrollSnap())
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api])
  const scrollTo = React.useCallback(
    (index: number) => api?.scrollTo(index),
    [api]
  )

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext]
  )

  React.useEffect(() => {
    if (api && setApi) setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    setScrollSnaps(api.scrollSnapList())
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)
    return () => {
      api.off("reInit", onSelect)
      api.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        opts,
        orientation,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
        scrollTo,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn(
          "relative w-full min-h-[400px]",
          "text-[var(--color-dark)]",
          className
        )}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()
  return (
    <div
      ref={carouselRef}
      className="h-full w-full overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex h-full",
          orientation === "horizontal" ? "" : "flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "flex min-w-0 shrink-0 grow-0 basis-full items-center justify-center",
        className
      )}
      {...props}
    />
  )
}

// Botão de seta: círculo transparente com hover por sobreposição e foco
// tracejado dourado (padrão gov.br para .carousel-btn-*).
const arrowButtonClasses = cn(
  "absolute top-1/2 z-[1] -translate-y-1/2",
  "inline-flex items-center justify-center",
  "aspect-square size-[var(--spacing-scale-5x)] rounded-full",
  "border-0 bg-transparent text-[var(--interactive)] cursor-pointer",
  "[--interactive-rgb:var(--interactive-rgb)]",
  "[font-size:var(--icon-size-base)]",
  "transition-[background-image] [transition-duration:var(--duration-fast)]",
  "enabled:hover:[background-image:linear-gradient(rgba(var(--interactive-rgb),var(--hover)),rgba(var(--interactive-rgb),var(--hover)))]",
  "disabled:cursor-not-allowed disabled:[opacity:var(--disabled)]",
  "outline-none",
  "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
  "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
  "focus-visible:[outline-color:var(--focus-color)]",
  "[&_.svg-inline--fa]:pointer-events-none"
)

function CarouselPrevious({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const { scrollPrev, canScrollPrev } = useCarousel()
  return (
    <button
      type="button"
      data-slot="carousel-previous"
      className={cn(arrowButtonClasses, "left-[var(--spacing-scale-default)]", className)}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="Slide anterior"
      {...props}
    >
      <FontAwesomeIcon icon={faAngleLeft} aria-hidden="true" />
    </button>
  )
}

function CarouselNext({ className, ...props }: React.ComponentProps<"button">) {
  const { scrollNext, canScrollNext } = useCarousel()
  return (
    <button
      type="button"
      data-slot="carousel-next"
      className={cn(arrowButtonClasses, "right-[var(--spacing-scale-default)]", className)}
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="Próximo slide"
      {...props}
    >
      <FontAwesomeIcon icon={faAngleRight} aria-hidden="true" />
    </button>
  )
}

// Indicadores de passo (dots) do gov.br (.carousel-step). Cada dot navega até o
// slide correspondente; o ativo recebe aria-current.
function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { scrollSnaps, selectedIndex, scrollTo } = useCarousel()
  if (scrollSnaps.length <= 1) return null
  return (
    <div
      data-slot="carousel-dots"
      role="tablist"
      aria-label="Selecionar slide"
      className={cn(
        "absolute bottom-[var(--spacing-scale-base)] left-0 z-[1] flex w-full items-center justify-center",
        "gap-[var(--spacing-scale-half)]",
        className
      )}
      {...props}
    >
      {scrollSnaps.map((_, index) => {
        const active = index === selectedIndex
        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-label={`Ir para o slide ${index + 1}`}
            aria-selected={active}
            aria-current={active || undefined}
            onClick={() => scrollTo(index)}
            className={cn(
              "size-[var(--spacing-scale-base)] rounded-full border-0 cursor-pointer",
              "transition-colors [transition-duration:var(--duration-fast)]",
              active
                ? "bg-[var(--interactive)]"
                : "bg-[var(--interactive)] opacity-40 hover:opacity-70",
              "outline-none",
              "focus-visible:outline focus-visible:[outline-style:var(--focus-style)]",
              "focus-visible:[outline-width:var(--focus-width)] focus-visible:[outline-offset:var(--focus-offset)]",
              "focus-visible:[outline-color:var(--focus-color)]"
            )}
          />
        )
      })}
    </div>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
}
