import { createFileRoute } from '@tanstack/react-router'

import SitemapPage from '@/features/sitemap'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/sitemap')({
  head: () => pageHead(pageMeta.sitemap),
  component: SitemapPage,
})
