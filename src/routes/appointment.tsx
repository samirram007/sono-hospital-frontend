import { createFileRoute } from '@tanstack/react-router'

import AppointmentPage from '@/features/appointment'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/appointment')({
  head: () => pageHead(pageMeta.appointment),
  component: AppointmentPage,
})
