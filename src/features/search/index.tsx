import {
  ArrowRight,
  CircleX,
  Filter,
  LayoutGrid,
  Meh,
  Search,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'

import type { SearchCategory } from '@/features/search/data/search'
import { AppLink } from '@/components/common/AppLink'
import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { HighlightText } from '@/features/search/components/HighlightText'
import { SearchField } from '@/features/search/components/SearchField'
import {
  popularSearches,
  searchCategories,
  searchEntries,
} from '@/features/search/data/search'
import { rankEntries } from '@/features/search/utils/search'

type CategoryFilter = SearchCategory | 'All'

export default function SearchPage() {
  const navigate = useNavigate()
  const { q, category } = useSearch({ from: '/search' })
  const query = q ?? ''
  const activeCategory: CategoryFilter = category ?? 'All'

  const [input, setInput] = useState(query)

  useEffect(() => {
    setInput(query)
  }, [query])

  const allMatches = rankEntries(searchEntries, query)
  const filtered =
    activeCategory === 'All'
      ? allMatches
      : allMatches.filter((entry) => entry.category === activeCategory)

  const counts = searchCategories.reduce<Record<SearchCategory, number>>(
    (accumulator, item) => {
      accumulator[item] = allMatches.filter(
        (entry) => entry.category === item,
      ).length
      return accumulator
    },
    {
      Doctors: 0,
      Departments: 0,
      Services: 0,
      Treatments: 0,
      FAQs: 0,
    },
  )

  const updateSearch = (nextQuery: string, nextCategory: CategoryFilter) => {
    void navigate({
      to: '/search',
      search: {
        q: nextQuery.trim() ? nextQuery : undefined,
        category: nextCategory === 'All' ? undefined : nextCategory,
      },
      replace: true,
    })
  }

  const handleQueryChange = (nextValue: string) => {
    setInput(nextValue)
    updateSearch(nextValue, activeCategory)
  }

  const handleSubmit = (value: string) => {
    setInput(value)
    updateSearch(value, activeCategory)
  }

  const selectCategory = (nextCategory: CategoryFilter) => {
    updateSearch(input, nextCategory)
  }

  const clearSearch = () => {
    setInput('')
    void navigate({ to: '/search', search: {}, replace: true })
  }

  const hasQuery = query.trim().length > 0

  return (
    <main className="main">
      <PageTitle
        heading="Search"
        current="Search"
        description="Search doctors, departments, services, treatments and answers from across the Sonoscan Hospital website."
        backgroundImage="/assets/img/health/neurology-3.webp"
      />

      <section className="search-page-section section">
        <div className="container">
          <div className="search-page-header">
            <h2>What are you looking for?</h2>
            <p>
              Start typing to see real-time suggestions, or browse the results
              by category below.
            </p>
          </div>

          <div className="search-page-box" data-aos="fade-up">
            <SearchField
              value={input}
              onChange={handleQueryChange}
              onSubmit={handleSubmit}
              placeholder="Search doctors, departments, services…"
              autoFocus
            />
          </div>

          {hasQuery && (
            <div
              className="search-filters"
              role="group"
              aria-label="Filter search results"
            >
              <button
                type="button"
                className={`search-filter-chip${activeCategory === 'All' ? ' active' : ''}`}
                aria-pressed={activeCategory === 'All'}
                onClick={() => selectCategory('All')}
              >
                All
                <span>{allMatches.length}</span>
              </button>
              {searchCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`search-filter-chip${activeCategory === item ? ' active' : ''}`}
                  aria-pressed={activeCategory === item}
                  onClick={() => selectCategory(item)}
                >
                  {item}
                  <span>{counts[item]}</span>
                </button>
              ))}
            </div>
          )}

          <div className="search-results-wrap">
            {!hasQuery && (
              <div
                className="search-start-state"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <span className="search-state-icon" aria-hidden="true">
                  <i>
                    <Search
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </span>
                <h3>Start your search</h3>
                <p>
                  Looking for a specialist, a department or a treatment? Try one
                  of our popular searches to get started.
                </p>
                <div className="popular-searches">
                  <span>Popular:</span>
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      className="popular-search-chip"
                      onClick={() => {
                        setInput(term)
                        updateSearch(term, 'All')
                      }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {hasQuery && allMatches.length === 0 && (
              <div className="search-empty-state" role="status">
                <span className="search-state-icon" aria-hidden="true">
                  <i>
                    <Meh
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                </span>
                <h3>No results found for “{query.trim()}”</h3>
                <p>
                  We couldn’t find any doctors, departments, services,
                  treatments or answers that match your search.
                </p>
                <div className="popular-searches">
                  <span>Try searching for:</span>
                  {popularSearches.slice(0, 4).map((term) => (
                    <button
                      key={term}
                      type="button"
                      className="popular-search-chip"
                      onClick={() => {
                        setInput(term)
                        updateSearch(term, 'All')
                      }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="search-clear-button"
                  onClick={clearSearch}
                >
                  <i>
                    <CircleX
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  Clear search
                </button>
              </div>
            )}

            {hasQuery && allMatches.length > 0 && (
              <>
                <div className="search-summary">
                  <span>
                    <strong>{filtered.length}</strong>{' '}
                    {filtered.length === 1 ? 'result' : 'results'} for{' '}
                    <strong>“{query.trim()}”</strong>
                    {activeCategory !== 'All' && ` in ${activeCategory}`}
                  </span>
                  <button
                    type="button"
                    className="search-clear-button"
                    onClick={clearSearch}
                  >
                    <i>
                      <CircleX
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    Clear search
                  </button>
                </div>

                {filtered.length === 0 ? (
                  <div className="search-empty-state" role="status">
                    <span className="search-state-icon" aria-hidden="true">
                      <i>
                        <Filter
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </span>
                    <h3>No results in {activeCategory}</h3>
                    <p>Try another category or view all matching results.</p>
                    <button
                      type="button"
                      className="search-clear-button"
                      onClick={() => selectCategory('All')}
                    >
                      <i>
                        <LayoutGrid
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                      View all results
                    </button>
                  </div>
                ) : (
                  <div className="search-results" role="list">
                    {filtered.map((result) => (
                      <AppLink
                        key={result.id}
                        to={result.to}
                        params={result.params}
                        className="search-result"
                        role="listitem"
                      >
                        <span
                          className="search-result-media"
                          aria-hidden="true"
                        >
                          {result.image ? (
                            <img src={result.image} alt="" />
                          ) : (
                            <DataIcon name={result.icon} size={22} />
                          )}
                        </span>
                        <span className="search-result-content">
                          <span className="search-result-category">
                            {result.category}
                          </span>
                          <h3>
                            <HighlightText text={result.title} query={query} />
                          </h3>
                          <p>
                            <HighlightText
                              text={result.description}
                              query={query}
                            />
                          </p>
                        </span>
                        <i className="search-result-arrow" aria-hidden="true">
                          <ArrowRight
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                      </AppLink>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
