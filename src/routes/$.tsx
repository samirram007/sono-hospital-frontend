import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'

import type { RoutePath } from '@/components/common/AppLink'
import NotFoundPage from '@/features/errors'
import { pageHead, pageMeta } from '@/lib/seo'

const aliases: Record<string, RoutePath | undefined> = {
  'index.html': '/',
  'about.html': '/about',
  'departments.html': '/departments',
  'services.html': '/services',
  'doctors.html': '/doctors',
  'appointment.html': '/appointment',
  'testimonials.html': '/testimonials',
  'faq.html': '/faq',
  'gallery.html': '/gallery',
  'terms.html': '/terms',
  'privacy.html': '/privacy',
  'contact.html': '/contact',
  '404.html': '/404',
}

export const Route = createFileRoute('/$')({
  head: () => pageHead(pageMeta.notFound, { noindex: true }),
  component: AliasOrNotFound,
})

function AliasOrNotFound() {
  const { _splat } = Route.useParams()
  const navigate = useNavigate()
  const target = aliases[_splat ?? '']

  useEffect(() => {
    if (target) {
      void navigate({ to: target, replace: true })
    }
  }, [target, navigate])

  if (target) return null
  return <NotFoundPage />
}
