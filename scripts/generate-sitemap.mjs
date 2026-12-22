/**
 * Builds public/sitemap.xml from the static page list and the department and
 * service entries in public/data/hospital.json. Runs before `vite build`.
 * Each URL includes an image entry for image search.
 */
import { readFileSync, writeFileSync } from 'node:fs'

const SITE_URL = 'https://sonoscanhospital.com'
const DATA_FILE = 'public/data/hospital.json'
const OUTPUT_FILE = 'public/sitemap.xml'

const staticPages = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageTitle: 'Doctor consulting a patient at Sonoscan Hospital, Malda',
  },
  {
    path: '/about',
    priority: '0.7',
    changefreq: 'monthly',
    image: '/assets/img/health/facilities-9.webp',
    imageTitle: 'Reception area at Sonoscan Hospital, Malda',
  },
  {
    path: '/departments',
    priority: '0.9',
    changefreq: 'monthly',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageTitle: 'Departments at Sonoscan Hospital, Malda',
  },
  {
    path: '/services',
    priority: '0.9',
    changefreq: 'monthly',
    image: '/assets/img/health/surgery-2.webp',
    imageTitle: 'Surgical team at Sonoscan Hospital, Malda',
  },
  {
    path: '/doctors',
    priority: '0.8',
    changefreq: 'monthly',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageTitle: 'Doctors at Sonoscan Hospital, Malda',
  },
  {
    path: '/feedback',
    priority: '0.6',
    changefreq: 'monthly',
    image: '/assets/img/health/pediatrics-3.webp',
    imageTitle: 'Patient care at Sonoscan Hospital, Malda',
  },
  {
    path: '/test-booking',
    priority: '0.9',
    changefreq: 'monthly',
    image: '/assets/img/departments/hero-general-medicine.jpg',
    imageTitle: 'OPD doctor schedule and booking at Sonoscan Hospital, Malda',
  },
  {
    path: '/appointment',
    priority: '0.8',
    changefreq: 'monthly',
    image: '/assets/img/health/consultation-4.webp',
    imageTitle: 'Consultation at Sonoscan Hospital, Malda',
  },
  {
    path: '/career',
    priority: '0.6',
    changefreq: 'monthly',
    image: '/assets/img/health/staff-10.webp',
    imageTitle: 'Careers at Sonoscan Hospital, Malda',
  },
  {
    path: '/testimonials',
    priority: '0.6',
    changefreq: 'monthly',
    image: '/assets/img/health/pediatrics-3.webp',
    imageTitle: 'Patient stories at Sonoscan Hospital, Malda',
  },
  {
    path: '/faq',
    priority: '0.6',
    changefreq: 'monthly',
    image: '/assets/img/health/neurology-4.webp',
    imageTitle: 'Frequently asked questions about Sonoscan Hospital',
  },
  {
    path: '/gallery',
    priority: '0.5',
    changefreq: 'yearly',
    image: '/assets/img/departments/hero-icu.jpg',
    imageTitle: 'ICU ward at Sonoscan Hospital, Malda',
  },
  {
    path: '/contact',
    priority: '0.7',
    changefreq: 'yearly',
    image: '/assets/img/health/facilities-9.webp',
    imageTitle: 'Contact and reception at Sonoscan Hospital, Malda',
  },
  {
    path: '/terms',
    priority: '0.2',
    changefreq: 'yearly',
    image: '/assets/img/health/facilities-9.webp',
    imageTitle: 'Sonoscan Hospital, Malda',
  },
  {
    path: '/privacy',
    priority: '0.2',
    changefreq: 'yearly',
    image: '/assets/img/health/facilities-9.webp',
    imageTitle: 'Sonoscan Hospital, Malda',
  },
  {
    path: '/sitemap',
    priority: '0.3',
    changefreq: 'monthly',
    image: '/assets/img/health/facilities-9.webp',
    imageTitle: 'Sitemap of Sonoscan Hospital, Malda',
  },
]

const data = JSON.parse(readFileSync(DATA_FILE, 'utf8'))
const today = new Date().toISOString().slice(0, 10)

const detailPages = [
  ...data.departments.map((department) => ({
    path: `/departments/${department.id}`,
    priority: '0.8',
    changefreq: 'monthly',
    image: department.heroImage,
    imageTitle: `${department.name} at Sonoscan Hospital, Malda`,
  })),
  ...data.services.map((service) => ({
    path: `/services/${service.id}`,
    priority: '0.7',
    changefreq: 'monthly',
    image: service.image,
    imageTitle: `${service.name} at Sonoscan Hospital, Malda`,
  })),
]

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function absoluteUrl(path) {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

const urls = [...staticPages, ...detailPages]
  .map((page) => {
    const imageXml = page.image
      ? `\n    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(page.image))}</image:loc>\n      <image:title>${escapeXml(page.imageTitle ?? '')}</image:title>\n    </image:image>`
      : ''

    return `  <url>\n    <loc>${escapeXml(absoluteUrl(page.path))}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority}</priority>${imageXml}\n  </url>`
  })
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`

writeFileSync(OUTPUT_FILE, sitemap)
console.log(`sitemap.xml written with ${staticPages.length + detailPages.length} URLs`)
