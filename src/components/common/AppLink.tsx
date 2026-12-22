import { Link } from '@tanstack/react-router'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

export type RoutePath =
  | '/'
  | '/about'
  | '/departments'
  | '/departments/$departmentId'
  | '/services'
  | '/services/$serviceId'
  | '/doctors'
  | '/feedback'
  | '/test-booking'
  | '/career'
  | '/appointment'
  | '/testimonials'
  | '/faq'
  | '/gallery'
  | '/terms'
  | '/privacy'
  | '/contact'
  | '/sitemap'
  | '/search'
  | '/404'

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: RoutePath
  children: ReactNode
  search?: Record<string, string | undefined>
  params?: Record<string, string>
}

export function AppLink({
  to,
  children,
  search,
  params,
  ...rest
}: AppLinkProps) {
  return (
    <Link to={to} search={search as never} params={params as never} {...rest}>
      {children}
    </Link>
  )
}
