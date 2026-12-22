import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  Headset,
  MapPin,
} from 'lucide-react'

import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'
import { CareerForm } from '@/features/career/components/CareerForm'
import { centres, reasonsToJoin } from '@/features/career/data/content'
import '@/styles/career.css'

export default function CareerPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Career"
        current="Career"
        backgroundImage="/assets/img/health/staff-10.webp"
      />

      <section id="career" className="contact career-page section">
        <div className="career-page-decor" aria-hidden="true">
          <span className="career-page-orb career-page-orb-1" />
          <span className="career-page-orb career-page-orb-2" />
        </div>

        <div className="container">
          <div className="career-page-header" data-aos="fade-up">
            <span className="career-page-eyebrow">Careers at Sonoscan</span>
            <h2>Grow your career with a team that cares</h2>
            <p>
              Join Sonoscan Hospital and Sonoscan Healthcare. We look for
              people who value skill, compassion and teamwork.
            </p>
          </div>

          <div className="flex flex-wrap -mx-3 gap-y-6 items-start">
            <div className="px-3 w-full lg:w-5/12">
              <div className="career-info-stack">
                <div
                  className="career-info-card"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="career-info-icon" aria-hidden="true">
                    <BadgeCheck
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                    />
                  </div>
                  <h3>Why Join Us</h3>
                  <ul className="career-reasons">
                    {reasonsToJoin.map((reason) => (
                      <li key={reason}>
                        <span className="career-reason-check" aria-hidden="true">
                          <Check
                            className="h-[1em] w-[1em]"
                            strokeWidth={2.2}
                          />
                        </span>
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="career-info-card career-info-card--centres"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="career-info-head">
                    <div className="career-info-icon" aria-hidden="true">
                      <MapPin
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                      />
                    </div>
                    <div>
                      <h3>Our Centres</h3>
                      <p>Work with us at one of these locations.</p>
                    </div>
                  </div>
                  <div className="career-centre-chips">
                    {centres.map((centre) => (
                      <span key={centre}>{centre}</span>
                    ))}
                  </div>
                </div>

                <div
                  className="career-info-card career-info-card--help"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="career-info-icon" aria-hidden="true">
                    <Headset
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                    />
                  </div>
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

            <div className="px-3 w-full lg:w-7/12">
              <div
                className="contact-form-card career-form-card"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <span className="career-form-eyebrow">
                  <BriefcaseBusiness
                    className="h-[1em] w-[1em]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  Join our team
                </span>
                <h2>Application Form</h2>
                <p className="mb-6">
                  Tell us about yourself and the post you are applying for. Our
                  HR team will contact you if your profile matches a current
                  opening.
                </p>

                <CareerForm />

                <div className="career-form-foot">
                  <a href={`mailto:${hospitalInfo.email}`}>
                    Email your CV
                    <ArrowUpRight
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
