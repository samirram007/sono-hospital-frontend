import {
  ArrowRight,
  CalendarCheck,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react'
import type { RoutePath } from '@/components/common/AppLink'
import { AppLink } from '@/components/common/AppLink'
import { hospitalInfo } from '@/data/hospital'
import '@/styles/footer.css'

type FooterColumn = {
  title: string
  links: Array<{
    label: string
    to: RoutePath
    params?: Record<string, string>
  }>
}

const department = (id: string, label: string) => ({
  label,
  to: '/departments/$departmentId' as RoutePath,
  params: { departmentId: id },
})

const columns: Array<FooterColumn> = [
  {
    title: 'Hospital',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Doctors', to: '/doctors' },
      { label: 'Departments', to: '/departments' },
      { label: 'Services', to: '/services' },
      { label: 'Career', to: '/career' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Specialities',
    links: [
      department('general-medicine', 'General Medicine'),
      department('icu', 'Critical Care & ICU'),
      department('orthopaedic', 'Orthopaedic & Trauma'),
      department('ent', 'ENT Surgery'),
      department('neurosurgery', 'Neurosurgery'),
      department('dialysis', 'Dialysis Care'),
    ],
  },
  {
    title: 'Patient Care',
    links: [
      { label: 'Book Appointment', to: '/appointment' },
      { label: 'Test Booking', to: '/test-booking' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Patient Stories', to: '/testimonials' },
      { label: 'FAQs', to: '/faq' },
      { label: 'Feedback', to: '/feedback' },
    ],
  },
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Search', to: '/search' },
      { label: 'Sitemap', to: '/sitemap' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Cookie Policy', to: '/privacy' },
    ],
  },
]

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
]

export function Footer() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospitalInfo.mapQuery)}`

  return (
    <footer id="footer" className="footer-16 footer site-footer relative">
      <div className="site-footer-decor" aria-hidden="true">
        <span className="site-footer-orb site-footer-orb-1" />
        <span className="site-footer-orb site-footer-orb-2" />
      </div>

      <div className="container">
        <div className="site-footer-cta" data-aos="fade-up">
          <div className="site-footer-cta-text">
            <span className="site-footer-cta-eyebrow">
              {hospitalInfo.name}, Malda
            </span>
            <h2>Your health, our mission — care when you need it.</h2>
            <p>
              Book a consultation, plan a diagnostic test or talk to our team.
              We are here to help you and your family.
            </p>
          </div>
          <div className="site-footer-cta-actions">
            <AppLink
              to="/appointment"
              className="site-footer-btn site-footer-btn-primary"
            >
              <CalendarCheck
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Book Appointment
            </AppLink>
            <AppLink
              to="/contact"
              className="site-footer-btn site-footer-btn-ghost"
            >
              Contact Us
              <ArrowRight
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </AppLink>
          </div>
        </div>

        <div
          className="site-footer-grid"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="site-footer-brand">
            <AppLink to="/" className="site-footer-logo">
              <img
                src="/assets/img/shpl-logo.png"
                alt={`${hospitalInfo.name} — ${hospitalInfo.tagline}`}
                width={153}
                height={57}
              />
            </AppLink>
            <p className="site-footer-about">
              A unit of Sonoscan Healthcare Pvt Ltd, serving Malda and the
              wider region with hospital, multispecialty outdoor and diagnostic
              services Since 2008 — quality healthcare at an affordable cost.
            </p>
            <div className="site-footer-social">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <Icon
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>
          </div>

          {columns.map((column) => (
            <nav
              key={column.title}
              className="site-footer-col"
              aria-label={`${column.title} links`}
            >
              <h3 className="site-footer-col-title">{column.title}</h3>
              <ul className="site-footer-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <AppLink to={link.to} params={link.params}>
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div
          className="site-footer-contact"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <div className="site-footer-contact-card">
            <span className="site-footer-contact-icon" aria-hidden="true">
              <MapPin
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
              />
            </span>
            <div>
              <span className="site-footer-contact-label">Visit Us</span>
              <a href={mapUrl} target="_blank" rel="noreferrer">
                {hospitalInfo.address}
              </a>
            </div>
          </div>

          <div className="site-footer-contact-card">
            <span className="site-footer-contact-icon" aria-hidden="true">
              <Phone
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
              />
            </span>
            <div>
              <span className="site-footer-contact-label">Call Us</span>
              <span className="site-footer-contact-value">
                <a href={hospitalInfo.phoneHref}>{hospitalInfo.phone}</a>{' '}
                /{' '}
                <a href={hospitalInfo.phoneAltHref}>
                  {hospitalInfo.phoneAlt}
                </a>
              </span>
            </div>
          </div>

          <div className="site-footer-contact-card">
            <span className="site-footer-contact-icon" aria-hidden="true">
              <Mail
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
              />
            </span>
            <div>
              <span className="site-footer-contact-label">Email Us</span>
              <a href={`mailto:${hospitalInfo.email}`}>
                {hospitalInfo.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="container">
          <div className="site-footer-bottom-inner">
            <p className="site-footer-copy">
              © <span>{hospitalInfo.name}</span> (SHPL), A Unit of Sonoscan
              Healthcare Pvt Ltd. All rights reserved.
            </p>
            <nav className="site-footer-legal" aria-label="Legal links">
              <AppLink to="/privacy">Privacy Policy</AppLink>
              <AppLink to="/terms">Terms of Service</AppLink>
              <AppLink to="/privacy">Cookie Policy</AppLink>
              <AppLink to="/sitemap">Sitemap</AppLink>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
