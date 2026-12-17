import { createFileRoute } from '@tanstack/react-router'

import FaqPage from '@/features/faq'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/faq')({
  head: () => pageHead(pageMeta.faq),
  component: FaqPage,
})
