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

import { departments, hospitalInfo } from '@/data/hospital'
import '@/styles/search.css'

const morePages = [
  { label: 'Departments', to: '/departments' },
  { label: 'Career', to: '/career' },
  { label: 'Appointment', to: '/appointment' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Terms', to: '/terms' },
  { label: 'Privacy', to: '/privacy' },
  { label: '404', to: '/404' },
] as const

const primaryLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Test Booking', to: '/test-booking' },
  { label: 'Services', to: '/services' },
  { label: 'Doctors', to: '/doctors' },
] as const

type DropdownKey = 'more' | 'specialities' | 'departments'

export function Header() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdowns, setOpenDropdowns] = useState<
    Record<DropdownKey, boolean>
  >({
    more: false,
    specialities: false,
    departments: false,
  })

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', mobileOpen)
    return () => document.body.classList.remove('mobile-nav-active')
  }, [mobileOpen])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdowns((current) => ({ ...current, [key]: !current[key] }))
  }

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
          <div className="social-links hidden md:flex items-center gap-3">
            <a
              href="https://facebook.com"
              className="facebook hover:scale-110 transition-transform duration-200"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i className="text-accent">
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
              <i className="text-accent">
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
              <i className="text-accent">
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
              <i className="text-accent">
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
              <i className="text-accent">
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
            <h1 className="sitename">{hospitalInfo.name}</h1>
          </Link>

          <nav id="navmenu" className="navmenu xl:flex-1">
            <ul className="xl:justify-end">
              {primaryLinks.map((link) => (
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
                className={`dropdown${openDropdowns.specialities ? ' active' : ''}`}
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
                      toggleDropdown('specialities')
                    }}
                  >
                    <ChevronDown
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </a>
                <ul
                  className={
                    openDropdowns.specialities ? 'dropdown-active' : undefined
                  }
                >
                  <li
                    className={`dropdown${openDropdowns.departments ? ' active' : ''}`}
                  >
                    <a href="#" onClick={(event) => event.preventDefault()}>
                      <span>Departments</span>{' '}
                      <i
                        className="toggle-dropdown"
                        role="button"
                        aria-label="Toggle Departments menu"
                        onClick={(event) => {
                          event.preventDefault()
                          event.stopPropagation()
                          toggleDropdown('departments')
                        }}
                      >
                        <ChevronDown
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </a>
                    <ul
                      className={
                        openDropdowns.departments
                          ? 'dropdown-active'
                          : undefined
                      }
                    >
                      {departments.map((department) => (
                        <li key={department.id}>
                          <Link
                            to="/departments/$departmentId"
                            params={{ departmentId: department.id }}
                            onClick={closeMobile}
                          >
                            {department.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                  <li>
                    <Link to="/departments" onClick={closeMobile}>
                      All Departments
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" onClick={closeMobile}>
                      All Services
                    </Link>
                  </li>
                  <li>
                    <Link to="/doctors" onClick={closeMobile}>
                      Our Doctors
                    </Link>
                  </li>
                  <li>
                    <Link to="/appointment" onClick={closeMobile}>
                      Book Appointment
                    </Link>
                  </li>
                </ul>
              </li>

              <li className={`dropdown${openDropdowns.more ? ' active' : ''}`}>
                <a href="#" onClick={(event) => event.preventDefault()}>
                  <span>Hospital</span>{' '}
                  <i
                    className="toggle-dropdown"
                    role="button"
                    aria-label="Toggle Hospital menu"
                    onClick={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                      toggleDropdown('more')
                    }}
                  >
                    <ChevronDown
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </a>
                <ul
                  className={openDropdowns.more ? 'dropdown-active' : undefined}
                >
                  {morePages.map((page) => (
                    <li key={page.to}>
                      <Link
                        to={page.to}
                        className={isActive(page.to) ? 'active' : undefined}
                        onClick={closeMobile}
                      >
                        {page.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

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
