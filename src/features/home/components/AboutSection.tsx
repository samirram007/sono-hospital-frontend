import type { HomeJson } from '@/features/home/data/home'
import DataIcon from '@/components/common/DataIcon'
import { AnimatedNumber } from '@/components/common/AnimatedNumber'
import { AppLink } from '@/components/common/AppLink'

export function AboutSection({
  about,
}: {
  about: HomeJson['about']
}) {
  return (
    <section id="home-about" className="home-about section">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="flex flex-wrap -mx-3 items-center home-about-grid">
          <div
            className="px-3 w-full lg:w-1/2 mb-12 lg:mb-0"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <div className="about-content">
              <h2 className="section-heading">{about.heading}</h2>
              <p className="lead-text">{about.lead}</p>

              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}

              <div className="stats-grid">
                {about.stats.map((stat) => (
                  <div className="stat-item" key={stat.label}>
                    <div className="stat-number">
                      <AnimatedNumber value={stat.value} duration={1000} />
                    </div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="cta-section">
                <AppLink to={about.cta.to as never} className="btn-primary">
                  {about.cta.label}
                </AppLink>
              </div>
            </div>
          </div>

          <div
            className="px-3 w-full lg:w-1/2"
            data-aos="fade-left"
            data-aos-delay="300"
          >
            <div className="about-visual">
              <div className="main-image">
                <img
                  src={about.image}
                  alt={about.imageAlt}
                  className="max-w-full h-auto"
                  loading="lazy"
                />
              </div>
              <div className="floating-card">
                <div className="card-content">
                  <div className="icon">
                    <DataIcon name={about.floatingCard.icon} />
                  </div>
                  <div className="card-text">
                    <h4>{about.floatingCard.title}</h4>
                    <p>{about.floatingCard.text}</p>
                  </div>
                </div>
              </div>
              <div className="experience-badge">
                <div className="badge-content">
                  <span className="years">{about.experienceBadge.years}</span>
                  <span className="text">{about.experienceBadge.text}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
