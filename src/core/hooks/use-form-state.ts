import { useState } from 'react'
import type { ZodType } from 'zod'

export type FieldErrors<T> = Partial<Record<keyof T, string>>

/** Runs a Zod schema and returns the first error message for each field. */
export function parseForm<T>(schema: ZodType<T>, values: unknown) {
  const result = schema.safeParse(values)
  const errors: FieldErrors<T> = {}

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof T | undefined
      if (field && !errors[field]) errors[field] = issue.message
    }
  }

  return { result, errors }
}

/**
 * Shared state for the site forms: values, field errors, messages and the
 * pending and success flags. Every form uses this so submit logic stays small.
 */
export function useFormState<T extends Record<string, string>>(
  initialValues: T,
) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FieldErrors<T>>({})
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [pending, setPending] = useState(false)

  const update = (field: keyof T) => (event: { target: { value: string } }) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setMessage('')
    setSuccess(false)
  }

  const fieldClass = (field: keyof T) =>
    errors[field] ? 'is-invalid' : undefined

  const start = () => {
    setMessage('')
    setSuccess(false)
    setPending(true)
  }

  const fail = (text: string) => {
    setSuccess(false)
    setMessage(text)
  }

  const succeed = () => {
    setValues(initialValues)
    setSuccess(true)
  }

  const finish = () => setPending(false)

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setMessage('')
    setSuccess(false)
    setPending(false)
  }

  return {
    values,
    errors,
    setErrors,
    message,
    success,
    pending,
    update,
    fieldClass,
    start,
    fail,
    succeed,
    finish,
    reset,
  }
}
