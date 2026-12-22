import { AppLink } from './AppLink'
import '@/styles/page-title.css'

const DEFAULT_DESCRIPTION =
  'Sonoscan Hospital (SHPL), Malda — quality healthcare at an affordable cost, with hospital, multispecialty outdoor and diagnostic services Since 2008.'

type PageTitleProps = {
  heading: string
  current: string
  description?: string
  backgroundImage?: string
}

export function PageTitle({
  heading,
  current,
  description = DEFAULT_DESCRIPTION,
  backgroundImage,
}: PageTitleProps) {
  return (
    <div className={`page-title${backgroundImage ? ' page-title-bg' : ''}`}>
      {backgroundImage && (
        <div
          className="page-title-bg-media"
          style={{ backgroundImage: `url(${backgroundImage})` }}
          aria-hidden="true"
        />
      )}
      <div className="heading">
        <div className="container">
          <div className="flex flex-wrap -mx-3 text-center">
            <div className="px-3 w-full lg:w-2/3 lg:mx-auto">
              <h1 className="heading-title">{heading}</h1>
              <p className="mb-0">{description}</p>
            </div>
          </div>
        </div>
      </div>
      <nav className="breadcrumbs">
        <div className="container">
          <ol>
            <li>
              <AppLink to="/">Home</AppLink>
            </li>
            <li className="current">{current}</li>
          </ol>
        </div>
      </nav>
    </div>
  )
}
