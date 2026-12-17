import { createFileRoute } from '@tanstack/react-router'

import TermsPage from '@/features/terms'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/terms')({
  head: () => pageHead(pageMeta.terms),
  component: TermsPage,
})
