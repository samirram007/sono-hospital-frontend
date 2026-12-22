import { createFileRoute } from '@tanstack/react-router'

import { services } from '@/data/hospital'
import ServicesPage from '@/features/services'
import { itemListJsonLd, pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/services/')({
  head: () =>
    pageHead(pageMeta.services, {
      jsonLd: [
        itemListJsonLd(
          'Services at Sonoscan Hospital, Malda',
          services.map((service) => ({
            name: service.name,
            path: `/services/${service.id}`,
          })),
        ),
      ],
    }),
  component: ServicesPage,
})
