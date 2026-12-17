import { createFileRoute } from '@tanstack/react-router'

import HomePage from '@/features/home'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () => pageHead(pageMeta.home),
  component: HomePage,
})
