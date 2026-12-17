export {}

type AosOptions = {
  duration?: number
  easing?: string
  once?: boolean
  mirror?: boolean
  offset?: number
}

type SwiperInstance = {
  destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void
}

type LightboxInstance = {
  destroy: () => void
}

declare global {
  interface Window {
    AOS?: {
      init: (options?: AosOptions) => void
      refresh: () => void
      refreshHard: () => void
    }
    GLightbox?: (options: { selector: string }) => LightboxInstance
    PureCounter?: new (options?: Record<string, unknown>) => unknown
    Swiper?: new (
      element: Element,
      config: Record<string, unknown>,
    ) => SwiperInstance
  }
}
