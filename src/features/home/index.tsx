import {
  ArrowRight,
  Award,
  Bone,
  Brain,
  CalendarCheck,
  CircleCheck,
  ClipboardList,
  Clock,
  Droplet,
  HeartPulse,
  Phone,
  ShieldCheck,
  Truck,
  UserRound,
  Users,
} from 'lucide-react'

import { DoctorSearchForm } from '@/features/doctors/components/DoctorSearchForm'
import DataIcon from '@/components/common/DataIcon'
import { AppLink } from '@/components/common/AppLink'
import { AnimatedNumber } from '@/components/common/AnimatedNumber'
import { HomeSearchSection } from '@/features/search/components/HomeSearchSection'
import { doctors, hospitalInfo } from '@/data/hospital'
import { homeData } from '@/features/home/data/home'

export default function HomePage() {
  const { hero, about, featuredDoctors } = homeData
  const homeDoctors = doctors.filter((doctor) =>
    featuredDoctors.includes(doctor.id),
  )

  return (
    <main className="main">
      <section id="hero" className="hero section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3 items-center">
            <div className="px-3 w-full lg:w-1/2">
              <div className="hero-content">
                <div
                  className="trust-badges mb-6"
                  data-aos="fade-right"
                  data-aos-delay="200"
                >
                  {hero.badges.map((badge) => (
                    <div className="badge-item" key={badge.label}>
                      <DataIcon name={badge.icon} />
                      <span>{badge.label}</span>
                    </div>
                  ))}
                </div>

                <h1 data-aos="fade-right" data-aos-delay="300">
                  {hero.heading}
                  <span className="highlight">{hero.headingHighlight}</span>
                </h1>

                <p
                  className="hero-description"
                  data-aos="fade-right"
                  data-aos-delay="400"
                >
                  {hero.description}
                </p>

                <div
                  className="hero-stats mb-6"
                  data-aos="fade-right"
                  data-aos-delay="500"
                >
                  {hero.stats.map((stat) => (
                    <div className="stat-item" key={stat.label}>
                      <h3>
                        <AnimatedNumber
                          value={stat.value}
                          suffix={stat.suffix}
                        />
                      </h3>
                      <p>{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div
                  className="hero-actions"
                  data-aos="fade-right"
                  data-aos-delay="600"
                >
                  <AppLink
                    to={hero.primaryCta.to as never}
                    className="btn btn-primary"
                  >
                    {hero.primaryCta.label}
                  </AppLink>
                  <AppLink
                    to={hero.secondaryCta.to as never}
                    className="btn btn-outline"
                  >
                    <i className="mr-2">
                      <UserRound
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    {hero.secondaryCta.label}
                  </AppLink>
                </div>

                <div
                  className="emergency-contact"
                  data-aos="fade-right"
                  data-aos-delay="700"
                >
                  <div className="emergency-icon">
                    <i>
                      <Phone
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <div className="emergency-info">
                    <small>{hero.emergencyLabel}</small>
                    <strong>{hospitalInfo.phone}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-3 w-full lg:w-1/2">
              <div
                className="hero-visual"
                data-aos="fade-left"
                data-aos-delay="400"
              >
                <div className="main-image">
                  <img
                    src={hero.image}
                    alt={hero.imageAlt}
                    className="max-w-full h-auto"
                    fetchPriority="high"
                  />
                  <div className="floating-card appointment-card">
                    <div className="card-icon">
                      <i>
                        <CalendarCheck
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </div>
                    <div className="card-content">
                      <h6>{hero.emergencyCard.title}</h6>
                      <p>{hero.emergencyCard.text}</p>
                      <small>{hero.emergencyCard.note}</small>
                    </div>
                  </div>
                  <div className="floating-card rating-card">
                    <div className="card-content">
                      <h6>{hero.sinceCard.title}</h6>
                      <small>{hero.sinceCard.text}</small>
                    </div>
                  </div>
                </div>
                <div className="background-elements">
                  <div className="element element-1"></div>
                  <div className="element element-2"></div>
                  <div className="element element-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeSearchSection />

      <section id="home-about" className="home-about section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3 items-center home-about-grid">
            <div
              className="px-3 w-full lg:w-1/2 mb-12 lg:mb-0"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <div className="about-content">
                <h2 className="section-heading">{about.heading}</h2>
                <p className="lead-text">{about.lead}</p>

                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}

                <div className="stats-grid">
                  {about.stats.map((stat) => (
                    <div className="stat-item" key={stat.label}>
                      <div className="stat-number">
                        <AnimatedNumber value={stat.value} duration={1000} />
                      </div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="cta-section">
                  <AppLink to={about.cta.to as never} className="btn-primary">
                    {about.cta.label}
                  </AppLink>
                </div>
              </div>
            </div>

            <div
              className="px-3 w-full lg:w-1/2"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              <div className="about-visual">
                <div className="main-image">
                  <img
                    src={about.image}
                    alt={about.imageAlt}
                    className="max-w-full h-auto"
                    loading="lazy"
                  />
                </div>
                <div className="floating-card">
                  <div className="card-content">
                    <div className="icon">
                      <DataIcon name={about.floatingCard.icon} />
                    </div>
                    <div className="card-text">
                      <h4>{about.floatingCard.title}</h4>
                      <p>{about.floatingCard.text}</p>
                    </div>
                  </div>
                </div>
                <div className="experience-badge">
                  <div className="badge-content">
                    <span className="years">{about.experienceBadge.years}</span>
                    <span className="text">{about.experienceBadge.text}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="featured-departments"
        className="featured-departments section"
      >
        <div className="container section-title" data-aos="fade-up">
          <h2>Our Specialities</h2>
          <p>
            General Medicine, Critical Care, Orthopaedics, ENT, Neurosurgery and
            Dialysis under one roof
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-6">
            <div
              className="px-6 w-full lg:w-1/2"
              data-aos="zoom-in"
              data-aos-delay="100"
            >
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

            <div
              className="px-6 w-full lg:w-1/2"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <div className="specialty-card">
                <div className="specialty-content">
                  <div className="specialty-meta">
                    <span className="specialty-label">
                      24x7 Critical Support
                    </span>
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

            <div
              className="px-6 w-full lg:w-1/3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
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

            <div
              className="px-6 w-full lg:w-1/3"
              data-aos="fade-up"
              data-aos-delay="200"
            >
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

            <div
              className="px-6 w-full lg:w-1/3"
              data-aos="fade-up"
              data-aos-delay="300"
            >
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

          <div
            className="emergency-banner"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div className="flex flex-wrap -mx-3 items-center">
              <div className="px-3 w-full lg:w-2/3">
                <div className="emergency-content">
                  <h3>24x7 Accident &amp; Emergency Services</h3>
                  <p>
                    Our hospital is equipped with modern technology and staffed
                    by senior consultants, surgeons and trained paramedics ready
                    to provide immediate care.
                  </p>
                </div>
              </div>
              <div className="px-3 w-full lg:w-1/3 lg:text-right">
                <a href={hospitalInfo.phoneHref} className="emergency-btn">
                  <i>
                    <Phone
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  Call Emergency: {hospitalInfo.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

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
      </section>

      <section id="find-a-doctor" className="find-a-doctor section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Find A Doctor</h2>
          <p>Experienced specialists you can trust at Sonoscan Hospital</p>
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

      <section
        id="call-to-action"
        className="call-to-action section light-background"
      >
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="hero-content">
            <div className="flex flex-wrap -mx-3 items-center">
              <div className="px-3 w-full lg:w-1/2">
                <div
                  className="content-wrapper"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <h1>Quality Healthcare, Closer to You</h1>
                  <p>
                    For more than 36 years Sonoscan has worked to bring
                    state-of-the-art medical technologies and facilities closer
                    to the people it serves, with accuracy, sincerity and
                    integrity.
                  </p>

                  <div className="cta-wrapper">
                    <AppLink to="/appointment" className="primary-cta">
                      <span>Schedule Consultation</span>
                      <i>
                        <ArrowRight
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </AppLink>
                    <AppLink to="/services" className="secondary-cta">
                      <span>Explore Services</span>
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
              </div>

              <div className="px-3 w-full lg:w-1/2">
                <div
                  className="image-container"
                  data-aos="fade-left"
                  data-aos-delay="300"
                >
                  <img
                    src="/assets/img/health/facilities-9.webp"
                    alt="Sonoscan Hospital"
                    className="max-w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="features-section">
            <div className="flex flex-wrap">
              <div className="w-full lg:w-1/3">
                <div
                  className="feature-block"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="feature-icon">
                    <i>
                      <ShieldCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <h3>Advanced Technology</h3>
                  <p>
                    Anaesthesia workstations, surgical imaging, ventilators,
                    defibrillators and fully automatic high-speed sterilization.
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <div
                  className="feature-block"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="feature-icon">
                    <i>
                      <Clock
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <h3>24/7 Availability</h3>
                  <p>
                    Round-the-clock emergency, pharmacy and diagnostic services,
                    with ambulance and patient care call center support.
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <div
                  className="feature-block"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <div className="feature-icon">
                    <i>
                      <Users
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <h3>Expert Team</h3>
                  <p>
                    A dedicated team of senior consultants, surgeons and trained
                    paramedics serving patients across the Sonoscan network.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-block">
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full lg:w-2/3">
                <div
                  className="contact-content"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <h2>Need Immediate Medical Assistance?</h2>
                  <p>
                    Our accident and emergency services and ambulance service
                    are available around the clock when you need them most.
                  </p>
                </div>
              </div>

              <div className="px-3 w-full lg:w-1/3">
                <div
                  className="contact-actions"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <a href={hospitalInfo.phoneHref} className="emergency-call">
                    <i>
                      <Phone
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>{hospitalInfo.phone}</span>
                  </a>
                  <AppLink to="/contact" className="contact-link">
                    Find Location
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
