import { useEffect, useState } from 'react'

import { hospitalInfo } from '@/data/hospital'
import '@/styles/splash.css'

type SplashPhase = 'visible' | 'hiding' | 'hidden'

export function SplashScreen() {
  const [phase, setPhase] = useState<SplashPhase>('visible')

  useEffect(() => {
    document.body.classList.add('splash-active')

    const hideTimer = window.setTimeout(() => setPhase('hiding'), 2100)
    const removeTimer = window.setTimeout(() => setPhase('hidden'), 2650)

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
