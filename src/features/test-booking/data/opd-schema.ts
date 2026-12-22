import { z } from 'zod'

import { futureDateField, phoneField } from '@/lib/validation'

const ageNumber = (label: string, max: number) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, `Please enter ${label}.`)
    .refine(
      (value) => Number(value) <= max,
      `Please enter a valid value for ${label}.`,
    )

const optionalAgeNumber = (label: string, max: number) =>
  z
    .string()
    .trim()
    .refine(
      (value) => value === '' || /^\d+$/.test(value),
      `Please enter ${label} in digits.`,
    )
    .refine(
      (value) => value === '' || Number(value) <= max,
      `Please enter a valid value for ${label}.`,
    )

export const opdCallbackSchema = z
  .object({
    doctorId: z.string().min(1, 'Please choose a doctor.'),
    firstName: z.string().trim().min(2, 'Please enter the first name.'),
    lastName: z.string().trim().min(1, 'Please enter the last name.'),
    gender: z
      .string()
      .refine(
        (value) => value === 'Male' || value === 'Female',
        'Please choose a gender.',
      ),
    mobile: phoneField('Please enter a valid 10-digit mobile number.', {
      exact: 10,
    }),
    desiredDate: futureDateField(
      'Please choose the desired date.',
      'Please choose today or a future date.',
    ),
    address: z.string().trim().min(10, 'Please enter the patient address.'),
    ageYears: ageNumber('age in years', 120),
    ageMonths: ageNumber('age in months', 11),
    ageDays: ageNumber('age in days', 31),
  })
  .refine(
    (values) =>
      Number(values.ageYears) +
        Number(values.ageMonths) +
        Number(values.ageDays) >
      0,
    {
      path: ['ageYears'],
      message: 'Please enter the patient age.',
    },
  )

export const opdBookingSchema = z.object({
  doctorId: z.string().min(1, 'Please choose a doctor.'),
  date: futureDateField(
    'Please choose the appointment date.',
    'Please choose today or a future date.',
  ),
  slot: z.string().min(1, 'Please select a time slot.'),
  mobile: phoneField('Please enter a valid 10-digit mobile number.', {
    exact: 10,
  }),
  otp: z.string().trim().regex(/^\d{4}$/, 'Please enter the 4-digit OTP.'),
})

export const opdPatientSchema = z
  .object({
    title: z.string(),
    patientName: z.string().trim().min(2, 'Please enter the patient name.'),
    ageYears: optionalAgeNumber('age years', 120),
    ageMonths: optionalAgeNumber('age months', 11),
    ageDays: optionalAgeNumber('age days', 31),
    gender: z
      .string()
      .refine(
        (value) => value === 'Male' || value === 'Female' || value === 'Others',
        'Please choose sex.',
      ),
    religion: z.string().min(1, 'Please choose a religion.'),
    phone: z
      .string()
      .trim()
      .refine(
        (value) => value === '' || /^\d{10}$/.test(value),
        'Please enter a valid 10-digit phone number.',
      ),
    address: z.string().trim().min(5, 'Please enter the patient address.'),
    landmark: z.string().trim(),
    pin: z.string().trim().regex(/^\d{6}$/, 'Please enter a 6-digit PIN code.'),
    district: z.string().trim().min(2, 'Please enter the district.'),
    state: z.string().trim().min(2, 'Please enter the state.'),
    country: z.string().trim().min(2, 'Please enter the country.'),
  })
  .refine(
    (values) =>
      Number(values.ageYears || 0) +
        Number(values.ageMonths || 0) +
        Number(values.ageDays || 0) >
      0,
    {
      path: ['ageYears'],
      message: 'Please enter the patient age.',
    },
  )

export type OpdCallbackFormValues = z.input<typeof opdCallbackSchema>

export type OpdBookingFormValues = z.input<typeof opdBookingSchema> &
  z.input<typeof opdPatientSchema>

export type OpdPatientFormValues = z.input<typeof opdPatientSchema>
