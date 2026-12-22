import { createFileRoute } from '@tanstack/react-router'

import FeedbackPage from '@/features/feedback'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/feedback')({
  head: () => pageHead(pageMeta.feedback),
  component: FeedbackPage,
})
