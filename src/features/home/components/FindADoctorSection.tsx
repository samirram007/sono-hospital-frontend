import {
  ArrowRight,
  Award,
} from 'lucide-react'

import type { Doctor } from '@/data/hospital'
import { DoctorSearchForm } from '@/features/doctors/components/DoctorSearchForm'
import { AppLink } from '@/components/common/AppLink'

export function FindADoctorSection({
  doctors,
  featuredDoctorIds,
}: {
  doctors: Array<Doctor>
  featuredDoctorIds: Array<string>
}) {
  const homeDoctors = doctors.filter((doctor) =>
    featuredDoctorIds.includes(doctor.id),
  )

  return (
    <section id="find-a-doctor" className="find-a-doctor section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Find A Doctor</h2>
        <p>
          Experienced specialists you can trust at Sonoscan Hospital
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div
          className="flex flex-wrap -mx-3 mb-12"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="px-3 w-full lg:w-2/3 mx-auto text-center">
            <div className="search-section">
              <h3 className="search-title">Find Your Healthcare Provider</h3>
              <p className="search-subtitle">
                Search our panel of consultants and specialists by name or
                speciality
              </p>
              <DoctorSearchForm />
            </div>
          </div>
        </div>

        <div className="doctors-grid" data-aos="fade-up" data-aos-delay="300">
          {homeDoctors.map((doctor, index) => (
            <div
              className="doctor-profile"
              data-aos="zoom-in"
              data-aos-delay={String(100 + index * 100)}
              key={doctor.id}
            >
              <div className="profile-header">
                <div className="doctor-avatar">
                  <img
                    src="/assets/img/logo.webp"
                    alt="Sonoscan Hospital"
                    className="max-w-full h-auto"
                  />
                  <div className="status-indicator available"></div>
                </div>
                <div className="doctor-details">
                  <h4>{doctor.name}</h4>
                  <span className="specialty-tag">{doctor.specialty}</span>
                  <div className="experience-info">
                    <i>
                      <Award
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>{doctor.qualification}</span>
                  </div>
                </div>
              </div>
              <div className="rating-section">
                <span className="rating-score">{doctor.branch}</span>
                <span className="review-count">Sonoscan Hospital</span>
              </div>
              <div className="action-buttons">
                <AppLink to="/doctors" className="btn-secondary">
                  View Details
                </AppLink>
                <AppLink to="/appointment" className="btn-primary">
                  Book Now
                </AppLink>
              </div>
            </div>
          ))}
        </div>

        <div
          className="text-center mt-12"
          data-aos="fade-up"
          data-aos-delay="700"
        >
          <AppLink to="/doctors" className="btn-view-all">
            View All Doctors
            <i>
              <ArrowRight
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
          </AppLink>
        </div>
      </div>
    </section>
  )
}
