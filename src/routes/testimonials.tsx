import { createFileRoute } from '@tanstack/react-router'

import TestimonialsPage from '@/features/testimonials'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/testimonials')({
  head: () => pageHead(pageMeta.testimonials),
  component: TestimonialsPage,
})
