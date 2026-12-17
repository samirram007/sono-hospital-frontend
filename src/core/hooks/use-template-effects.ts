import { useEffect } from 'react'

const swiperConfig: Record<string, unknown> = {
  loop: true,
  speed: 600,
  autoplay: { delay: 5000 },
  slidesPerView: 3,
  spaceBetween: 24,
  pagination: {
    el: '.swiper-pagination',
    type: 'bullets',
    clickable: true,
  },
  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 16 },
    768: { slidesPerView: 2, spaceBetween: 24 },
    1200: { slidesPerView: 3, spaceBetween: 24 },
  },
}

let swiperInstances: Array<{ destroy: () => void }> = []
let lightboxInstance: { destroy: () => void } | null = null

export function usePageEffects(pathname: string) {
  useEffect(() => {
    const refreshAos = () => window.AOS?.refreshHard()
    let refreshTimer = 0

    if (window.AOS) {
      window.AOS.init({
        duration: 500,
        easing: 'ease-out',
        once: true,
        mirror: false,
        offset: 40,
      })
      refreshAos()
    }

    // Images change the page height after load. Refresh AOS positions then,
    // so sections do not wait for a second scroll before they reveal.
    const pendingImages = Array.from(document.images).filter(
      (image) => !image.complete,
    )
    pendingImages.forEach((image) =>
      image.addEventListener('load', refreshAos, { once: true }),
    )
    refreshTimer = window.setTimeout(refreshAos, 250)

    if (lightboxInstance) {
      lightboxInstance.destroy()
      lightboxInstance = null
    }
    if (window.GLightbox) {
      lightboxInstance = window.GLightbox({ selector: '.glightbox' })
    }

    swiperInstances.forEach((instance) => instance.destroy())
    swiperInstances = []
    if (window.Swiper) {
      document
        .querySelectorAll<HTMLElement>('.init-swiper')
        .forEach((element) => {
          const instance = new window.Swiper!(element, swiperConfig)
          swiperInstances.push(instance)
        })
    }

    return () => {
      window.clearTimeout(refreshTimer)
      pendingImages.forEach((image) =>
        image.removeEventListener('load', refreshAos),
      )
      if (lightboxInstance) {
        lightboxInstance.destroy()
        lightboxInstance = null
      }
      swiperInstances.forEach((instance) => instance.destroy())
      swiperInstances = []
    }
  }, [pathname])
}

export function useTemplateBehavior() {
  useEffect(() => {
    const toggleScrolled = () => {
      const header = document.querySelector('#header')
      if (!header?.hasAttribute('data-fixed-header')) {
        return
      }
      document.body.classList.toggle('scrolled', window.scrollY > 100)
    }

    const toggleScrollTop = () => {
      document
        .querySelector('.scroll-top')
        ?.classList.toggle('active', window.scrollY > 100)
    }

    const scrollTopButton =
      document.querySelector<HTMLAnchorElement>('.scroll-top')
    const onScrollTopClick = (event: MouseEvent) => {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const onFaqClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      const trigger = target.closest('.faq-header, .faq-toggle')
      if (!trigger) return
      trigger.closest('.faq-item')?.classList.toggle('faq-active')
    }

    document.addEventListener('scroll', toggleScrolled)
    document.addEventListener('scroll', toggleScrollTop)
    document.addEventListener('click', onFaqClick)
    scrollTopButton?.addEventListener('click', onScrollTopClick)
    toggleScrolled()
    toggleScrollTop()

    return () => {
      document.removeEventListener('scroll', toggleScrolled)
      document.removeEventListener('scroll', toggleScrollTop)
      document.removeEventListener('click', onFaqClick)
      scrollTopButton?.removeEventListener('click', onScrollTopClick)
      document.body.classList.remove('scrolled')
    }
  }, [])
}
