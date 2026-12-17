import type { RoutePath } from '@/components/common/AppLink'
import { departments, doctors, services } from '@/data/hospital'
import { faqs } from '@/features/faq/data/faq'
import { loadJson } from '@/data/loader'

export type SearchCategory =
  | 'Doctors'
  | 'Departments'
  | 'Services'
  | 'Treatments'
  | 'FAQs'

export type SearchEntry = {
  id: string
  category: SearchCategory
  title: string
  description: string
  to: RoutePath
  params?: Record<string, string>
  keywords: Array<string>
  image?: string
  icon: string
}

type SearchJson = {
  categories: Array<SearchCategory>
  popularSearches: Array<string>
}

export let searchCategories: Array<SearchCategory> = []
export let popularSearches: Array<string> = []
export let searchEntries: Array<SearchEntry> = []

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function buildEntries(): Array<SearchEntry> {
  const doctorEntries: Array<SearchEntry> = doctors.map((doctor) => ({
    id: `doctor-${doctor.id}`,
    category: 'Doctors',
    title: doctor.name,
    description: `${doctor.specialty} — ${doctor.qualification} at Sonoscan Hospital, ${doctor.branch}.`,
    to: '/doctors',
    image: '/assets/img/logo.webp',
    icon: 'person-badge',
    keywords: [
      doctor.specialty.toLowerCase(),
      doctor.department.toLowerCase(),
      doctor.branch.toLowerCase(),
      'doctor',
    ],
  }))

  const departmentEntries: Array<SearchEntry> = departments.map(
    (department) => ({
      id: `department-${department.id}`,
      category: 'Departments',
      title: department.name,
      description: department.intro,
      to: '/departments/$departmentId',
      params: { departmentId: department.id },
      icon: department.icon,
      keywords: [
        department.name.toLowerCase(),
        ...department.services.map((service) => service.title.toLowerCase()),
        'department',
        'hospital',
      ],
    }),
  )

  const serviceEntries: Array<SearchEntry> = services.map((service) => ({
    id: `service-${service.id}`,
    category: 'Services',
    title: service.name,
    description: service.description,
    to: '/services/$serviceId',
    params: { serviceId: service.id },
    icon: service.icon,
    keywords: [
      ...service.features.map((feature) => feature.toLowerCase()),
      'service',
      'hospital',
    ],
  }))

  const treatmentEntries: Array<SearchEntry> = departments.flatMap(
    (department) =>
      department.services.map((service) => ({
        id: `treatment-${department.id}-${slug(service.title)}`,
        category: 'Treatments' as const,
        title: service.title,
        description: service.description,
        to: '/departments/$departmentId' as RoutePath,
        params: { departmentId: department.id },
        icon: service.icon,
        keywords: [department.name.toLowerCase(), 'treatment', 'care'],
      })),
  )

  const faqEntries: Array<SearchEntry> = faqs.map((faq, index) => ({
    id: `faq-${index + 1}`,
    category: 'FAQs',
    title: faq.question,
    description: faq.answer,
    to: '/faq',
    icon: 'circle-help',
    keywords: [faq.question.toLowerCase(), 'faq', 'answer', 'hospital'],
  }))

  return [
    ...doctorEntries,
    ...departmentEntries,
    ...serviceEntries,
    ...treatmentEntries,
    ...faqEntries,
  ]
}

export async function initSearchData() {
  const data = await loadJson<SearchJson>('search.json')
  searchCategories = data.categories
  popularSearches = data.popularSearches
  searchEntries = buildEntries()
}
