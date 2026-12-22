/**
 * Builds public/sitemap.xml from the static page list and the department and
 * service entries in public/data/hospital.json. Runs before `vite build`.
 */
import { readFileSync, writeFileSync } from 'node:fs'

const SITE_URL = 'https://sonoscanhospital.com'
const DATA_FILE = 'public/data/hospital.json'
const OUTPUT_FILE = 'public/sitemap.xml'

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/departments', priority: '0.9', changefreq: 'monthly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/doctors', priority: '0.8', changefreq: 'monthly' },
  { path: '/feedback', priority: '0.6', changefreq: 'monthly' },
  { path: '/test-booking', priority: '0.9', changefreq: 'monthly' },
  { path: '/appointment', priority: '0.8', changefreq: 'monthly' },
  { path: '/career', priority: '0.6', changefreq: 'monthly' },
  { path: '/testimonials', priority: '0.6', changefreq: 'monthly' },
  { path: '/faq', priority: '0.6', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.5', changefreq: 'yearly' },
  { path: '/contact', priority: '0.7', changefreq: 'yearly' },
  { path: '/terms', priority: '0.2', changefreq: 'yearly' },
  { path: '/privacy', priority: '0.2', changefreq: 'yearly' },
]

const data = JSON.parse(readFileSync(DATA_FILE, 'utf8'))
const today = new Date().toISOString().slice(0, 10)

const detailPages = [
  ...data.departments.map((department) => ({
    path: `/departments/${department.id}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  ...data.services.map((service) => ({
    path: `/services/${service.id}`,
    priority: '0.7',
    changefreq: 'monthly',
  })),
]

const urls = [...staticPages, ...detailPages]
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

writeFileSync(OUTPUT_FILE, sitemap)
console.log(`sitemap.xml written with ${staticPages.length + detailPages.length} URLs`)
