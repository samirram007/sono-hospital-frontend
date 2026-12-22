import { useEffect, useRef } from 'react'

import { AppLink } from './AppLink'
import '@/styles/page-title.css'

const DEFAULT_DESCRIPTION =
  'Sonoscan Hospital (SHPL), Malda — quality healthcare at an affordable cost, with hospital, multispecialty outdoor and diagnostic services Since 2008.'

type PageTitleProps = {
  heading: string
  current: string
  description?: string
  backgroundImage?: string
}

export function PageTitle({
  heading,
  current,
  description = DEFAULT_DESCRIPTION,
  backgroundImage,
}: PageTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const rippleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!backgroundImage) return
    const container = containerRef.current
    const media = mediaRef.current
    const ripple = rippleRef.current
    if (!container || !media) return

    const handleMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      const moveX = (x - 0.5) * -40
      const moveY = (y - 0.5) * -28
      const skewX = (x - 0.5) * 3
      const skewY = (y - 0.5) * 2.5
      const scale = 1.12 + Math.abs(x - 0.5) * 0.04 + Math.abs(y - 0.5) * 0.04
      media.style.transform = `scale(${scale}) translate3d(${moveX}px, ${moveY}px, 0) skew(${skewX}deg, ${skewY}deg)`
      const brightness = 1 + (1 - Math.abs(x - 0.5) * 2) * 0.08
      const saturation = 1.1 + (1 - Math.abs(y - 0.5) * 2) * 0.1
      media.style.filter = `brightness(${brightness}) saturate(${saturation})`
      if (ripple) {
        ripple.style.left = `${x * 100}%`
        ripple.style.top = `${y * 100}%`
        ripple.style.transform = 'translate(-50%, -50%) scale(1)'
        ripple.style.opacity = '0.8'
        ripple.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease-out'
      }
    }

    const handleLeave = () => {
      media.style.transform = 'scale(1.1) translate3d(0, 0, 0) skew(0deg, 0deg)'
      media.style.filter = 'brightness(1) saturate(1)'
      if (ripple) {
        ripple.style.transform = 'translate(-50%, -50%) scale(0)'
        ripple.style.opacity = '0'
      }
    }

    container.addEventListener('mousemove', handleMove)
    container.addEventListener('mouseleave', handleLeave)

    return () => {
      container.removeEventListener('mousemove', handleMove)
      container.removeEventListener('mouseleave', handleLeave)
    }
  }, [backgroundImage])

  return (
    <div
      ref={containerRef}
      className={`page-title${backgroundImage ? ' page-title-bg' : ''}`}
    >
      {backgroundImage && (
        <div
          ref={mediaRef}
          className="page-title-bg-media"
          style={{ backgroundImage: `url(${backgroundImage})` }}
          aria-hidden="true"
        />
      )}
      {backgroundImage && (
        <div
          ref={rippleRef}
          className="page-title-ripple"
          aria-hidden="true"
        />
      )}
      <div className="heading">
        <div className="container">
          <div className="flex flex-wrap -mx-3 text-center">
            <div className="px-3 w-full lg:w-2/3 lg:mx-auto">
              <h1 className="heading-title">{heading}</h1>
              <p className="mb-0">{description}</p>
            </div>
          </div>
        </div>
      </div>
      <nav className="breadcrumbs">
        <div className="container">
          <ol>
            <li>
              <AppLink to="/">Home</AppLink>
            </li>
            <li className="current">{current}</li>
          </ol>
        </div>
      </nav>
    </div>
  )
}
