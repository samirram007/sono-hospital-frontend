import { useState } from 'react'
import type { ReactNode } from 'react'

type ReadMoreProps = {
  children: ReactNode
}

export function ReadMore({ children }: ReadMoreProps) {
  const [expanded, setExpanded] = useState(false)
  const items = Array.isArray(children) ? children : [children]

  return (
    <div className="read-more">
      <div className="read-more-content">
        {expanded ? items : items.slice(0, 1)}
      </div>
      <button
        type="button"
        className="read-more-toggle"
        aria-expanded={expanded}
        onClick={() => setExpanded((open) => !open)}
      >
        {expanded ? 'Read less' : 'Read more'}
      </button>
    </div>
  )
}
