import { createFileRoute } from '@tanstack/react-router'

import FaqPage from '@/features/faq'
import { faqs } from '@/features/faq/data/faq'
import { faqJsonLd, pageHead, pageMeta } from '@/lib/seo'

export const Route = createFileRoute('/faq')({
  head: () => pageHead(pageMeta.faq, { jsonLd: [faqJsonLd(faqs)] }),
  component: FaqPage,
})
