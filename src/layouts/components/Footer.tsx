import { Mail, MapPin, Phone } from 'lucide-react'
import type { RoutePath } from '@/components/common/AppLink'
import { AppLink } from '@/components/common/AppLink'
import { hospitalInfo } from '@/data/hospital'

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
      { label: 'Career', to: '/career' },
      { label: 'Gallery', to: '/gallery' },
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
    ],
  },
  {
    title: 'Patient Care',
    links: [
      { label: 'Services', to: '/services' },
      { label: 'Test Booking', to: '/test-booking' },
      { label: 'Book Appointment', to: '/appointment' },
      { label: 'FAQs', to: '/faq' },
      { label: 'Patient Stories', to: '/testimonials' },
      department('dialysis', 'Dialysis Care'),
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Find a Doctor', to: '/doctors' },
      { label: 'Feedback', to: '/feedback' },
      { label: 'Emergency Contact', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Search', to: '/search' },
    ],
  },
]

export function Footer() {
  return (
    <footer id="footer" className="footer-16 footer relative">
      <div className="container">
        <div className="footer-main" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3 items-start">
            <div className="px-3 w-full lg:w-5/12">
              <div className="brand-section">
                <AppLink to="/" className="logo flex items-center mb-6">
                  <span className="sitename">{hospitalInfo.name}</span>
                </AppLink>
                <p className="brand-description">
                  A unit of Sonoscan Healthcare Pvt Ltd, serving Malda and the
                  wider region with hospital, multispecialty outdoor and
                  diagnostic services Since 2008 — quality healthcare at an
                  affordable cost.
                </p>

                <div className="contact-info mt-12">
                  <div className="contact-item">
                    <i>
                      <MapPin
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>{hospitalInfo.address}</span>
                  </div>
                  <div className="contact-item">
                    <i>
                      <Phone
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>
                      <a href={hospitalInfo.phoneHref}>{hospitalInfo.phone}</a>{' '}
                      /{' '}
                      <a href={hospitalInfo.phoneAltHref}>
                        {hospitalInfo.phoneAlt}
                      </a>
                    </span>
                  </div>
                  <div className="contact-item">
                    <i>
                      <Mail
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>
                      <a href={`mailto:${hospitalInfo.email}`}>
                        {hospitalInfo.email}
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-3 w-full lg:w-7/12">
              <div className="footer-nav-wrapper">
                <div className="flex flex-wrap -mx-3">
                  {columns.map((column) => (
                    <div key={column.title} className="px-3 w-1/2 lg:w-1/4">
                      <div className="nav-column">
                        <h6>{column.title}</h6>
                        <nav className="footer-nav">
                          {column.links.map((link) => (
                            <AppLink
                              key={link.label}
                              to={link.to}
                              params={link.params}
                            >
                              {link.label}
                            </AppLink>
                          ))}
                        </nav>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div
            className="bottom-content"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="flex flex-wrap -mx-3 items-center">
              <div className="px-3 w-full lg:w-1/2">
                <div className="copyright">
                  <p>
                    © <span className="sitename">{hospitalInfo.name}</span>{' '}
                    (SHPL), A Unit of Sonoscan Healthcare Pvt Ltd. All rights
                    reserved.
                  </p>
                </div>
              </div>

              <div className="px-3 w-full lg:w-1/2">
                <div className="legal-links">
                  <AppLink to="/privacy">Privacy Policy</AppLink>
                  <AppLink to="/terms">Terms of Service</AppLink>
                  <AppLink to="/privacy">Cookie Policy</AppLink>
                  <AppLink to="/sitemap">Sitemap</AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
