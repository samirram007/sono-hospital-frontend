import {
  Award,
  CalendarCheck,
  FileText,
  HeartPulse,
  History,
  Phone,
  ShieldPlus,
} from 'lucide-react'
import { useParams } from '@tanstack/react-router'

import { AppLink } from '@/components/common/AppLink'
import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { findService, getDepartment, hospitalInfo } from '@/data/hospital'
import NotFoundPage from '@/features/errors'

export default function ServiceDetailsPage() {
  const { serviceId } = useParams({ from: '/services/$serviceId' })
  const service = findService(serviceId)

  if (!service) return <NotFoundPage />

  const department = getDepartment(service.departmentId)

  return (
    <main className="main">
      <PageTitle
        heading="Service Details"
        current={service.name}
        backgroundImage={department.heroImage}
      />

      <section id="service-details-2" className="service-details-2 section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3">
            <div
              className="px-3 w-full lg:w-2/3 lg:mx-auto text-center mb-12"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <div className="service-header">
                <div className="service-category">
                  <span>{department.name}</span>
                </div>
                <h2>{service.name} at Sonoscan Hospital</h2>
                <p className="lead">{service.description}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 gap-y-6 items-center">
            <div
              className="px-3 w-full lg:w-5/12"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <div className="service-details">
                {department.services.slice(0, 3).map((item) => (
                  <div className="detail-item" key={item.title}>
                    <div className="icon-wrapper">
                      <DataIcon name={item.icon} />
                    </div>
                    <div className="content">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="px-3 w-full lg:w-7/12"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              <div className="service-visual">
                <img
                  src={service.image}
                  alt={`${service.name} Services`}
                  className="max-w-full h-auto"
                />
                <div className="visual-overlay">
                  <div className="stats-card">
                    <div className="stat">
                      <span className="number">24/7</span>
                      <span className="label">Emergency Care</span>
                    </div>
                    <div className="stat">
                      <span className="number">2008</span>
                      <span className="label">Serving Since</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 gap-y-6 mt-12">
            <div
              className="px-3 w-full"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="service-overview">
                <div className="flex flex-wrap -mx-3 items-center">
                  <div className="px-3 w-full lg:w-1/2">
                    <h3>Why Choose Sonoscan Hospital</h3>
                    <p>{department.summary}</p>

                    <div className="features-grid">
                      <div className="feature">
                        <i>
                          <Award
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>Experienced Specialists</span>
                      </div>
                      <div className="feature">
                        <i>
                          <History
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>24x7 Emergency Support</span>
                      </div>
                      <div className="feature">
                        <i>
                          <ShieldPlus
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>Modern Medical Technology</span>
                      </div>
                      <div className="feature">
                        <i>
                          <HeartPulse
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>Patient-Centered Care</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-3 w-full lg:w-1/2">
                    <div className="treatment-areas">
                      <h4>Services Under This Department</h4>
                      <div className="condition-tags">
                        {department.services.map((item) => (
                          <span className="tag" key={item.title}>
                            {item.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 gap-y-6 mt-12">
            <div
              className="px-3 w-full lg:w-1/3"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
              <div className="action-card primary">
                <div className="card-header">
                  <i>
                    <CalendarCheck
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  <h4>Schedule Consultation</h4>
                </div>
                <p>Book a consultation with the {department.name} team</p>
                <div className="card-footer">
                  <AppLink to="/appointment" className="btn-action">
                    Book Now
                  </AppLink>
                  <span className="availability">Call for available slots</span>
                </div>
              </div>
            </div>

            <div
              className="px-3 w-full lg:w-1/3"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <div className="action-card secondary">
                <div className="card-header">
                  <i>
                    <Phone
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  <h4>Emergency Consultation</h4>
                </div>
                <p>24x7 accident, emergency and ambulance support</p>
                <div className="card-footer">
                  <a href={hospitalInfo.phoneHref} className="btn-action">
                    Call Now
                  </a>
                  <span className="availability">{hospitalInfo.phone}</span>
                </div>
              </div>
            </div>

            <div
              className="px-3 w-full lg:w-1/3"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <div className="action-card tertiary">
                <div className="card-header">
                  <i>
                    <FileText
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  <h4>Need More Information?</h4>
                </div>
                <p>
                  Speak with our team about this service and your care options
                </p>
                <div className="card-footer">
                  <AppLink to="/contact" className="btn-action">
                    Contact Us
                  </AppLink>
                  <span className="availability">{hospitalInfo.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
