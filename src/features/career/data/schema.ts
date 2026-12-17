import { z } from 'zod'

import { emailField, phoneField } from '@/lib/validation'

export const careerSchema = z.object({
  post: z.string().trim().min(2, 'Please enter the post you are applying for.'),
  centre: z.string().min(1, 'Please choose a centre.'),
  name: z.string().trim().min(2, "Please enter the applicant's full name."),
  fatherName: z.string().trim().min(2, "Please enter the father's name."),
  dateOfBirth: z
    .string()
    .min(1, 'Please enter the date of birth.')
    .refine((value) => {
      const born = new Date(`${value}T00:00:00`)
      if (Number.isNaN(born.getTime())) return false
      const age = (Date.now() - born.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
      return age >= 16 && age <= 80
    }, 'Please enter a valid date of birth.'),
  phone: phoneField('Please enter a valid 10-digit contact number.', {
    exact: 10,
  }),
  email: emailField('Please enter a valid email address.'),
  gender: z.enum(['Male', 'Female'], { message: 'Please select your gender.' }),
  qualification: z
    .string()
    .trim()
    .min(2, 'Please enter your highest qualification.'),
  experience: z.string(),
  remuneration: z
    .string()
    .trim()
    .min(1, 'Please enter your expected remuneration.'),
  localAddress: z.string().trim().min(10, 'Please enter your local address.'),
  permanentAddress: z
    .string()
    .trim()
    .min(10, 'Please enter your permanent address.'),
})

export type CareerFormValues = z.infer<typeof careerSchema>
