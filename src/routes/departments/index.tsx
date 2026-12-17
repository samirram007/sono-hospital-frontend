import { createFileRoute } from '@tanstack/react-router'

import DepartmentsPage from '@/features/departments'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/departments/')({
  head: () => pageHead(pageMeta.departments),
  component: DepartmentsPage,
})
