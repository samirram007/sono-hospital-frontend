import { createFileRoute } from '@tanstack/react-router'

import { findService } from '@/data/hospital'
import ServiceDetailsPage from '@/features/services/components/ServiceDetails'
import { detailsHead, pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/services/$serviceId')({
  head: ({ params }) => {
    const service = findService(params.serviceId)

    if (!service) return pageHead(pageMeta.notFound, { noindex: true })

    return detailsHead({
      name: service.name,
      description: service.description,
      path: `/services/${params.serviceId}`,
      parent: 'Services',
    })
  },
  component: ServiceDetailsPage,
})
