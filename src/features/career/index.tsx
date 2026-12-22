import { BadgeCheck, Headset, TrendingUp } from 'lucide-react'

import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'
import { CareerForm } from '@/features/career/components/CareerForm'
import { centres, reasonsToJoin } from '@/features/career/data/content'

export default function CareerPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Career"
        current="Career"
        backgroundImage="/assets/img/health/staff-10.webp"
      />

      <section id="career" className="contact section">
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
                      <BadgeCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Why Join Us</h3>
                    <ul>
                      {reasonsToJoin.map((reason) => (
                        <li key={reason}>{reason}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className="contact-info-item"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="info-icon">
                    <i>
                      <TrendingUp
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="info-content">
                    <h3>Our Centres</h3>
                    <p>{centres.join(', ')}</p>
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
                    <h3>Need Help?</h3>
                    <p>
                      Send your CV to{' '}
                      <a href={`mailto:${hospitalInfo.email}`}>
                        {hospitalInfo.email}
                      </a>{' '}
                      or call{' '}
                      <a href={hospitalInfo.phoneHref}>{hospitalInfo.phone}</a>.
                    </p>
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
                <h2>Application Form</h2>
                <p className="mb-6">
                  Tell us about yourself and the post you are applying for. Our
                  HR team will contact you if your profile matches a current
                  opening.
                </p>

                <CareerForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
