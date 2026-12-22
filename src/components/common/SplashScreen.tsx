import { useEffect, useState } from 'react'

import { hospitalInfo } from '@/data/hospital'
import '@/styles/splash.css'

type SplashPhase = 'visible' | 'hiding' | 'hidden'

export function SplashScreen() {
  const [phase, setPhase] = useState<SplashPhase>('visible')

  useEffect(() => {
    document.body.classList.add('splash-active')

    const hideTimer = window.setTimeout(() => setPhase('hiding'), 3000)
    const removeTimer = window.setTimeout(() => setPhase('hidden'), 3500)

    return () => {
      document.body.classList.remove('splash-active')
      window.clearTimeout(hideTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  useEffect(() => {
    if (phase === 'hidden') return
    document.body.classList.add('splash-active')
    return () => document.body.classList.remove('splash-active')
  }, [phase])

  useEffect(() => {
    const scene = document.querySelector('.splash-scene')
    if (!scene) return
    const count = 12
    const bubbles = document.createElement('div')
    bubbles.className = 'splash-bubbles'
    bubbles.setAttribute('role', 'presentation')
    bubbles.setAttribute('aria-hidden', 'true')
    for (let i = 0; i < count; i++) {
      const bubble = document.createElement('div')
      bubble.className = 'bubble'
      const size = Math.random() * 90 + 50
      const left = Math.random() * 100
      const top = Math.random() * 100
      const duration = Math.random() * 12 + 8
      const delay = Math.random() * 6
      const opacity = Math.random() * 0.2 + 0.08
      bubble.style.width = `${size}px`
      bubble.style.height = `${size}px`
      bubble.style.left = `${left}%`
      bubble.style.top = `${top}%`
      bubble.style.opacity = `${opacity}`
      bubble.style.animation = `bubble-float ${duration}s ease-in-out infinite ${delay}s`
      bubble.style.cursor = 'pointer'
      bubble.style.pointerEvents = 'auto'
      bubble.addEventListener('click', () => {
        bubble.classList.add('burst')
        setTimeout(() => bubble.remove(), 300)
      })
      bubble.addEventListener('touchstart', (e) => {
        e.preventDefault()
        bubble.classList.add('burst')
        setTimeout(() => bubble.remove(), 300)
      })
      bubble.addEventListener('mousemove', () => {
        if (bubble.classList.contains('burst')) return
        bubble.classList.add('burst')
        setTimeout(() => bubble.remove(), 300)
      })
      bubbles.appendChild(bubble)
    }
    scene.appendChild(bubbles)
    return () => bubbles.remove()
  }, [phase])

  if (phase === 'hidden') return null

  return (
    <div
      className={`splash-screen${phase === 'hiding' ? ' is-hiding' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`${hospitalInfo.name} — ${hospitalInfo.tagline}`}
    >
      <div className="splash-scene" aria-hidden="true">
        <span className="splash-grid" />
        <span className="splash-orb splash-orb-1" />
        <span className="splash-orb splash-orb-2" />
        <span className="splash-orb splash-orb-3" />
        <div className="splash-bubbles" aria-hidden="true" />
      </div>

      <div className="splash-content">
        <div className="splash-logo-wrap">
          <span className="splash-logo-glow" aria-hidden="true" />
          <span className="splash-ring splash-ring-1" aria-hidden="true" />
          <span className="splash-ring splash-ring-2" aria-hidden="true" />
          <span className="splash-ring splash-ring-3" aria-hidden="true" />
          <div className="splash-logo">
            <img
              src="/assets/img/shpl-logo.png"
              alt={`${hospitalInfo.name} logo`}
              width={153}
              height={57}
            />
          </div>
        </div>

        <p className="splash-tagline">{hospitalInfo.tagline}</p>
        <p className="splash-subtitle">
          <span>{hospitalInfo.name}, Malda</span>
          <i aria-hidden="true" />
          <span>Since {hospitalInfo.since}</span>
        </p>

        <div className="splash-loader" aria-hidden="true">
          <span className="splash-loader-bar" />
        </div>
      </div>

      <p className="splash-footnote">
        Multispecialty Hospital · 24x7 Emergency Care
      </p>
    </div>
  )
}
