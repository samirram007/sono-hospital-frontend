import {
  ArrowRight,
  Bone,
  Brain,
  CircleCheck,
  ClipboardList,
  Droplet,
  HeartPulse,
} from 'lucide-react'

import { AppLink } from '@/components/common/AppLink'

export function FeaturedDepartmentsSection() {
  return (
    <section id="featured-departments" className="featured-departments section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Specialities</h2>
        <p>
          General Medicine, Critical Care, Orthopaedics, ENT, Neurosurgery and
          Dialysis under one roof
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="flex flex-wrap -mx-6">
          <div className="px-6 w-full lg:w-1/2" data-aos="zoom-in" data-aos-delay="100">
            <div className="specialty-card">
              <div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">Multispecialty OPD</span>
                </div>
                <h3>General Medicine</h3>
                <p>
                  Multi-disciplinary outpatient consultation services with
                  experienced physicians and specialists, supported by
                  hospital and diagnostic facilities.
                </p>
                <div className="specialty-features">
                  <span>
                    <i>
                      <CircleCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    General OPD
                  </span>
                  <span>
                    <i>
                      <CircleCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    Chronic Disease Care
                  </span>
                </div>
                <AppLink
                  to="/departments/$departmentId"
                  params={{ departmentId: 'general-medicine' }}
                  className="specialty-link"
                >
                  Explore General Medicine{' '}
                  <i>
                    <ArrowRight
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </AppLink>
              </div>
              <div className="specialty-visual">
                <img
                  src="/assets/img/health/consultation-4.webp"
                  alt="General Medicine"
                  className="max-w-full h-auto"
                />
                <div className="visual-overlay">
                  <i>
                    <ClipboardList
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 w-full lg:w-1/2" data-aos="zoom-in" data-aos-delay="200">
            <div className="specialty-card">
              <div className="specialty-content">
                <div className="specialty-meta">
                  <span className="specialty-label">24x7 Critical Support</span>
                </div>
                <h3>Critical Care &amp; ICU</h3>
                <p>
                  Life support, trauma support and continuous monitoring for
                  critically ill and post-operative patients, with a
                  multidisciplinary critical care team.
                </p>
                <div className="specialty-features">
                  <span>
                    <i>
                      <CircleCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    HDU Facilities
                  </span>
                  <span>
                    <i>
                      <CircleCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    Round-the-Clock Supervision
                  </span>
                </div>
                <AppLink
                  to="/departments/$departmentId"
                  params={{ departmentId: 'icu' }}
                  className="specialty-link"
                >
                  Explore Critical Care{' '}
                  <i>
                    <ArrowRight
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </AppLink>
              </div>
              <div className="specialty-visual">
                <img
                  src="/assets/img/health/emergency-1.webp"
                  alt="Critical Care and ICU"
                  className="max-w-full h-auto"
                />
                <div className="visual-overlay">
                  <i>
                    <HeartPulse
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 w-full lg:w-1/3" data-aos="fade-up" data-aos-delay="100">
            <div className="department-highlight">
              <div className="highlight-icon">
                <Bone size={32} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h4>Orthopaedic &amp; Trauma</h4>
              <p>
                Restorative orthopaedic surgery with a focus on joint
                replacement, arthroscopy and complex trauma management.
              </p>
              <ul className="highlight-list">
                <li>Knee &amp; Hip Replacement</li>
                <li>Arthroscopy</li>
                <li>Spine Care</li>
              </ul>
              <AppLink
                to="/departments/$departmentId"
                params={{ departmentId: 'orthopaedic' }}
                className="highlight-cta"
              >
                Learn More
              </AppLink>
            </div>
          </div>

          <div className="px-6 w-full lg:w-1/3" data-aos="fade-up" data-aos-delay="200">
            <div className="department-highlight">
              <div className="highlight-icon">
                <Brain size={32} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h4>Neurosurgery</h4>
              <p>
                Advanced surgical care for brain, spine and nervous system
                disorders, supported by dedicated ICU and critical care
                facilities.
              </p>
              <ul className="highlight-list">
                <li>Brain &amp; Spine Surgery</li>
                <li>Neurotrauma Care</li>
                <li>Neurocritical Care</li>
              </ul>
              <AppLink
                to="/departments/$departmentId"
                params={{ departmentId: 'neurosurgery' }}
                className="highlight-cta"
              >
                Learn More
              </AppLink>
            </div>
          </div>

          <div className="px-6 w-full lg:w-1/3" data-aos="fade-up" data-aos-delay="300">
            <div className="department-highlight">
              <div className="highlight-icon">
                <Droplet size={32} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h4>Dialysis Care</h4>
              <p>
                A modern dialysis unit with 20 machines, a dedicated
                seropositive facility and around 50 sessions per day.
              </p>
              <ul className="highlight-list">
                <li>Haemodialysis</li>
                <li>Seropositive Facility</li>
                <li>Infection Control</li>
              </ul>
              <AppLink
                to="/departments/$departmentId"
                params={{ departmentId: 'dialysis' }}
                className="highlight-cta"
              >
                Learn More
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
