import { createFileRoute } from '@tanstack/react-router'

import ContactPage from '@/features/contact'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/contact')({
  head: () => pageHead(pageMeta.contact),
  component: ContactPage,
})
