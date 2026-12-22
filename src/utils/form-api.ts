export type AppointmentPayload = {
  name: string
  email: string
  phone: string
  department: string
  date: string
  doctor: string
  message: string
}

export type ContactPayload = {
  name: string
  email: string
  subject: string
  message: string
}

export type TestBookingPayload = {
  name: string
  phone: string
  email: string
  city: string
  test: string
  date: string
  collection: 'lab' | 'home'
  address: string
  message: string
}

export type OpdCallbackPayload = {
  doctorId: string
  doctorName: string
  centre: string
  firstName: string
  lastName: string
  gender: string
  mobile: string
  desiredDate: string
  address: string
  ageYears: string
  ageMonths: string
  ageDays: string
}

export type OpdBookingPayload = {
  doctorId: string
  doctorName: string
  centre: string
  date: string
  slot: string
  mobile: string
  otp: string
  title: string
  patientName: string
  ageYears: string
  ageMonths: string
  ageDays: string
  gender: string
  religion: string
  phone: string
  address: string
  landmark: string
  pin: string
  district: string
  state: string
  country: string
}

export type FeedbackPayload = {
  name: string
  email: string
  phone: string
  centre: string
  type: string
  department: string
  rating: string
  message: string
}

export type CareerPayload = {
  post: string
  centre: string
  name: string
  fatherName: string
  dateOfBirth: string
  phone: string
  email: string
  gender: 'Male' | 'Female'
  qualification: string
  experience: string
  remuneration: string
  localAddress: string
  permanentAddress: string
  cvFileName: string
}

export class FormBackendUnavailableError extends Error {
  constructor() {
    super('No form backend is configured')
    this.name = 'FormBackendUnavailableError'
  }
}

const appointmentEndpoint = import.meta.env.VITE_APPOINTMENT_ENDPOINT as
  | string
  | undefined
const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as
  | string
  | undefined
const testBookingEndpoint = import.meta.env.VITE_TEST_BOOKING_ENDPOINT as
  | string
  | undefined
const careerEndpoint = import.meta.env.VITE_CAREER_ENDPOINT as
  | string
  | undefined
const feedbackEndpoint = import.meta.env.VITE_FEEDBACK_ENDPOINT as
  | string
  | undefined
const opdEndpoint = import.meta.env.VITE_OPD_ENDPOINT as string | undefined

async function postJson(endpoint: string, payload: unknown) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
}

export async function submitAppointment(payload: AppointmentPayload) {
  if (!appointmentEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(appointmentEndpoint, payload)
}

export async function submitContactMessage(payload: ContactPayload) {
  if (!contactEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(contactEndpoint, payload)
}

export async function submitTestBooking(payload: TestBookingPayload) {
  if (!testBookingEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(testBookingEndpoint, payload)
}

export async function submitCareerApplication(payload: CareerPayload) {
  if (!careerEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(careerEndpoint, payload)
}

export async function submitFeedback(payload: FeedbackPayload) {
  if (!feedbackEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(feedbackEndpoint, payload)
}

export async function submitOpdCallback(payload: OpdCallbackPayload) {
  if (!opdEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(opdEndpoint, { requestType: 'callback', ...payload })
}

export async function submitOpdBooking(payload: OpdBookingPayload) {
  if (!opdEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(opdEndpoint, { requestType: 'booking', ...payload })
}
