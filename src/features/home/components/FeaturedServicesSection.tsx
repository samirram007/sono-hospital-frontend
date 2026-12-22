import {
  Droplet,
  HeartPulse,
  Phone,
  Truck,
} from 'lucide-react'

import { AppLink } from '@/components/common/AppLink'

export function FeaturedServicesSection() {
  return (
    <section id="featured-services" className="featured-services section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Facilities</h2>
        <p>
          Round-the-clock patient care, emergency, ambulance and dialysis
          services
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="flex flex-wrap">
          <div
            className="w-full lg:w-2/3"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <div className="featured-service-main">
              <div className="service-image-wrapper">
                <img
                  src="/assets/img/health/facilities-6.webp"
                  alt="Sonoscan Hospital patient care"
                  className="max-w-full h-auto"
                  loading="lazy"
                />
                <div className="service-overlay">
                  <div className="service-badge">
                    <i>
                      <HeartPulse
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>Patient Care</span>
                  </div>
                </div>
              </div>
              <div className="service-details">
                <h2>Hospital, Outdoor &amp; Diagnostic Services</h2>
                <p>
                  Sonoscan Hospital combines hospital care with multispecialty
                  outdoor and diagnostic services, bringing state-of-the-art
                  medical technology closer to the community it serves.
                </p>
                <AppLink to="/services" className="main-cta">
                  Explore Our Services
                </AppLink>
              </div>
            </div>
          </div>

          <div
            className="w-full lg:w-1/3"
            data-aos="fade-left"
            data-aos-delay="300"
          >
            <div className="services-sidebar">
              <div
                className="service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="service-icon-wrapper">
                  <i>
                    <Truck
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </div>
                <div className="service-info">
                  <h4>24x7 Ambulance</h4>
                  <p>
                    Ambulance services available around the clock for accident
                    and emergency cases.
                  </p>
                  <AppLink to="/services" className="service-link">
                    Learn More
                  </AppLink>
                </div>
              </div>

              <div
                className="service-item"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <div className="service-icon-wrapper">
                  <i>
                    <Phone
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </div>
                <div className="service-info">
                  <h4>Patient Care Call Center</h4>
                  <p>
                    A 24x7 call center to help patients with appointments and
                    hospital enquiries.
                  </p>
                  <AppLink to="/contact" className="service-link">
                    Learn More
                  </AppLink>
                </div>
              </div>

              <div
                className="service-item"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <div className="service-icon-wrapper">
                  <i>
                    <Droplet
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </div>
                <div className="service-info">
                  <h4>Dialysis</h4>
                  <p>
                    Advanced dialysis facilities with 20 machines and around
                    50 sessions per day.
                  </p>
                  <AppLink to="/services" className="service-link">
                    Learn More
                  </AppLink>
                </div>
              </div>
            </div>
          </div>

          <div
            className="specialties-grid"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="flex flex-wrap -mx-3 items-center">
              <div className="px-3 w-full lg:w-1/4 md:w-1/2">
                <div className="specialty-card">
                  <div className="specialty-image">
                    <img
                      src="/assets/img/health/consultation-4.webp"
                      alt="General Medicine"
                      className="max-w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <div className="specialty-content">
                    <h5>General Medicine</h5>
                    <span>Outpatient &amp; chronic care</span>
                  </div>
                </div>
              </div>

              <div className="px-3 w-full lg:w-1/4 md:w-1/2">
                <div className="specialty-card">
                  <div className="specialty-image">
                    <img
                      src="/assets/img/health/emergency-2.webp"
                      alt="Emergency Care"
                      className="max-w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <div className="specialty-content">
                    <h5>Emergency Care</h5>
                    <span>24x7 accident &amp; emergency</span>
                  </div>
                </div>
              </div>

              <div className="px-3 w-full lg:w-1/4 md:w-1/2">
                <div className="specialty-card">
                  <div className="specialty-image">
                    <img
                      src="/assets/img/health/neurology-3.webp"
                      alt="Neurosurgery"
                      className="max-w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <div className="specialty-content">
                    <h5>Neurosurgery</h5>
                    <span>Brain &amp; spine surgery</span>
                  </div>
                </div>
              </div>

              <div className="px-3 w-full lg:w-1/4 md:w-1/2">
                <div className="specialty-card">
                  <div className="specialty-image">
                    <img
                      src="/assets/img/health/facilities-9.webp"
                      alt="Advanced Technology"
                      className="max-w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <div className="specialty-content">
                    <h5>Advanced Technology</h5>
                    <span>Modern medical equipment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
