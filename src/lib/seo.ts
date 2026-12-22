import { hospitalInfo } from '@/data/hospital'

export const SITE_URL = 'https://sonoscanhospital.com'

export const SITE_NAME = 'Sonoscan Hospital, Malda'

export const SITE_IMAGE = `${SITE_URL}/assets/img/logo.webp`

export type PageMeta = {
  title: string
  description: string
  path: string
}

/** Title, description and canonical path for every static page. */
export const pageMeta = {
  home: {
    title: 'Sonoscan Hospital, Malda | Your Health, Our Mission',
    description:
      'Sonoscan Hospital (SHPL), Malda. Multispecialty hospital with outdoor and diagnostic services, 24x7 emergency care, orthopaedics, neurosurgery, ENT, ICU and dialysis Since 2008.',
    path: '/',
  },
  about: {
    title: 'About Sonoscan Hospital, Malda',
    description:
      'Learn about Sonoscan Hospital: a unit of Sonoscan Healthcare Pvt Ltd, serving Malda and North Bengal with hospital, outdoor and diagnostic care Since 2008.',
    path: '/about',
  },
  departments: {
    title: 'Departments | Sonoscan Hospital, Malda',
    description:
      'Explore the departments at Sonoscan Hospital: general medicine, critical care, orthopaedics, ENT, neurosurgery and dialysis.',
    path: '/departments',
  },
  services: {
    title: 'Services | Sonoscan Hospital, Malda',
    description:
      'Hospital, outdoor and diagnostic services at Sonoscan Hospital, Malda: 24x7 emergency care, ambulance, pharmacy, laboratory and imaging.',
    path: '/services',
  },
  doctors: {
    title: 'Our Doctors | Sonoscan Hospital, Malda',
    description:
      'Browse consultants and specialists at Sonoscan Hospital, Malda by department, with OPD days and timings.',
    path: '/doctors',
  },
  testBooking: {
    title: 'Test Booking | Sonoscan Hospital, Malda',
    description:
      'Book pathology, radiology and diagnostic tests at Sonoscan. Home sample collection in Malda, Kolkata, Balurghat and Gangarampur.',
    path: '/test-booking',
  },
  career: {
    title: 'Career | Sonoscan Hospital, Malda',
    description:
      'Work with Sonoscan Hospital and Sonoscan Healthcare. See why people join us and submit your application for Kolkata, Malda, Balurghat or Gangarampur.',
    path: '/career',
  },
  appointment: {
    title: 'Book an Appointment | Sonoscan Hospital, Malda',
    description:
      'Request an appointment with a Sonoscan Hospital consultant in Malda. Choose a department, doctor and preferred date.',
    path: '/appointment',
  },
  testimonials: {
    title: 'Patient Stories | Sonoscan Hospital, Malda',
    description:
      'Read what patients and families say about their care at Sonoscan Hospital, Malda.',
    path: '/testimonials',
  },
  faq: {
    title: 'Frequently Asked Questions | Sonoscan Hospital, Malda',
    description:
      'Answers about appointments, emergency care, insurance, visiting hours and diagnostic services at Sonoscan Hospital, Malda.',
    path: '/faq',
  },
  gallery: {
    title: 'Gallery | Sonoscan Hospital, Malda',
    description:
      'Photos of the wards, operation theatres, diagnostic units and facilities at Sonoscan Hospital, Malda.',
    path: '/gallery',
  },
  terms: {
    title: 'Terms & Conditions | Sonoscan Hospital, Malda',
    description:
      'The terms and conditions for using the Sonoscan Hospital website and services.',
    path: '/terms',
  },
  privacy: {
    title: 'Privacy Policy | Sonoscan Hospital, Malda',
    description:
      'How Sonoscan Hospital collects, uses and protects the personal information you share with us.',
    path: '/privacy',
  },
  contact: {
    title: 'Contact Us | Sonoscan Hospital, Malda',
    description:
      'Contact Sonoscan Hospital, Malda and our centres in Kolkata, Balurghat, Gangarampur and Park Clinic Kolkata. Phone, email, location and enquiry form.',
    path: '/contact',
  },
  feedback: {
    title: 'Feedback | Sonoscan Hospital, Malda',
    description:
      'Share feedback about your experience at Sonoscan Hospital, Malda. Tell us what went well or how we can improve patient care.',
    path: '/feedback',
  },
  search: {
    title: 'Search | Sonoscan Hospital, Malda',
    description:
      'Search doctors, departments, services and answers across the Sonoscan Hospital website.',
    path: '/search',
  },
  notFound: {
    title: 'Page Not Found | Sonoscan Hospital, Malda',
    description:
      'The page you are looking for is not available on the Sonoscan Hospital website.',
    path: '/404',
  },
} satisfies Record<string, PageMeta>

/** SEO tags for a static page. Pass `noindex` for pages search engines should skip. */
export function pageHead(meta: PageMeta, options: { noindex?: boolean } = {}) {
  const url = `${SITE_URL}${meta.path}`

  return {
    meta: [
      { title: meta.title },
      { name: 'description', content: meta.description },
      {
        name: 'robots',
        content: options.noindex ? 'noindex, follow' : 'index, follow',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:title', content: meta.title },
      { property: 'og:description', content: meta.description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: SITE_IMAGE },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: meta.title },
      { name: 'twitter:description', content: meta.description },
      { name: 'twitter:image', content: SITE_IMAGE },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

/** SEO tags for a detail page whose title and text come from the page data. */
export function detailsHead({
  name,
  description,
  path,
  parent,
}: {
  name: string
  description: string
  path: string
  parent: string
}) {
  return pageHead({
    title: `${name} | ${parent} | ${SITE_NAME}`,
    description,
    path,
  })
}

/** Structured data that tells search engines this site is a medical clinic. */
export function clinicJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: hospitalInfo.name || SITE_NAME,
    legalName: hospitalInfo.legalName,
    slogan: hospitalInfo.tagline,
    url: SITE_URL,
    logo: SITE_IMAGE,
    image: SITE_IMAGE,
    email: hospitalInfo.email,
    telephone: hospitalInfo.phone,
    foundingDate: String(hospitalInfo.since),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'BG Road, Mokdumpur',
      addressLocality: 'Malda',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
    },
  }
}
