import { createFileRoute } from '@tanstack/react-router'

import NotFoundPage from '@/features/errors'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/404')({
  head: () => pageHead(pageMeta.notFound, { noindex: true }),
  component: NotFoundPage,
})
