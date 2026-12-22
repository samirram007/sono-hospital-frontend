import { createFileRoute } from '@tanstack/react-router'

import { findDepartment, findService } from '@/data/hospital'
import ServiceDetailsPage from '@/features/services/components/ServiceDetails'
import {
  detailsHead,
  pageHead,
  pageMeta,
  serviceJsonLd,
} from '@/lib/seo'

export const Route = createFileRoute('/services/$serviceId')({
  head: ({ params }) => {
    const service = findService(params.serviceId)

    if (!service) return pageHead(pageMeta.notFound, { noindex: true })

    const department = findDepartment(service.departmentId)

    return detailsHead({
      name: service.name,
      description: service.description,
      path: `/services/${params.serviceId}`,
      parent: 'Services',
      parentPath: '/services',
      image: service.image,
      jsonLd: [
        serviceJsonLd({
          name: service.name,
          description: service.description,
          path: `/services/${params.serviceId}`,
          image: service.image,
          department: department?.name ?? 'Sonoscan Hospital',
        }),
      ],
    })
  },
  component: ServiceDetailsPage,
})
