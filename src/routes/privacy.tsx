import { createFileRoute } from '@tanstack/react-router'

import PrivacyPage from '@/features/privacy'
import { pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/privacy')({
  head: () => pageHead(pageMeta.privacy),
  component: PrivacyPage,
})
