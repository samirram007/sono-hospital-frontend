import { HeadContent, Outlet, useRouterState } from '@tanstack/react-router'

import {
  usePageEffects,
  useTemplateBehavior,
} from '@/core/hooks/use-template-effects'
import { Footer } from '@/layouts/components/Footer'
import { Header } from '@/layouts/components/Header'
import { ScrollTop } from '@/layouts/components/ScrollTop'

/**
 * Site layout: header, page outlet, footer, scroll-to-top and page head tags.
 */
export function SiteLayout() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  useTemplateBehavior()
  usePageEffects(pathname)

  return (
    <>
      <HeadContent />
      <Header />
      <Outlet />
      <Footer />
      <ScrollTop />
    </>
  )
}
