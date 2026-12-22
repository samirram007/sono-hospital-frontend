import {
  Building2,
  ChevronRight,
  FileText,
  HelpCircle,
  LayoutGrid,
  Stethoscope,
} from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'
import { departments, services } from '@/data/hospital'
import '@/styles/sitemap.css'

const mainPages = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Departments', to: '/departments' },
  { label: 'Services', to: '/services' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Test Booking', to: '/test-booking' },
  { label: 'Book Appointment', to: '/appointment' },
  { label: 'Career', to: '/career' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Patient Stories', to: '/testimonials' },
  { label: 'FAQs', to: '/faq' },
  { label: 'Feedback', to: '/feedback' },
  { label: 'Contact Us', to: '/contact' },
] as const

const helpPages = [
  { label: 'Search the site', to: '/search' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
] as const

function SitemapCard({
  id,
  title,
  description,
  icon,
  children,
}: {
  id: string
  title: string
  description: string
  icon: ReactNode
  children: ReactNode
}) {
  return (
    <section className="sitemap-card" aria-labelledby={id}>
      <div className="sitemap-card-header">
        <span className="sitemap-card-icon" aria-hidden="true">
          {icon}
        </span>
        <div>
          <h2 id={id}>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </section>
  )
}

export default function SitemapPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Sitemap"
        current="Sitemap"
        description="All pages of the Sonoscan Hospital website in one place. Choose a page to open it."
        backgroundImage="/assets/img/health/facilities-9.webp"
      />

      <section id="sitemap" className="sitemap-page section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="sitemap-grid">
            <SitemapCard
              id="sitemap-main"
              title="Main Pages"
              description="Hospital information, patient services and contact pages."
              icon={
                <LayoutGrid
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                />
              }
            >
              <ul className="sitemap-links sitemap-links--two">
                {mainPages.map((page) => (
                  <li key={page.to}>
                    <AppLink to={page.to}>
                      <ChevronRight
                        className="h-[1em] w-[1em]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{page.label}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </SitemapCard>

            <SitemapCard
              id="sitemap-departments"
              title="Departments"
              description="Specialities and care units at the hospital."
              icon={
                <Building2
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                />
              }
            >
              <ul className="sitemap-links">
                {departments.map((department) => (
                  <li key={department.id}>
                    <Link
                      to="/departments/$departmentId"
                      params={{ departmentId: department.id }}
                    >
                      <ChevronRight
                        className="h-[1em] w-[1em]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{department.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </SitemapCard>

            <SitemapCard
              id="sitemap-services"
              title="Services"
              description="Treatments and support services for patients."
              icon={
                <Stethoscope
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                />
              }
            >
              <ul className="sitemap-links">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: service.id }}
                    >
                      <ChevronRight
                        className="h-[1em] w-[1em]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{service.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </SitemapCard>

            <SitemapCard
              id="sitemap-help"
              title="Help & Legal"
              description="Policies, search and the XML sitemap for search engines."
              icon={
                <HelpCircle
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                />
              }
            >
              <ul className="sitemap-links">
                {helpPages.map((page) => (
                  <li key={page.to}>
                    <AppLink to={page.to}>
                      <ChevronRight
                        className="h-[1em] w-[1em]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{page.label}</span>
                    </AppLink>
                  </li>
                ))}
                <li>
                  <a href="/sitemap.xml" target="_blank" rel="noreferrer">
                    <FileText
                      className="h-[1em] w-[1em]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>XML Sitemap</span>
                  </a>
                </li>
              </ul>
            </SitemapCard>
          </div>
        </div>
      </section>
    </main>
  )
}
