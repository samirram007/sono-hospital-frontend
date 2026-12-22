import { useEffect, useState } from 'react'
import { Send, Star, Trash2 } from 'lucide-react'
import type { FormEvent } from 'react'

import type { StoredFeedback } from '@/features/feedback/data/feedback'
import type { FeedbackFormValues } from '@/features/feedback/data/schema'
import { FormFeedback } from '@/components/common/FormFeedback'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { parseForm, useFormState } from '@/core/hooks/use-form-state'
import { groupDoctorsByDepartment, hospitalInfo } from '@/data/hospital'
import {
  feedbackCentres,
  feedbackTypes,
  formatFeedbackDate,
  loadFeedbackEntries,
  ratingLabels,
  removeFeedbackEntry,
  saveFeedbackEntry,
} from '@/features/feedback/data/feedback'
import {
  FEEDBACK_MESSAGE_MAX,
  feedbackSchema,
} from '@/features/feedback/data/schema'
import {
  FormBackendUnavailableError,
  submitFeedback,
} from '@/utils/form-api'

const initialValues: FeedbackFormValues = {
  name: '',
  email: '',
  phone: '',
  centre: '',
  type: '',
  department: '',
  rating: '',
  message: '',
}

const clearFormText = 'All fields will be reset. Are you sure?'

const ratingValues = ['1', '2', '3', '4', '5'] as const

export function FeedbackForm() {
  const form = useFormState(initialValues)
  const departmentGroups = groupDoctorsByDepartment()
  const [entries, setEntries] = useState<Array<StoredFeedback>>([])
  const [latestReference, setLatestReference] = useState('')

  useEffect(() => {
    setEntries(loadFeedbackEntries())
  }, [])

  const setRating = (value: string) => {
    form.update('rating')({ target: { value } })
  }

  const handleClearForm = () => {
    if (window.confirm(clearFormText)) {
      form.reset()
    }
  }

  const handleRemove = (id: string) => {
    try {
      setEntries(removeFeedbackEntry(id))
    } catch {
      // Ignore local storage errors while removing history.
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { result, errors } = parseForm(feedbackSchema, form.values)
    form.setErrors(errors)

    if (!result.success) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    form.start()
    try {
      let delivered = false
      try {
        await submitFeedback(result.data)
        delivered = true
      } catch (error) {
        if (!(error instanceof FormBackendUnavailableError)) {
          form.fail(
            `Your feedback could not be submitted. Please try again or call ${hospitalInfo.phone}.`,
          )
          return
        }
      }

      let record: StoredFeedback | undefined
      try {
        record = saveFeedbackEntry(result.data)
      } catch {
        if (!delivered) {
          form.fail(
            `Your feedback could not be saved on this device. Please email ${hospitalInfo.email} or call ${hospitalInfo.phone}.`,
          )
          return
        }
      }

      if (record) {
        setEntries((current) => [record, ...current].slice(0, 20))
        setLatestReference(record.reference)
      }
      form.succeed()
    } finally {
      form.finish()
    }
  }

  return (
    <div className="feedback-form-wrap">
      <form
        className="php-email-form feedback-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="flex flex-wrap -mx-3">
          <div className="px-3 w-full md:w-1/2">
            <Input
              type="text"
              name="name"
              className={form.fieldClass('name')}
              placeholder="Your Name *"
              aria-label="Your name"
              value={form.values.name}
              onChange={form.update('name')}
              aria-invalid={Boolean(form.errors.name)}
              required
            />
          </div>

          <div className="px-3 w-full md:w-1/2">
            <Input
              type="email"
              name="email"
              className={form.fieldClass('email')}
              placeholder="Email Address *"
              aria-label="Email address"
              value={form.values.email}
              onChange={form.update('email')}
              aria-invalid={Boolean(form.errors.email)}
              required
            />
          </div>

          <div className="px-3 w-full md:w-1/2">
            <Input
              type="tel"
              name="phone"
              className={form.fieldClass('phone')}
              placeholder="Phone Number (optional)"
              aria-label="Phone number"
              value={form.values.phone}
              onChange={form.update('phone')}
              aria-invalid={Boolean(form.errors.phone)}
            />
          </div>

          <div className="px-3 w-full md:w-1/2">
            <Select
              name="centre"
              className={form.fieldClass('centre')}
              aria-label="Select centre"
              value={form.values.centre}
              onChange={form.update('centre')}
              aria-invalid={Boolean(form.errors.centre)}
              required
            >
              <option value="">Select Centre *</option>
              {feedbackCentres.map((centre) => (
                <option key={centre} value={centre}>
                  {centre}
                </option>
              ))}
            </Select>
          </div>

          <div className="px-3 w-full md:w-1/2">
            <Select
              name="type"
              className={form.fieldClass('type')}
              aria-label="Feedback type"
              value={form.values.type}
              onChange={form.update('type')}
              aria-invalid={Boolean(form.errors.type)}
              required
            >
              <option value="">Select Feedback Type *</option>
              {feedbackTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </div>

          <div className="px-3 w-full md:w-1/2">
            <Select
              name="department"
              className={form.fieldClass('department')}
              aria-label="Department (optional)"
              value={form.values.department}
              onChange={form.update('department')}
            >
              <option value="">Department (optional)</option>
              {departmentGroups.map((group) => (
                <option key={group.id} value={group.name}>
                  {group.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="px-3 w-full">
            <span className="feedback-label" id="feedback-rating-label">
              Overall Experience *
            </span>
            <div
              className={`feedback-rating${form.errors.rating ? ' is-invalid' : ''}`}
              role="radiogroup"
              aria-labelledby="feedback-rating-label"
              aria-invalid={Boolean(form.errors.rating)}
            >
              <div className="feedback-stars">
                {ratingValues.map((value) => {
                  const active = Number(form.values.rating) >= Number(value)
                  const selected = form.values.rating === value
                  return (
                    <button
                      type="button"
                      key={value}
                      role="radio"
                      aria-checked={selected}
                      aria-label={`${value} star${value === '1' ? '' : 's'} - ${ratingLabels[value]}`}
                      className={`feedback-star${active ? ' active' : ''}`}
                      onClick={() => setRating(value)}
                    >
                      <Star
                        className="h-[1.25em] w-[1.25em]"
                        strokeWidth={1.8}
                        fill={active ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  )
                })}
              </div>
              <span className="feedback-rating-text">
                {form.values.rating
                  ? ratingLabels[form.values.rating]
                  : 'Select a rating'}
              </span>
            </div>
            {form.errors.rating && (
              <p className="feedback-field-error" role="alert">
                {form.errors.rating}
              </p>
            )}
          </div>

          <div className="px-3 w-full">
            <Textarea
              name="message"
              rows={6}
              className={form.fieldClass('message')}
              placeholder="Tell us about your experience, suggestion or concern *"
              aria-label="Your feedback"
              value={form.values.message}
              onChange={form.update('message')}
              aria-invalid={Boolean(form.errors.message)}
              maxLength={FEEDBACK_MESSAGE_MAX}
              required
            />
            <p className={
  `feedback-char-count ${form.values.message.length > FEEDBACK_MESSAGE_MAX * 0.9 ? 'error' : form.values.message.length > FEEDBACK_MESSAGE_MAX * 0.8 ? 'warning' : ''}`
  }>
              {form.values.message.length} / {FEEDBACK_MESSAGE_MAX} characters
            </p>
          </div>

          <div className="px-3 w-full">
            <FormFeedback
              pending={form.pending}
              message={form.message}
              success={form.success}
              successText={
                latestReference
                  ? `Thank you for your feedback. Your reference number is ${latestReference}.`
                  : 'Thank you for your feedback.'
              }
            />
          </div>

          <div className="px-3 w-full">
            <Button
              type="button"
              variant="ghost"
              className="clear-form-btn"
              onClick={handleClearForm}
              disabled={form.pending}
            >
              Clear
              <Trash2
                className="h-[0.8em] w-[0.8em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Button>
            <Button
              type="submit"
              variant="ghost"
              className="btn-submit feedback-submit"
              disabled={form.pending}
            >
              <Send
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Submit Feedback
            </Button>
          </div>
        </div>
      </form>

      {entries.length > 0 && (
        <div className="feedback-history">
          <div className="feedback-history-header">
            <h3>Recent Feedback From This Device</h3>
            <p>
              Saved in this browser. Keep the reference number for follow-up.
            </p>
          </div>
          <ul className="feedback-history-list">
            {entries.map((entry) => (
              <li key={entry.id} className="feedback-history-item">
                <div className="feedback-history-top">
                  <div>
                    <span className="feedback-history-ref">
                      {entry.reference}
                    </span>
                    <span className="feedback-history-meta">
                      {entry.centre} · {entry.type}
                      {entry.department ? ` · ${entry.department}` : ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="feedback-history-remove"
                    onClick={() => handleRemove(entry.id)}
                    aria-label={`Remove feedback ${entry.reference}`}
                  >
                    <Trash2
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                <div
                  className="feedback-history-rating"
                  aria-label={`Rating: ${entry.rating} out of 5`}
                >
                  {ratingValues.map((value) => (
                    <Star
                      key={value}
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      fill={
                        Number(entry.rating) >= Number(value)
                          ? 'currentColor'
                          : 'none'
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="feedback-history-message">{entry.message}</p>
                <span className="feedback-history-date">
                  {formatFeedbackDate(entry.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
