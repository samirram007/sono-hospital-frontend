import { ArrowRight, Search } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'

import { useSearch } from '@/core/contexts/search-context'

export function NavSearch() {
  const navigate = useNavigate()
  const { query: value, setQuery: setValue } = useSearch()

  return (
    <>
      <form
        className="nav-search-bar"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          void navigate({
            to: '/search',
            search: { q: value.trim() || undefined },
          })
        }}
      >
        <i aria-hidden="true">
          <Search
            className="h-[1em] w-[1em]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </i>
        <input
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search Sonoscan Hospital…"
          aria-label="Search the Sonoscan Hospital website"
          autoComplete="off"
        />
        <button type="submit" aria-label="Submit search">
          <i aria-hidden="true">
            <ArrowRight
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
        </button>
      </form>

      <button
        type="button"
        className="nav-search-link"
        aria-label="Open search"
        title="Search"
        onClick={() => void navigate({ to: '/search' })}
      >
        <i>
          <Search
            className="h-[1em] w-[1em]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </i>
        <span className="nav-search-label">Search</span>
      </button>
    </>
  )
}
