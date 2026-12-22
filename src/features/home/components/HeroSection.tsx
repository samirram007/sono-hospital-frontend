import {
  CalendarCheck,
  Phone,
  UserRound,
} from 'lucide-react'
import { useEffect, useRef } from 'react'

import type { HomeJson } from '@/features/home/data/home'
import DataIcon from '@/components/common/DataIcon'
import { AnimatedNumber } from '@/components/common/AnimatedNumber'
import { AppLink } from '@/components/common/AppLink'

export function HeroSection({
  hero,
  hospitalPhone,
}: {
  hero: HomeJson['hero']
  hospitalPhone: string
}) {
  const visualRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const rippleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const visual = visualRef.current
    const image = imageRef.current
    const ripple = rippleRef.current
    if (!visual || !image) return

    const handleMove = (event: MouseEvent) => {
      const rect = visual.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      const moveX = (x - 0.5) * -35
      const moveY = (y - 0.5) * -25
      const skewX = (x - 0.5) * 3
      const skewY = (y - 0.5) * 2.5
      const scale = 1.08 + Math.abs(x - 0.5) * 0.05 + Math.abs(y - 0.5) * 0.05
      const brightness = 1 + (1 - Math.abs(x - 0.5) * 2) * 0.07
      const saturation = 1.1 + (1 - Math.abs(y - 0.5) * 2) * 0.08
      image.style.transform = `scale(${scale}) translate3d(${moveX}px, ${moveY}px, 0) skew(${skewX}deg, ${skewY}deg)`
      image.style.filter = `brightness(${brightness}) saturate(${saturation})`
      if (ripple) {
        ripple.style.left = `${x * 100}%`
        ripple.style.top = `${y * 100}%`
        ripple.style.transform = 'translate(-50%, -50%) scale(1.2)'
        ripple.style.opacity = '0.5'
        ripple.style.transition = 'transform 0.4s ease-out, opacity 0.3s ease-out'
      }
    }

    const handleLeave = () => {
      image.style.transform = 'scale(1.08) translate3d(0, 0, 0) skew(0deg, 0deg)'
      image.style.filter = 'brightness(1) saturate(1)'
      if (ripple) {
        ripple.style.transform = 'translate(-50%, -50%) scale(0)'
        ripple.style.opacity = '0'
        ripple.style.transition = 'transform 0.3s ease-out, opacity 0.3s ease-out'
      }
    }

    visual.addEventListener('mousemove', handleMove)
    visual.addEventListener('mouseleave', handleLeave)

    return () => {
      visual.removeEventListener('mousemove', handleMove)
      visual.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <section id="hero" className="hero section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="flex flex-wrap -mx-3 items-center">
          <div className="px-3 w-full lg:w-1/2">
            <div className="hero-content">
              <div
                className="trust-badges mb-6"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                {hero.badges.map((badge) => (
                  <div className="badge-item" key={badge.label}>
                    <DataIcon name={badge.icon} />
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>

              <h1 data-aos="fade-right" data-aos-delay="300">
                {hero.heading}
                <span className="highlight">{hero.headingHighlight}</span>
              </h1>

              <p
                className="hero-description"
                data-aos="fade-right"
                data-aos-delay="400"
              >
                {hero.description}
              </p>

              <div
                className="hero-stats mb-6"
                data-aos="fade-right"
                data-aos-delay="500"
              >
                {hero.stats.map((stat) => (
                  <div className="stat-item" key={stat.label}>
                    <h3>
                      <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                    </h3>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </div>

              <div
                className="hero-actions"
                data-aos="fade-right"
                data-aos-delay="600"
              >
                <AppLink
                  to={hero.primaryCta.to as never}
                  className="btn btn-primary"
                >
                  {hero.primaryCta.label}
                </AppLink>
                <AppLink
                  to={hero.secondaryCta.to as never}
                  className="btn btn-outline"
                >
                  <i className="mr-2">
                    <UserRound
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  {hero.secondaryCta.label}
                </AppLink>
              </div>

              <div
                className="emergency-contact"
                data-aos="fade-right"
                data-aos-delay="700"
              >
                <div className="emergency-icon">
                  <i>
                    <Phone
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </div>
                <div className="emergency-info">
                  <small>{hero.emergencyLabel}</small>
                  <strong>{hospitalPhone}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="px-3 w-full lg:w-1/2">
                      <div className="hero-visual"
              ref={visualRef}
              data-aos="fade-left"
              data-aos-delay="400"
            >
              <div
                className="hero-ripple"
                ref={rippleRef}
                style={{
                  left: '50%', top: '50%',
                  transform: 'translate(-50%, -50%) scale(0)',
                  opacity: 0,
                  transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'absolute',
                  width: '120px', height: '120px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(147,197,253,0.15) 40%, transparent 70%)',
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />
              <div className="main-image"
                ref={imageRef}
                style={{
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  willChange: 'transform, filter',
                  perspective: '1000px',
                  transformStyle: 'preserve-3d',
                }}
              >
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="max-w-full h-auto"
                  fetchPriority="high"
                />
                <div className="floating-card appointment-card">
                  <div className="card-icon">
                    <i>
                      <CalendarCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="card-content">
                    <h6>{hero.emergencyCard.title}</h6>
                    <p>{hero.emergencyCard.text}</p>
                    <small>{hero.emergencyCard.note}</small>
                  </div>
                </div>
                <div className="floating-card rating-card">
                  <div className="card-content">
                    <h6>{hero.sinceCard.title}</h6>
                    <small>{hero.sinceCard.text}</small>
                  </div>
                </div>
              </div>
              <div className="background-elements">
                <div className="element element-1"></div>
                <div className="element element-2"></div>
                <div className="element element-3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
