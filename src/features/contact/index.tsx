import { Headset, Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '@/features/contact/components/ContactForm'
import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'

export default function ContactPage() {
  return (
    <main className="main">
      <PageTitle heading="Contact" current="Contact" />

      <section id="contact" className="contact section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-6">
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
              </div>
            </div>

            <div className="px-6 w-full lg:w-7/12">
              <div
                className="contact-form-card"
                data-aos="fade-up"
                data-aos-delay="200"
              >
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

        <div
          className="container-fluid map-container"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="map-overlay"></div>
          <iframe
            src={`https://www.google.com/maps?q=${encodeURIComponent(hospitalInfo.mapQuery)}&output=embed`}
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sonoscan Hospital location in Malda"
          ></iframe>
        </div>
      </section>
    </main>
  )
}
