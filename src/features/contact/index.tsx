import {
  ArrowRight,
  Building2,
  Globe,
  Headset,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react'

import type { Centre } from '@/data/hospital'
import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'
import { centres, hospitalInfo, otherUnits } from '@/data/hospital'
import { ContactForm } from '@/features/contact/components/ContactForm'
import '@/styles/contact.css'

function phoneHref(phone: string) {
  return `tel:+91${phone.replace(/\D/g, '')}`
}

function PhoneLinks({ phones = [] }: { phones?: Array<string> }) {
  return (
    <>
      {phones.map((phone, index) => (

        <span key={phone}>
          {index > 0 && ' / '}
          <a href={phoneHref(phone)}>{phone}</a>
        </span>
      ))}
    </>
  )
}

function CentreCard({ centre }: { centre: Centre }) {
  const directionsQuery = encodeURIComponent(`${centre.name}, ${centre.address}`)

  return (
    <article className="centre-card">
      <div className="centre-card-header">
        <div className="centre-icon">
          <i>
            <Building2
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
        </div>
        <div>
          <h3>{centre.name}</h3>
          {centre.type && <span className="centre-type">{centre.type}</span>}
        </div>
      </div>

      <ul className="centre-details">
        <li>
          <i>
            <MapPin
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
          <span>{centre.address}</span>
        </li>
        <li>
          <i>
            <Phone
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
          <span>
            <PhoneLinks phones={centre.phones} />
          </span>
        </li>
        {centre.email && (
          <li>
            <i>
              <Mail
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
            <a href={`mailto:${centre.email}`}>{centre.email}</a>
          </li>
        )}
        {centre.website && (
          <li>
            <i>
              <Globe
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
            <a href={centre.website} target="_blank" rel="noreferrer">
              Visit website
            </a>
          </li>
        )}
      </ul>

      {centre.note && <p className="centre-note">{centre.note}</p>}

      <a
        className="centre-directions"
        href={`https://www.google.com/maps/search/?api=1&query=${directionsQuery}`}
        target="_blank"
        rel="noreferrer"
      >
        Get directions
      </a>
    </article>
  )
}

export default function ContactPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Contact"
        current="Contact"
        backgroundImage="/assets/img/health/facilities-9.webp"
      />

      <section id="contact" className="contact contact-page section">
        <div className="contact-page-decor" aria-hidden="true">
          <span className="contact-page-orb contact-page-orb-1" />
          <span className="contact-page-orb contact-page-orb-2" />
        </div>
        <div className="container">
          <div className="contact-page-header" data-aos="fade-up">
            <span className="contact-page-eyebrow">Get in touch</span>
            <h2>How can we help you today?</h2>
            <p>
              Call us, send a message or visit the hospital. Our team is ready
              to help with appointments, reports and patient care.
            </p>
          </div>
          <div className="flex flex-wrap -mx-6 gap-y-8">
            <div className="px-6 w-full lg:w-5/12">
              <div className="contact-info-wrapper">
                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="info-icon">
                    <i>
                      <MapPin
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Our Address</h3>
                    <p>{hospitalInfo.address}</p>
                  </div>
                </div>

                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="info-icon">
                    <i>
                      <Mail
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Email Address</h3>
                    <p>
                      <a href={`mailto:${hospitalInfo.email}`}>
                        {hospitalInfo.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="250"
                >
                  <div className="info-icon">
                    <i>
                      <Phone
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Phone Number</h3>
                    <p>
                      <a href={hospitalInfo.phoneHref}>{hospitalInfo.phone}</a>{' '}
                      /{' '}
                      <a href={hospitalInfo.phoneAltHref}>
                        {hospitalInfo.phoneAlt}
                      </a>
                    </p>
                  </div>
                </div>

                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="info-icon">
                    <i>
                      <Headset
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Hospital Services</h3>
                    <p>24x7 Accident &amp; Emergency Services</p>
                    <p>24x7 Ambulance &amp; Patient Care Call Center</p>
                  </div>
                </div>

                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="350"
                >
                  <div className="info-icon">
                    <i>
                      <MessageSquare
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Share Your Feedback</h3>
                    <p>
                      Tell us about your experience so we can improve patient
                      care.
                    </p>
                    <AppLink to="/feedback" className="contact-feedback-link">
                      Go to Feedback
                      <ArrowRight
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </AppLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 w-full lg:w-7/12">
              <div
                className="contact-form-card"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <span className="contact-form-eyebrow">Send a message</span>
                <h2>Send us a Message</h2>
                <p className="mb-6">
                  Have questions about our departments, doctors or services?
                  Reach out to us and our team will get back to you shortly.
                </p>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div
            className="contact-map-card"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <div className="contact-map-header">
              <div>
                <span className="contact-map-eyebrow">Find us in Malda</span>
                <h3>Sonoscan Hospital</h3>
                <p>{hospitalInfo.address}</p>
              </div>
              <a
                className="contact-map-btn"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospitalInfo.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                Get Directions
                <ArrowRight
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
            </div>
            <div className="contact-map-frame">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(hospitalInfo.mapQuery)}&output=embed`}
                width="100%"
                height="440"
                style={{ border: 0 }}
                allowFullScreen
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sonoscan Hospital location in Malda"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <section id="centres" className="contact-centres section">
        <div className="container">
          <div className="section-title" data-aos="fade-up">
            <span className="contact-page-eyebrow">Our Network</span>
            <h2>Our Other Centres</h2>
            <p>
              Sonoscan hospital, diagnostic and outdoor facilities across West
              Bengal
            </p>
          </div>

          <div
            className="flex flex-wrap -mx-3 gap-y-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
            {centres?.length > 0 ? (
              centres.map((centre, index) => (
                <div
                  className="px-3 w-full md:w-1/2 lg:w-1/3"
                  data-aos="fade-up"
                  data-aos-delay={String(100 + (index % 3) * 100)}
                  key={centre.id}
                >
                  <CentreCard centre={centre} />
                </div>
              ))
            ) : (
              <div className="px-3 w-full text-center py-12">
                <p className="text-muted">
                  No centre details available at the moment. Please contact the
                  hospital directly.
                </p>
              </div>
            )}
          </div>

            {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
            {otherUnits?.length > 0 && (
            <div
              className="other-units"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <h3>Other Units &amp; Collection Centres</h3>
              <div className="flex flex-wrap -mx-3 gap-y-4">
                {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
                {otherUnits?.map((unit, index) => (
                  <div
                    className="px-3 w-full md:w-1/2 lg:w-1/3"
                    data-aos="fade-up"
                    data-aos-delay={String(100 + (index % 3) * 75)}
                    key={unit.id}
                  >
                    <article className="unit-card">
                      <h4>{unit.name}</h4>
                      <p>
                        <i>
                          <MapPin
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>{unit.address}</span>
                      </p>
                      <p>
                        <i>
                          <Phone
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>
                          <PhoneLinks phones={unit.phones} />
                        </span>
                      </p>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
