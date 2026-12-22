import { createFileRoute } from '@tanstack/react-router'

import { departments } from '@/data/hospital'
import DepartmentsPage from '@/features/departments'
import { itemListJsonLd, pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/departments/')({
  head: () =>
    pageHead(pageMeta.departments, {
      jsonLd: [
        itemListJsonLd(
          'Departments at Sonoscan Hospital, Malda',
          departments.map((department) => ({
            name: department.name,
            path: `/departments/${department.id}`,
          })),
        ),
      ],
    }),
  component: DepartmentsPage,
})
