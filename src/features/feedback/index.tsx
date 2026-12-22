import { Headset, Hospital, MessageSquare } from 'lucide-react'

import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'
import { FeedbackForm } from '@/features/feedback/components/FeedbackForm'
import '@/styles/feedback.css'

export default function FeedbackPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Feedback"
        current="Feedback"
        description="Share your experience with Sonoscan Hospital. Your feedback helps us improve patient care."
        backgroundImage="/assets/img/health/pediatrics-3.webp"
      />

      <section id="feedback" className="contact feedback-page section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-6">
            <div className="px-6 w-full lg:w-4/12">
              <div className="contact-info-wrapper feedback-info">
                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="100"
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
                    <h3>Your Voice Matters</h3>
                    <p>
                      Tell us what went well or what we can do better. Every
                      response helps our patient care team improve services.
                    </p>
                  </div>
                </div>

                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="200"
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
                    <h3>Need Urgent Help?</h3>
                    <p>
                      For medical emergencies, call{' '}
                      <a href={hospitalInfo.phoneHref}>
                        {hospitalInfo.phone}
                      </a>{' '}
                      /{' '}
                      <a href={hospitalInfo.phoneAltHref}>
                        {hospitalInfo.phoneAlt}
                      </a>
                      .
                    </p>
                    <p>
                      Email{' '}
                      <a href={`mailto:${hospitalInfo.email}`}>
                        {hospitalInfo.email}
                      </a>
                      .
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
                      <Hospital
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Our Centres</h3>
                    <p>
                      We serve patients from Malda, Kolkata, Balurghat,
                      Gangarampur and Park Clinic, Kolkata.
                    </p>
                    <AppLink to="/contact" className="feedback-contact-link">
                      View all centre details
                    </AppLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 w-full lg:w-8/12">
              <div
                className="contact-form-card feedback-form-card"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h2>Share Your Feedback</h2>
                <p>
                  Your feedback helps us improve care at Sonoscan Hospital.
                  Fields marked * are required.
                </p>

                <FeedbackForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
