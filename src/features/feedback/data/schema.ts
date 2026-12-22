import { z } from 'zod'

import { emailField, phoneField } from '@/lib/validation'

export const FEEDBACK_MESSAGE_MAX = 2000

export const feedbackSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: emailField('Please enter a valid email address.'),
  phone: z.union([
    z.literal(''),
    phoneField('Please enter a valid phone number.'),
  ]),
  centre: z.string().min(1, 'Please choose a centre.'),
  type: z.string().min(1, 'Please choose the feedback type.'),
  department: z.string(),
  rating: z
    .string()
    .min(1, 'Please choose a rating.')
    .refine(
      (value) => ['1', '2', '3', '4', '5'].includes(value),
      'Please choose a rating.',
    ),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter your feedback in at least 10 characters.')
    .max(
      FEEDBACK_MESSAGE_MAX,
      `Please keep your feedback within ${FEEDBACK_MESSAGE_MAX} characters.`,
    ),
})

export type FeedbackFormValues = z.infer<typeof feedbackSchema>
