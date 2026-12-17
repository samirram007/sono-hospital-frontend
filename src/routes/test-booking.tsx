import { createFileRoute } from '@tanstack/react-router'

import TestBookingPage from '@/features/test-booking'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/test-booking')({
  head: () => pageHead(pageMeta.testBooking),
  component: TestBookingPage,
})
