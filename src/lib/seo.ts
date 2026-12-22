import { departments, hospitalInfo, services } from '@/data/hospital'

export const SITE_URL = 'https://sonoscanhospital.com'

export const SITE_NAME = 'Sonoscan Hospital, Malda'

export const SITE_LOCALE = 'en_IN'

export const SITE_LANGUAGE = 'en-IN'

export const CLINIC_ID = `${SITE_URL}/#clinic`

export const WEBSITE_ID = `${SITE_URL}/#website`

export const LOGO_IMAGE = `${SITE_URL}/assets/img/shpl-logo.png`

export const DEFAULT_IMAGE = '/assets/img/departments/hero-general-medicine.jpg'

export const SITE_IMAGE = absoluteUrl(DEFAULT_IMAGE)

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export type PageSchemaType =
  | 'WebPage'
  | 'AboutPage'
  | 'CollectionPage'
  | 'ContactPage'
  | 'MedicalWebPage'
  | 'SearchResultsPage'

export type PageMeta = {
  title: string
  description: string
  path: string
  keywords?: string
  image?: string
  imageAlt?: string
  schemaType?: PageSchemaType
}

/** Title, description, image and canonical path for every static page. */
export const pageMeta = {
  home: {
    title: 'Sonoscan Hospital, Malda | Your Health, Our Mission',
    description:
      'Sonoscan Hospital (SHPL), Malda. Multispecialty hospital with outdoor and diagnostic services, 24x7 emergency care, orthopaedics, neurosurgery, ENT, ICU and dialysis Since 2008.',
    path: '/',
    keywords:
      'Sonoscan Hospital Malda, multispecialty hospital Malda, 24x7 emergency care Malda, ICU Malda, dialysis Malda, neurosurgeon Malda, orthopaedic hospital Malda',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageAlt: 'Doctor consulting a patient at Sonoscan Hospital, Malda',
    schemaType: 'WebPage',
  },
  about: {
    title: 'About Sonoscan Hospital, Malda',
    description:
      'Learn about Sonoscan Hospital: a unit of Sonoscan Healthcare Pvt Ltd, serving Malda and North Bengal with hospital, outdoor and diagnostic care Since 2008.',
    path: '/about',
    keywords:
      'about Sonoscan Hospital, Sonoscan Healthcare, hospital in Malda, healthcare North Bengal, Sonoscan history',
    image: '/assets/img/health/facilities-9.webp',
    imageAlt: 'Reception area at Sonoscan Hospital, Malda',
    schemaType: 'AboutPage',
  },
  departments: {
    title: 'Departments | Sonoscan Hospital, Malda',
    description:
      'Explore the departments at Sonoscan Hospital: general medicine, critical care, orthopaedics, ENT, neurosurgery and dialysis.',
    path: '/departments',
    keywords:
      'Sonoscan departments, general medicine Malda, critical care ICU Malda, orthopaedics Malda, ENT surgery Malda, neurosurgery Malda, dialysis Malda',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageAlt: 'Doctor with a patient at Sonoscan Hospital, Malda',
    schemaType: 'CollectionPage',
  },
  services: {
    title: 'Services | Sonoscan Hospital, Malda',
    description:
      'Hospital, outdoor and diagnostic services at Sonoscan Hospital, Malda: 24x7 emergency care, ambulance, pharmacy, laboratory and imaging.',
    path: '/services',
    keywords:
      'hospital services Malda, diagnostic services Malda, 24x7 ambulance Malda, pharmacy Malda, laboratory Malda, imaging Malda',
    image: '/assets/img/health/surgery-2.webp',
    imageAlt: 'Surgical team in an operation theatre at Sonoscan Hospital',
    schemaType: 'CollectionPage',
  },
  doctors: {
    title: 'Our Doctors | Sonoscan Hospital, Malda',
    description:
      'Browse consultants and specialists at Sonoscan Hospital, Malda by department, with OPD days and timings.',
    path: '/doctors',
    keywords:
      'doctors in Malda, Sonoscan doctors, OPD doctors Malda, specialists Malda, consultant doctors North Bengal',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageAlt: 'Doctor consulting a patient at Sonoscan Hospital, Malda',
    schemaType: 'CollectionPage',
  },
  testBooking: {
    title: 'OPD Doctor Schedule & Booking | Sonoscan Hospital, Malda',
    description:
      'View OPD doctor schedules at Sonoscan Hospital, Malda. Check timings by date and department, request a callback or book an advance consultation slot.',
    path: '/test-booking',
    keywords:
      'OPD doctor schedule Malda, doctor appointment Malda, OPD booking Malda, doctor callback Malda, Sonoscan OPD timings',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageAlt: 'Doctor consulting a patient at Sonoscan Hospital, Malda',
    schemaType: 'WebPage',
  },
  career: {
    title: 'Career | Sonoscan Hospital, Malda',
    description:
      'Work with Sonoscan Hospital and Sonoscan Healthcare. See why people join us and submit your application for Kolkata, Malda, Balurghat or Gangarampur.',
    path: '/career',
    keywords:
      'career Sonoscan Hospital, jobs in Malda hospital, hospital jobs West Bengal, Sonoscan Healthcare careers',
    image: '/assets/img/health/staff-10.webp',
    imageAlt: 'Nurse at Sonoscan Hospital',
    schemaType: 'WebPage',
  },
  appointment: {
    title: 'Book an Appointment | Sonoscan Hospital, Malda',
    description:
      'Request an appointment with a Sonoscan Hospital consultant in Malda. Choose a department, doctor and preferred date.',
    path: '/appointment',
    keywords:
      'book doctor appointment Malda, Sonoscan appointment, consultant appointment Malda, OPD booking Malda',
    image: '/assets/img/health/consultation-4.webp',
    imageAlt: 'Doctor explaining a treatment plan during a consultation',
    schemaType: 'WebPage',
  },
  testimonials: {
    title: 'Patient Stories | Sonoscan Hospital, Malda',
    description:
      'Read what patients and families say about their care at Sonoscan Hospital, Malda.',
    path: '/testimonials',
    keywords:
      'Sonoscan Hospital patient stories, patient experiences Malda, Sonoscan care commitments',
    image: '/assets/img/health/pediatrics-3.webp',
    imageAlt: 'Doctor caring for a mother and child at Sonoscan Hospital',
    schemaType: 'CollectionPage',
  },
  faq: {
    title: 'Frequently Asked Questions | Sonoscan Hospital, Malda',
    description:
      'Answers about appointments, emergency care, insurance, visiting hours and diagnostic services at Sonoscan Hospital, Malda.',
    path: '/faq',
    keywords:
      'Sonoscan Hospital FAQ, visiting hours Sonoscan, emergency care Malda, appointment questions, insurance Malda hospital',
    image: '/assets/img/health/neurology-4.webp',
    imageAlt: 'Doctors reviewing diagnostic scans at Sonoscan Hospital',
    schemaType: 'CollectionPage',
  },
  gallery: {
    title: 'Gallery | Sonoscan Hospital, Malda',
    description:
      'Photos of the wards, operation theatres, diagnostic units and facilities at Sonoscan Hospital, Malda.',
    path: '/gallery',
    keywords:
      'Sonoscan Hospital gallery, hospital photos Malda, ICU photos, operation theatre, dialysis unit, hospital wards',
    image: '/assets/img/departments/hero-icu.jpg',
    imageAlt: 'ICU ward at Sonoscan Hospital, Malda',
    schemaType: 'CollectionPage',
  },
  terms: {
    title: 'Terms & Conditions | Sonoscan Hospital, Malda',
    description:
      'The terms and conditions for using the Sonoscan Hospital website and services.',
    path: '/terms',
    keywords:
      'Sonoscan Hospital terms, website terms and conditions, refund policy Sonoscan',
    image: '/assets/img/health/facilities-9.webp',
    imageAlt: 'Sonoscan Hospital reception, Malda',
    schemaType: 'WebPage',
  },
  privacy: {
    title: 'Privacy Policy | Sonoscan Hospital, Malda',
    description:
      'How Sonoscan Hospital collects, uses and protects the personal information you share with us.',
    path: '/privacy',
    keywords:
      'Sonoscan Hospital privacy policy, patient data protection, website privacy',
    image: '/assets/img/health/facilities-9.webp',
    imageAlt: 'Sonoscan Hospital reception, Malda',
    schemaType: 'WebPage',
  },
  contact: {
    title: 'Contact Us | Sonoscan Hospital, Malda',
    description:
      'Contact Sonoscan Hospital, Malda and our centres in Kolkata, Balurghat, Gangarampur and Park Clinic Kolkata. Phone, email, location and enquiry form.',
    path: '/contact',
    keywords:
      'contact Sonoscan Hospital Malda, Sonoscan phone number, Sonoscan address, hospital centres West Bengal, Park Clinic Kolkata',
    image: '/assets/img/health/facilities-9.webp',
    imageAlt: 'Sonoscan Hospital reception and help desk, Malda',
    schemaType: 'ContactPage',
  },
  feedback: {
    title: 'Feedback | Sonoscan Hospital, Malda',
    description:
      'Share feedback about your experience at Sonoscan Hospital, Malda. Tell us what went well or how we can improve patient care.',
    path: '/feedback',
    keywords:
      'Sonoscan Hospital feedback, patient feedback Malda, share feedback hospital, patient experience',
    image: '/assets/img/health/pediatrics-3.webp',
    imageAlt: 'Doctor caring for a mother and child at Sonoscan Hospital',
    schemaType: 'WebPage',
  },
  sitemap: {
    title: 'Sitemap | Sonoscan Hospital, Malda',
    description:
      'Browse every page on the Sonoscan Hospital website: main pages, departments, services and legal information.',
    path: '/sitemap',
    keywords:
      'Sonoscan Hospital sitemap, website pages, departments, services, doctors, contact',
    image: '/assets/img/health/facilities-9.webp',
    imageAlt: 'Sonoscan Hospital reception, Malda',
    schemaType: 'CollectionPage',
  },
  search: {
    title: 'Search | Sonoscan Hospital, Malda',
    description:
      'Search doctors, departments, services and answers across the Sonoscan Hospital website.',
    path: '/search',
    keywords:
      'search Sonoscan Hospital, find doctors Malda, find departments, treatments search',
    image: '/assets/img/health/neurology-3.webp',
    imageAlt: 'Doctor reviewing scans at Sonoscan Hospital',
    schemaType: 'SearchResultsPage',
  },
  notFound: {
    title: 'Page Not Found | Sonoscan Hospital, Malda',
    description:
      'The page you are looking for is not available on the Sonoscan Hospital website.',
    path: '/404',
    keywords: 'Sonoscan Hospital page not found',
    image: '/assets/img/health/facilities-9.webp',
    imageAlt: 'Sonoscan Hospital reception, Malda',
    schemaType: 'WebPage',
  },
} satisfies Record<string, PageMeta>

export type PageHeadOptions = {
  noindex?: boolean
  breadcrumbs?: Array<{ name: string; path: string }>
  jsonLd?: Array<Record<string, unknown>>
}

type JsonLdScript = {
  type: 'application/ld+json'
  children: string
}

function webPageJsonLd(meta: PageMeta, image: string) {
  const url = absoluteUrl(meta.path)

  return {
    '@context': 'https://schema.org',
    '@type': meta.schemaType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: SITE_LANGUAGE,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': CLINIC_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: image },
    publisher: { '@id': CLINIC_ID },
  }
}

function breadcrumbsJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

function toJsonLdScripts(schemas: Array<Record<string, unknown>>) {
  return schemas.map(
    (schema): JsonLdScript => ({
      type: 'application/ld+json',
      children: JSON.stringify(schema),
    }),
  )
}

/** SEO tags for a static page. Pass `noindex` for pages search engines should skip. */
export function pageHead(meta: PageMeta, options: PageHeadOptions = {}) {
  const url = absoluteUrl(meta.path)
  const image = absoluteUrl(meta.image ?? DEFAULT_IMAGE)
  const label = meta.title.split('|')[0].trim()
  const imageAlt = meta.imageAlt ?? `${label} — ${SITE_NAME}`
  const robots = options.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  const breadcrumbs =
    options.breadcrumbs ??
    (meta.path === '/'
      ? []
      : [
          { name: 'Home', path: '/' },
          { name: label, path: meta.path },
        ])
  const schemas: Array<Record<string, unknown>> = [
    webPageJsonLd(meta, image),
    ...(breadcrumbs.length > 0 ? [breadcrumbsJsonLd(breadcrumbs)] : []),
    ...(options.jsonLd ?? []),
  ]

  return {
    meta: [
      { title: meta.title },
      { name: 'description', content: meta.description },
      ...(meta.keywords ? [{ name: 'keywords', content: meta.keywords }] : []),
      { name: 'author', content: SITE_NAME },
      { name: 'robots', content: robots },
      { name: 'geo.region', content: 'IN-WB' },
      { name: 'geo.placename', content: 'Malda, West Bengal' },
      { property: 'og:locale', content: SITE_LOCALE },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:title', content: meta.title },
      { property: 'og:description', content: meta.description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: meta.title },
      { name: 'twitter:description', content: meta.description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: toJsonLdScripts(schemas),
  }
}

/** SEO tags for a detail page whose title and text come from the page data. */
export function detailsHead({
  name,
  description,
  path,
  parent,
  parentPath,
  image,
  schemaType = 'MedicalWebPage',
  jsonLd = [],
}: {
  name: string
  description: string
  path: string
  parent: string
  parentPath?: string
  image?: string
  schemaType?: PageSchemaType
  jsonLd?: Array<Record<string, unknown>>
}) {
  const breadcrumbs = [{ name: 'Home', path: '/' }]

  if (parentPath) breadcrumbs.push({ name: parent, path: parentPath })
  breadcrumbs.push({ name, path })

  return pageHead(
    {
      title: `${name} | ${parent} | ${SITE_NAME}`,
      description,
      path,
      image,
      imageAlt: `${name} — ${SITE_NAME}`,
      schemaType,
    },
    { breadcrumbs, jsonLd },
  )
}

/** Structured data for a service detail page. */
export function serviceJsonLd({
  name,
  description,
  path,
  image,
  department,
}: {
  name: string
  description: string
  path: string
  image?: string
  department: string
}) {
  const url = absoluteUrl(path)

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    description,
    url,
    image: absoluteUrl(image ?? DEFAULT_IMAGE),
    serviceType: name,
    category: department,
    provider: { '@id': CLINIC_ID },
    areaServed: [
      { '@type': 'City', name: 'Malda' },
      { '@type': 'State', name: 'West Bengal' },
    ],
  }
}

/** Structured data for list pages such as departments and services. */
export function itemListJsonLd(
  name: string,
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}

type FaqEntry = {
  question: string
  answer: string
}

/** Structured data for the FAQ page. */
export function faqJsonLd(faqs: ReadonlyArray<FaqEntry>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/** Structured data for the hospital and site search. */
export function clinicJsonLd() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospitalInfo.mapQuery)}`

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': CLINIC_ID,
    name: hospitalInfo.name || SITE_NAME,
    alternateName: 'Sonoscan Hospital (SHPL)',
    legalName: hospitalInfo.legalName,
    slogan: hospitalInfo.tagline,
    description: pageMeta.home.description,
    url: SITE_URL,
    logo: LOGO_IMAGE,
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
    areaServed: [
      { '@type': 'City', name: 'Malda' },
      { '@type': 'State', name: 'West Bengal' },
    ],
    hasMap: mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: hospitalInfo.phone,
        email: hospitalInfo.email,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Bengali'],
      },
    ],
    medicalSpecialty: [
      'PrimaryCare',
      'Emergency',
      'Surgical',
      'Otolaryngologic',
      'Neurologic',
      'Renal',
    ],
    availableService: services.map((service) => ({
      '@type': 'Service',
      name: service.name,
      url: absoluteUrl(`/services/${service.id}`),
      provider: { '@id': CLINIC_ID },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Departments at Sonoscan Hospital',
      itemListElement: departments.map((department, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: department.name,
          url: absoluteUrl(`/departments/${department.id}`),
        },
      })),
    },
  }
}

/** Structured data that describes the website and its site search. */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: pageMeta.home.description,
    inLanguage: SITE_LANGUAGE,
    publisher: { '@id': CLINIC_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}
