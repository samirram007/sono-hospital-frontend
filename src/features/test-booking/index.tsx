import { CalendarCheck, FlaskConical, House } from 'lucide-react'

import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'
import { TestBookingForm } from '@/features/test-booking/components/TestBookingForm'
import { cities, popularTests } from '@/features/test-booking/data/tests'

export default function TestBookingPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Test Booking"
        current="Test Booking"
        backgroundImage="/assets/img/health/facilities-6.webp"
      />

      <section id="test-booking" className="appointmnet section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3">
            <div className="px-3 w-full lg:w-2/3 lg:mx-auto">
              <div className="booking-wrapper">
                <div
                  className="booking-header text-center"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <h2>Book a Diagnostic Test</h2>
                  <p>
                    Book pathology, radiology and other diagnostic tests at
                    Sonoscan. Choose home collection in {cities.join(', ')}, or
                    visit the laboratory. Our team will call you to confirm the
                    date and the price.
                  </p>
                </div>

                <div
                  className="booking-steps"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="step">
                    <div className="step-icon">
                      <i>
                        <FlaskConical
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </div>
                    <div className="step-content">
                      <h4>Select Your Test</h4>
                      <p>Choose a test or package from the list</p>
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-icon">
                      <i>
                        <CalendarCheck
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </div>
                    <div className="step-content">
                      <h4>Schedule Collection</h4>
                      <p>Pick a date and a time that suits you</p>
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-icon">
                      <i>
                        <House
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </div>
                    <div className="step-content">
                      <h4>Lab Visit or Home</h4>
                      <p>Visit the laboratory or request home collection</p>
                    </div>
                  </div>
                </div>

                <div
                  className="appointment-form"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <TestBookingForm />
                </div>

                <div
                  className="emergency-info"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <p>
                    Popular tests:{' '}
                    {popularTests.map((test) => test.name).join(', ')}.
                  </p>
                  <p>
                    For help with a booking, call{' '}
                    <strong>{hospitalInfo.phone}</strong> or email{' '}
                    <a href={`mailto:${hospitalInfo.email}`}>
                      {hospitalInfo.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
