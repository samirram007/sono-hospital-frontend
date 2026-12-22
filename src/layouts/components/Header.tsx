import {
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Twitter,
  X,
  Youtube,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'

import DataIcon from '@/components/common/DataIcon'
import { departments, doctors, hospitalInfo } from '@/data/hospital'
import '@/styles/search.css'
import '@/styles/header.css'

const primaryLinksBeforeSpecialities = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Test Booking', to: '/test-booking' },
] as const

const primaryLinksAfterSpecialities = [
  { label: 'Doctors', to: '/doctors' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Career', to: '/career' },
] as const

const specialityDescriptions: Record<string, string> = {
  'general-medicine':
    'OPD consultation, health checks and long-term care for diabetes and blood pressure.',
  icu: '24x7 critical care, life support and close monitoring for serious patients.',
  orthopaedic:
    'Joint replacement, arthroscopy and fracture care for bone and joint problems.',
  ent: 'Complete ear, nose and throat care, from OPD visits to surgery.',
  neurosurgery: 'Brain and spine surgery backed by a dedicated ICU team.',
  dialysis: '20 dialysis machines and about 50 sessions each day.',
}

function getDoctorCount(departmentId: string) {
  return doctors.filter((doctor) => doctor.departmentId === departmentId).length
}

export function Header() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const [mobileOpen, setMobileOpen] = useState(false)
  const [specialitiesOpen, setSpecialitiesOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', mobileOpen)
    return () => document.body.classList.remove('mobile-nav-active')
  }, [mobileOpen])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const closeMobile = () => setMobileOpen(false)
  const isActive = (to: string) => pathname === to

  return (
    <header
      id="header"
      className="header fixed inset-x-0 top-0"
      data-fixed-header
    >
      <div className="topbar flex items-center dark-background">
        <div className="container flex justify-center md:justify-between">
          <div className="contact-info flex items-center">
            <i className="flex items-center">
              <Mail
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <a href={`mailto:${hospitalInfo.email}`}>{hospitalInfo.email}</a>
            </i>
            <i className="flex items-center ml-6">
              <Phone
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span>
                {hospitalInfo.phone} / {hospitalInfo.phoneAlt}
              </span>
            </i>
          </div>
          <div className="social-links   flex items-center gap-3">
            <a
              href="https://facebook.com"
              className="facebook   hover:scale-110 transition-transform duration-200"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i>
                <Facebook
                  className="w-6 h-6"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </i>
            </a>
            <a
              href="https://twitter.com"
              className="twitter hover:scale-110 transition-transform duration-200"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <i>
                <Twitter
                  className="w-6 h-6"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </i>
            </a>
            <a
              href="https://instagram.com"
              className="instagram hover:scale-110 transition-transform duration-200"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <i>
                <Instagram
                  className="w-6 h-6"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </i>
            </a>
            <a
              href="https://linkedin.com"
              className="linkedin hover:scale-110 transition-transform duration-200"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <i>
                <Linkedin
                  className="w-6 h-6"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </i>
            </a>
            <a
              href="https://youtube.com"
              className="youtube hover:scale-110 transition-transform duration-200"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <i>
                <Youtube
                  className="w-6 h-6"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </i>
            </a>
          </div>
        </div>
      </div>

      <div className="branding flex items-center">
        <div className="container relative flex items-center justify-between">
          <Link to="/" className="logo flex items-center" onClick={closeMobile}>
            <h1 className="sitename">
              <img
                src="/assets/img/shpl-logo.png"
                alt={`${hospitalInfo.name} — ${hospitalInfo.tagline}`}
                className="site-title-logo"
                width={153}
                height={57}
              />
            </h1>
          </Link>

          <nav id="navmenu" className="navmenu xl:flex-1">
            <ul className="xl:justify-end">
              {primaryLinksBeforeSpecialities.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={isActive(link.to) ? 'active' : undefined}
                    onClick={closeMobile}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li
                className={`dropdown specialities-dropdown${specialitiesOpen ? ' active' : ''}`}
              >
                <a href="#" onClick={(event) => event.preventDefault()}>
                  <span>Specialities</span>{' '}
                  <i
                    className="toggle-dropdown"
                    role="button"
                    aria-label="Toggle Specialities menu"
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      setSpecialitiesOpen((open) => !open)
                    }}
                  >
                    <ChevronDown
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </a>
                <ul className={specialitiesOpen ? 'dropdown-active' : undefined}>
                  {departments.map((department) => {
                    const doctorCount = getDoctorCount(department.id)
                    return (
                      <li key={department.id}>
                        <Link
                          to="/departments/$departmentId"
                          params={{ departmentId: department.id }}
                          className="speciality-menu-card"
                          onClick={closeMobile}
                        >
                          <span className="speciality-menu-icon-box">
                            <DataIcon
                              name={department.icon}
                              className="speciality-menu-icon"
                            />
                          </span>
                          <span className="speciality-menu-text">
                            <span className="speciality-menu-title">
                              {department.name}
                            </span>
                            <span className="speciality-menu-desc">
                              {specialityDescriptions[department.id] ??
                                department.summary}
                            </span>
                            <span className="speciality-menu-meta">
                              {doctorCount}{' '}
                              {doctorCount === 1 ? 'Doctor' : 'Doctors'} ·
                              View department
                            </span>
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </li>

              {primaryLinksAfterSpecialities.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={isActive(link.to) ? 'active' : undefined}
                    onClick={closeMobile}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  to="/contact"
                  className={isActive('/contact') ? 'active' : undefined}
                  onClick={closeMobile}
                >
                  Contact
                </Link>
              </li>
            </ul>
            <i
              className="mobile-nav-toggle xl:hidden"
              role="button"
              tabIndex={0}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMobileOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setMobileOpen((open) => !open)
                }
              }}
            >
              {mobileOpen ? (
                <X
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              ) : (
                <Menu
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              )}
            </i>
          </nav>
        </div>
      </div>
    </header>
  )
}
