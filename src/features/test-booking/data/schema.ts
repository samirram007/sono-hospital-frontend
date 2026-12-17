import { z } from 'zod'

import { emailField, futureDateField, phoneField } from '@/lib/validation'

export const testBookingSchema = z
  .object({
    name: z.string().trim().min(2, 'Please enter the patient name.'),
    phone: phoneField('Please enter a valid phone number.'),
    email: z.union([
      z.literal(''),
      emailField('Please enter a valid email address.'),
    ]),
    city: z.string().min(1, 'Please choose a city.'),
    test: z.string().min(1, 'Please choose a test or package.'),
    date: futureDateField(
      'Please choose a preferred date.',
      'Please choose today or a future date.',
    ),
    collection: z.enum(['lab', 'home']),
    address: z.string(),
    message: z.string(),
  })
  .refine(
    (values) =>
      values.collection !== 'home' || values.address.trim().length >= 10,
    {
      path: ['address'],
      message: 'Please enter the full address for home collection.',
    },
  )

export type TestBookingFormValues = z.infer<typeof testBookingSchema>
