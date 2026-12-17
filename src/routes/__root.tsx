import { createRootRoute } from '@tanstack/react-router'

import NotFoundPage from '@/features/errors'
import { SiteLayout } from '@/layouts/SiteLayout'
import { SITE_NAME, clinicJsonLd } from '@/lib/seo'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { title: `${SITE_NAME} | Your Health, Our Mission` },
      {
        name: 'description',
        content:
          'Sonoscan Hospital (SHPL), Malda. Multispecialty hospital with outdoor and diagnostic services, 24x7 emergency care, orthopaedics, neurosurgery, ENT, ICU and dialysis.',
      },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(clinicJsonLd()),
      },
    ],
  }),
  component: SiteLayout,
  notFoundComponent: NotFoundPage,
})
