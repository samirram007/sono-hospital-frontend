import { createFileRoute } from '@tanstack/react-router'

import GalleryPage from '@/features/gallery'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/gallery')({
  head: () => pageHead(pageMeta.gallery),
  component: GalleryPage,
})
