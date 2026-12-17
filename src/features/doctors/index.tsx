import { Award, Building2, CalendarCheck, Mail, Phone } from 'lucide-react'
import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'
import { doctors, hospitalInfo } from '@/data/hospital'

export default function DoctorsPage() {
  return (
    <main className="main">
      <PageTitle heading="Our Doctors" current="Doctors" />

      <section id="doctors" className="doctors section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3 gap-y-6">
            {doctors.map((doctor, index) => (
              <div
                className="px-3 w-full lg:w-1/4 md:w-1/2"
                data-aos="fade-up"
                data-aos-delay={String(100 + (index % 4) * 100)}
                key={doctor.id}
              >
                <div className="doctor-card">
                  <div className="doctor-image">
                    <img
                      src="/assets/img/logo.webp"
                      alt="Sonoscan Hospital"
                      className="max-w-full h-auto"
                    />
                    <div className="doctor-overlay">
                      <div className="social-links">
                        <a
                          href={hospitalInfo.phoneHref}
                          aria-label="Call Sonoscan Hospital"
                        >
                          <i>
                            <Phone
                              className="h-[1em] w-[1em]"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </i>
                        </a>
                        <a
                          href={`mailto:${hospitalInfo.email}`}
                          aria-label="Email Sonoscan Hospital"
                        >
                          <i>
                            <Mail
                              className="h-[1em] w-[1em]"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </i>
                        </a>
                        <AppLink
                          to="/appointment"
                          aria-label="Book an appointment"
                        >
                          <i>
                            <CalendarCheck
                              className="h-[1em] w-[1em]"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </i>
                        </AppLink>
                      </div>
                    </div>
                  </div>
                  <div className="doctor-content">
                    <h4>{doctor.name}</h4>
                    <span className="specialty">{doctor.specialty}</span>
                    <p>
                      Consultation in {doctor.specialty.toLowerCase()} at
                      Sonoscan Hospital, {doctor.branch}.
                    </p>
                    <div className="doctor-meta">
                      <div className="experience">
                        <i>
                          <Award
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>{doctor.qualification}</span>
                      </div>
                      <div className="department">
                        <i>
                          <Building2
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <span>{doctor.department}</span>
                      </div>
                    </div>
                    <AppLink to="/appointment" className="btn-appointment">
                      Book Appointment
                    </AppLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
