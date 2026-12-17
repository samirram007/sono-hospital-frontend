import { createFileRoute } from '@tanstack/react-router'

import DoctorsPage from '@/features/doctors'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/doctors')({
  head: () => pageHead(pageMeta.doctors),
  component: DoctorsPage,
})
