import { createFileRoute } from '@tanstack/react-router'

import ServicesPage from '@/features/services'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/services/')({
  head: () => pageHead(pageMeta.services),
  component: ServicesPage,
})
