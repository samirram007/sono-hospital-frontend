import { createFileRoute } from '@tanstack/react-router'

import AboutPage from '@/features/about'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/about')({
  head: () => pageHead(pageMeta.about),
  component: AboutPage,
})
