import { createFileRoute } from '@tanstack/react-router'

import DoctorsPage from '@/features/doctors'
import { pageHead, pageMeta } from '@/lib/seo'

type DoctorsSearchParams = {
  q?: string
  department?: string
}

export const Route = createFileRoute('/doctors')({
  validateSearch: (search: Record<string, unknown>): DoctorsSearchParams => ({
    q:
      typeof search.q === 'string' && search.q.trim().length > 0
        ? search.q
        : undefined,
    department:
      typeof search.department === 'string' && search.department.length > 0
        ? search.department
        : undefined,
  }),
  head: () => pageHead(pageMeta.doctors),
  component: DoctorsPage,
})
