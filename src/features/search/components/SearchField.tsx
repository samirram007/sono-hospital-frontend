import { ArrowUpRight, CircleX, Search } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { HighlightText } from './HighlightText'
import type { KeyboardEvent } from 'react'

import DataIcon from '@/components/common/DataIcon'
import { getSuggestions } from '@/features/search/utils/search'
import '@/styles/search.css'

type SearchFieldProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: (value: string) => void
  placeholder?: string
  autoFocus?: boolean
}

export function SearchField({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search doctors, departments, services…',
  autoFocus = false,
}: SearchFieldProps) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const [focused, setFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const suggestions = value.trim() ? getSuggestions(value) : []
  const showSuggestions = focused && suggestions.length > 0

  useEffect(() => {
    setActiveIndex(-1)
  }, [value])

  const selectSuggestion = (index: number) => {
    const suggestion = suggestions.at(index)
    if (!suggestion) return
    setFocused(false)
    void navigate({ to: suggestion.to })
  }

  const submit = () => {
    setFocused(false)
    onSubmit(value)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setFocused(false)
      inputRef.current?.blur()
      return
    }

    if (!showSuggestions) {
      if (event.key === 'Enter') {
        event.preventDefault()
        submit()
      }
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) => Math.min(current + 1, suggestions.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => Math.max(current - 1, -1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (activeIndex >= 0) selectSuggestion(activeIndex)
      else submit()
    }
  }

  return (
    <form
      className="search-field"
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <div className="search-field-bar">
        <i className="search-field-icon" aria-hidden="true">
          <Search
            className="h-[1em] w-[1em]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </i>
        <input
          ref={inputRef}
          type="search"
          className="search-field-input"
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => window.setTimeout(() => setFocused(false), 120)}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-label="Search the Sonoscan Hospital website"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
          aria-controls={listId}
          aria-activedescendant={
            activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined
          }
          autoComplete="off"
          autoFocus={autoFocus}
        />
        {value && (
          <button
            type="button"
            className="search-field-clear"
            aria-label="Clear search"
            onClick={() => {
              onChange('')
              inputRef.current?.focus()
            }}
          >
            <i>
              <CircleX
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
          </button>
        )}
        <button type="submit" className="search-field-submit">
          <i aria-hidden="true">
            <Search
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
          <span>Search</span>
        </button>
      </div>

      {showSuggestions && (
        <div
          id={listId}
          className="search-suggestions"
          role="listbox"
          aria-label="Search suggestions"
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={suggestion.id}
              id={`${listId}-option-${index}`}
              type="button"
              role="option"
              aria-selected={index === activeIndex}
              className={`search-suggestion${index === activeIndex ? ' active' : ''}`}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => selectSuggestion(index)}
            >
              <span className="search-suggestion-media" aria-hidden="true">
                {suggestion.image ? (
                  <img src={suggestion.image} alt="" />
                ) : (
                  <DataIcon name={suggestion.icon} size={18} />
                )}
              </span>
              <span className="search-suggestion-body">
                <strong>
                  <HighlightText text={suggestion.title} query={value} />
                </strong>
                <small>{suggestion.category}</small>
              </span>
              <i className="search-suggestion-arrow" aria-hidden="true">
                <ArrowUpRight
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </i>
            </button>
          ))}
        </div>
      )}
    </form>
  )
}
