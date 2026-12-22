import { ArrowRight, Check } from 'lucide-react'
import { Link } from '@tanstack/react-router'

import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { services } from '@/data/hospital'

export default function ServicesPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Services"
        current="Services"
        backgroundImage="/assets/img/health/surgery-2.webp"
      />

      <section id="services" className="services section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3 gap-y-6">
            {services.map((service, index) => (
              <div
                className="px-3 w-full lg:w-1/3 md:w-1/2"
                data-aos="fade-up"
                data-aos-delay={String(200 + index * 50)}
                key={service.id}
              >
                <div className="service-item">
                  <div className="service-image">
                    <img
                      src={service.image}
                      alt={`${service.name} Services`}
                      className="max-w-full h-auto"
                    />
                    <div className="service-overlay">
                      <DataIcon name={service.icon} />
                    </div>
                  </div>
                  <div className="service-content">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <div className="service-features">
                      {service.features.map((feature) => (
                        <span className="feature-item" key={feature}>
                          <i>
                            <Check
                              className="h-[1em] w-[1em]"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </i>{' '}
                          {feature}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: service.id }}
                      className="service-btn"
                    >
                      <span>Learn More</span>
                      <i>
                        <ArrowRight
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
