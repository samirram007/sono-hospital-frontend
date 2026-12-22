import { ArrowRight, CalendarCheck, Check, Phone } from 'lucide-react'
import { useParams } from '@tanstack/react-router'

import { AppLink } from '@/components/common/AppLink'
import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { findDepartment, hospitalInfo } from '@/data/hospital'
import NotFoundPage from '@/features/errors'
import '@/styles/department-details.css'

export default function DepartmentDetailsPage() {
  const { departmentId } = useParams({ from: '/departments/$departmentId' })
  const department = findDepartment(departmentId)

  if (!department) return <NotFoundPage />

  return (
    <main className="main">
      <PageTitle
        heading={department.title}
        current={department.name}
        description="Expert Care - Advanced Technology - Trusted Doctors"
        backgroundImage={department.heroImage}
      />

      <section id="department-details" className="department-details section">
        <div className="department-bg-decor" aria-hidden="true">
          <span className="department-bg-orb department-bg-orb-1" />
          <span className="department-bg-orb department-bg-orb-2" />
          <span className="department-bg-orb department-bg-orb-3" />
        </div>
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3">
            <div className="px-3 w-full xl:w-1/2 lg:w-7/12">
              <div
                className="department-hero"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <div className="badge-wrap">
                  <span className="specialty-badge">{department.badge}</span>
                </div>
                <h1 className="department-title">{department.title}</h1>
                <p className="department-intro">{department.intro}</p>

                <div className="key-highlights">
                  {department.highlights.map((highlight) => (
                    <div className="highlight-item" key={highlight.label}>
                      <span className="highlight-number">
                        {highlight.value}
                      </span>
                      <span className="highlight-text">{highlight.label}</span>
                    </div>
                  ))}
                </div>

                <div className="action-group">
                  <AppLink to="/appointment" className="btn-primary">
                    Schedule Consultation
                  </AppLink>
                  <AppLink to="/services" className="btn-secondary">
                    <span>View All Services</span>
                    <i>
                      <ArrowRight
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </AppLink>
                </div>
              </div>
            </div>

            <div className="px-3 w-full xl:w-1/2 lg:w-5/12">
              <div
                className="department-visual"
                data-aos="fade-left"
                data-aos-delay="300"
              >
                <div className="image-container">
                  <img
                    src={department.image}
                    alt={`${department.name} Department`}
                    className="max-w-full h-auto primary-image"
                  />
                  <div
                    className="floating-card"
                    data-aos="zoom-in"
                    data-aos-delay="500"
                  >
                    <div className="card-icon">
                      <DataIcon name={department.icon} size={30} />
                    </div>
                    <div className="card-content">
                      <h4>{department.name}</h4>
                      <p>Sonoscan Hospital, Malda</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="services-overview"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full lg:w-2/3 mx-auto">
                <div className="overview-header">
                  <h3>Our {department.name} Services</h3>
                  <p>{department.summary}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap -mx-3 gap-y-6 services-grid">
              {department.services.map((service, index) => (
                <div
                  className="px-3 w-full lg:w-1/3 md:w-1/2"
                  data-aos="fade-up"
                  data-aos-delay={String(500 + index * 50)}
                  key={service.title}
                >
                  <div className="service-item">
                    <div className="service-icon">
                      <DataIcon name={service.icon} size={26} />
                    </div>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="expert-care-section"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            <div className="flex flex-wrap -mx-3 items-center">
              <div
                className="px-3 w-full lg:w-5/12"
                data-aos="fade-right"
                data-aos-delay="900"
              >
                <div className="expert-image">
                  <img
                    src="/assets/img/health/neurology-4.webp"
                    alt="Sonoscan Hospital specialists"
                    className="max-w-full h-auto"
                  />
                </div>
              </div>

              <div
                className="px-3 w-full lg:w-7/12"
                data-aos="fade-left"
                data-aos-delay="900"
              >
                <div className="expert-content">
                  <h3>Specialist Care at Sonoscan Hospital</h3>
                  <p className="lead">{department.intro}</p>

                  <div className="expertise-list">
                    {department.features.map((feature) => (
                      <div className="expertise-item" key={feature}>
                        <i>
                          <Check
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="contact-info">
                    <div className="contact-item">
                      <i>
                        <Phone
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                      <div>
                        <span className="contact-label">
                          Emergency &amp; Ambulance
                        </span>
                        <span className="contact-value">
                          {hospitalInfo.phone}
                        </span>
                      </div>
                    </div>
                    <div className="contact-item">
                      <i>
                        <CalendarCheck
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                      <div>
                        <span className="contact-label">Appointments</span>
                        <span className="contact-value">
                          Call {hospitalInfo.phone} / {hospitalInfo.phoneAlt}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
