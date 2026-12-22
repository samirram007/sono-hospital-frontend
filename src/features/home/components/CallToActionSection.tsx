import { ArrowRight, Clock, Phone, ShieldCheck, Users } from 'lucide-react'

import type { HospitalInfo } from '@/data/hospital'
import { AppLink } from '@/components/common/AppLink'

export function CallToActionSection({
  hospitalInfo,
}: {
  hospitalInfo: HospitalInfo
}) {
  return (
    <section
      id="call-to-action"
      className="call-to-action section light-background"
    >
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="hero-content">
          <div className="flex flex-wrap -mx-3 items-center">
            <div className="px-3 w-full lg:w-1/2">
              <div
                className="content-wrapper"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h1>Quality Healthcare, Closer to You</h1>
                <p>
                  For more than 36 years Sonoscan has worked to bring
                  state-of-the-art medical technologies and facilities closer to
                  the people it serves, with accuracy, sincerity and integrity.
                </p>
                <span className="hidden">
                  <div className=" cta-wrapper">
                    <AppLink to="/appointment" className="primary-cta">
                      <span>Schedule Consultation</span>
                      <i>
                        <ArrowRight
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </AppLink>
                    <AppLink to="/services" className="secondary-cta">
                      <span>Explore Services</span>
                      <i>
                        <ArrowRight
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </AppLink>
                  </div>
                </span>
              </div>
            </div>

            <div className="px-3 w-full lg:w-1/2">
              <div
                className="image-container"
                data-aos="fade-left"
                data-aos-delay="300"
              >
                <img
                  src="/assets/img/health/facilities-9.webp"
                  alt="Sonoscan Hospital"
                  className="max-w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="features-section">
            <div className="flex flex-wrap">
              <div className="w-full lg:w-1/3">
                <div
                  className="feature-block"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="feature-icon">
                    <i>
                      <ShieldCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <h3>Advanced Technology</h3>
                  <p>
                    Anaesthesia workstations, surgical imaging, ventilators,
                    defibrillators and fully automatic high-speed sterilization.
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <div
                  className="feature-block"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="feature-icon">
                    <i>
                      <Clock
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <h3>24/7 Availability</h3>
                  <p>
                    Round-the-clock emergency, pharmacy and diagnostic services,
                    with ambulance and patient care call center support.
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <div
                  className="feature-block"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <div className="feature-icon">
                    <i>
                      <Users
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <h3>Expert Team</h3>
                  <p>
                    A dedicated team of senior consultants, surgeons and trained
                    paramedics serving patients across the Sonoscan network.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-block">
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full lg:w-2/3">
                <div
                  className="contact-content"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <h2>Need Immediate Medical Assistance?</h2>
                  <p>
                    Our accident and emergency services and ambulance service
                    are available around the clock when you need them most.
                  </p>
                </div>
              </div>

              <div className="px-3 w-full lg:w-1/3">
                <div
                  className="contact-actions"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <a href={hospitalInfo.phoneHref} className="emergency-call">
                    <i>
                      <Phone
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>{hospitalInfo.phone}</span>
                  </a>
                  <AppLink to="/contact" className="contact-link">
                    Find Location
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
