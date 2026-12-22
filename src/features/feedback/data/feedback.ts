import type { FeedbackFormValues } from './schema'

export type StoredFeedback = FeedbackFormValues & {
  id: string
  reference: string
  createdAt: string
}

export const feedbackTypes = [
  'Compliment',
  'Suggestion',
  'Complaint',
  'General Feedback',
] as const

export const feedbackCentres = [
  'Sonoscan Hospital, Malda',
  'Sonoscan, Kolkata',
  'Sonoscan, Balurghat',
  'Sonoscan, Gangarampur',
  'Park Clinic, Kolkata',
] as const

export const ratingLabels: Record<string, string> = {
  '1': 'Very poor',
  '2': 'Poor',
  '3': 'Average',
  '4': 'Good',
  '5': 'Excellent',
}

const STORAGE_KEY = 'sonoscan.feedback.v1'
const MAX_SAVED_ENTRIES = 20

function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `fb-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function createReference(date: Date) {
  const datePart = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('')
  const timePart = date.getTime().toString(36).slice(-5).toUpperCase()
  return `FB-${datePart}-${timePart}`
}

function isStoredFeedback(value: unknown): value is StoredFeedback {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Partial<StoredFeedback>
  return (
    typeof item.id === 'string' &&
    typeof item.reference === 'string' &&
    typeof item.createdAt === 'string' &&
    typeof item.message === 'string'
  )
}

export function loadFeedbackEntries(): Array<StoredFeedback> {
  if (typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isStoredFeedback).slice(0, MAX_SAVED_ENTRIES)
  } catch {
    return []
  }
}

export function saveFeedbackEntry(input: FeedbackFormValues): StoredFeedback {
  const now = new Date()
  const entry: StoredFeedback = {
    ...input,
    id: createId(),
    reference: createReference(now),
    createdAt: now.toISOString(),
  }
  const entries = [entry, ...loadFeedbackEntries()].slice(
    0,
    MAX_SAVED_ENTRIES,
  )
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  return entry
}

export function removeFeedbackEntry(id: string): Array<StoredFeedback> {
  const entries = loadFeedbackEntries().filter((entry) => entry.id !== id)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  return entries
}

export function formatFeedbackDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
