import type { SearchEntry } from '@/features/search/data/search'
import { searchEntries as allSearchEntries } from '@/features/search/data/search'

export function normalizeQuery(value: string) {
  return value.trim().toLowerCase()
}

export function queryTerms(query: string) {
  return normalizeQuery(query).split(/\s+/).filter(Boolean)
}

export function scoreEntry(entry: SearchEntry, query: string) {
  const normalized = normalizeQuery(query)
  if (!normalized) return 0

  const terms = queryTerms(query)
  const title = entry.title.toLowerCase()
  const description = entry.description.toLowerCase()
  const keywords = entry.keywords.join(' ').toLowerCase()

  let score = 0

  if (title === normalized) score += 120
  if (title.startsWith(normalized)) score += 70
  if (title.includes(normalized)) score += 45
  if (keywords.includes(normalized)) score += 30

  for (const term of terms) {
    if (title.startsWith(term)) score += 24
    else if (title.includes(term)) score += 18
    if (keywords.includes(term)) score += 12
    if (description.includes(term)) score += 8
  }

  return score
}

export function rankEntries(entries: Array<SearchEntry>, query: string) {
  if (!normalizeQuery(query)) return []

  return entries
    .map((entry) => ({ entry, score: scoreEntry(entry, query) }))
    .filter((result) => result.score > 0)
    .sort(
      (a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title),
    )
    .map((result) => result.entry)
}

export function getSuggestions(query: string, limit = 6) {
  return rankEntries(allSearchEntries, query).slice(0, limit)
}

export type HighlightPart = {
  value: string
  match: boolean
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function splitHighlight(
  text: string,
  query: string,
): Array<HighlightPart> {
  const terms = [...new Set(queryTerms(query))]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)

  if (terms.length === 0) return [{ value: text, match: false }]

  const regex = new RegExp(`(${terms.join('|')})`, 'gi')
  return text
    .split(regex)
    .filter((part) => part.length > 0)
    .map((part, index) => ({ value: part, match: index % 2 === 1 }))
}
