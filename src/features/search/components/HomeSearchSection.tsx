import { Sparkles } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'

import { SearchField } from './SearchField'
import { useSearch } from '@/core/contexts/search-context'
import { popularSearches } from '@/features/search/data/search'



export function HomeSearchSection() {
  const navigate = useNavigate()
  const { query: value, setQuery: setValue } = useSearch()

  const goToSearch = (query: string) => {
    void navigate({
      to: '/search',
      search: { q: query.trim() || undefined },
    })
  }

  return (
    
    <section
      id="home-search"
      className="home-search section"
      aria-labelledby="home-search-title"
    >
      <div className="container">
        <div
          className="home-search-inner"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <span className="home-search-eyebrow">
            <i aria-hidden="true">
              <Sparkles
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
            Search Sonoscan Hospital
          </span>
          <h2 id="home-search-title">Find the care you need</h2>
          <p>
            Search across Sonoscan Hospital's doctors, departments, services,
            treatments and frequently asked questions — all in one place.
          </p>

          <SearchField
            value={value}
            onChange={setValue}
            onSubmit={goToSearch}
            placeholder="Search doctors, services…"
          />

          <div className="popular-searches">
            <span>Popular:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                type="button"
                className="popular-search-chip"
                onClick={() => {
                  setValue(term)
                  goToSearch(term)
                }}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  
)
}
