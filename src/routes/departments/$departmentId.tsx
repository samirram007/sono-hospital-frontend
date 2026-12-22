import { createFileRoute } from '@tanstack/react-router'

import { findDepartment } from '@/data/hospital'
import DepartmentDetailsPage from '@/features/departments/components/DepartmentDetails'
import { detailsHead, pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/departments/$departmentId')({
  head: ({ params }) => {
    const department = findDepartment(params.departmentId)

    if (!department) return pageHead(pageMeta.notFound, { noindex: true })

    return detailsHead({
      name: department.name,
      description: department.intro,
      path: `/departments/${params.departmentId}`,
      parent: 'Departments',
      parentPath: '/departments',
      image: department.heroImage,
    })
  },
  component: DepartmentDetailsPage,
})
