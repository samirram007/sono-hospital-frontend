import {
  CalendarCheck,
  Phone,
  UserRound,
} from 'lucide-react'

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
            <div
              className="hero-visual"
              data-aos="fade-left"
              data-aos-delay="400"
            >
              <div className="main-image">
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
