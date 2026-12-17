import { createFileRoute } from '@tanstack/react-router'

import CareerPage from '@/features/career'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/career')({
  head: () => pageHead(pageMeta.career),
  component: CareerPage,
})
