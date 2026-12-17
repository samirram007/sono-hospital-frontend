import { z } from 'zod'

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Email schema shared by the appointment, contact, booking and career forms. */
export function emailField(message: string) {
  return z.string().trim().regex(emailPattern, message)
}

/** Phone schema that checks the number of digits. */
export function phoneField(
  message: string,
  { min = 7, exact }: { min?: number; exact?: number } = {},
) {
  return z.string().refine((value) => {
    const digits = value.replace(/\D/g, '').length
    return exact ? digits === exact : digits >= min
  }, message)
}

/** Date schema that needs a value and rejects a day before today. */
export function futureDateField(requiredMessage: string, pastMessage: string) {
  return z
    .string()
    .min(1, requiredMessage)
    .refine((value) => {
      const chosen = new Date(`${value}T00:00:00`)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return chosen >= today
    }, pastMessage)
}
