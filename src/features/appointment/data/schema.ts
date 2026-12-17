import { z } from 'zod'

import { emailField, futureDateField, phoneField } from '@/lib/validation'

export const appointmentSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: emailField('Please enter a valid email address.'),
  phone: phoneField('Please enter a valid phone number.'),
  department: z.string().min(1, 'Please choose a department.'),
  date: futureDateField(
    'Please choose an appointment date.',
    'Please choose today or a future date.',
  ),
  doctor: z.string().min(1, 'Please choose a doctor.'),
  message: z.string(),
})

export type AppointmentFormValues = z.infer<typeof appointmentSchema>
