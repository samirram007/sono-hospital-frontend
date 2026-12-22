import { Check, Clock } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import type { OpdBookingFormValues } from '@/features/test-booking/data/opd-schema'
import { FormFeedback } from '@/components/common/FormFeedback'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { parseForm, useFormState } from '@/core/hooks/use-form-state'
import { doctors, groupDoctorsByDepartment, hospitalInfo } from '@/data/hospital'
import { formatOpdDate, getDayCode, todayIsoDate } from '@/features/test-booking/data/opd'
import { opdBookingSchema, opdPatientSchema } from '@/features/test-booking/data/opd-schema'
import {
  FormBackendUnavailableError,
  submitOpdBooking,
} from '@/utils/form-api'

type OpdBookingFormProps = {
  initialDoctorId?: string
  initialDate?: string
}

const sexOptions = ['Male', 'Female', 'Others'] as const

function buildInitialValues({
  initialDoctorId,
  initialDate,
}: OpdBookingFormProps): OpdBookingFormValues {
  return {
    doctorId: initialDoctorId ?? '',
    date: initialDate || todayIsoDate(),
    slot: '',
    mobile: '',
    otp: '',
    title: '',
    patientName: '',
    ageYears: '',
    ageMonths: '',
    ageDays: '',
    gender: 'Male',
    religion: '',
    phone: '',
    address: '',
    landmark: '',
    pin: '',
    district: '',
    state: '',
    country: '',
  }
}

export function OpdBookingForm(props: OpdBookingFormProps) {
  const today = todayIsoDate()
  const form = useFormState<OpdBookingFormValues>(buildInitialValues(props))
  const departmentGroups = groupDoctorsByDepartment(doctors)
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [otpMessage, setOtpMessage] = useState('')

  const selectedDoctor = doctors.find(
    (doctor) => doctor.id === form.values.doctorId,
  )
  const dayCode = getDayCode(form.values.date)
  const availableSlots = selectedDoctor
    ? Array.from(
        new Set(
          selectedDoctor.schedule
            .filter((slot) => slot.day === dayCode)
            .map((slot) => slot.time),
        ),
      )
    : []

  const setField = (field: keyof OpdBookingFormValues, value: string) => {
    form.update(field)({ target: { value } })
  }

  const resetVerification = () => {
    setOtpSent(false)
    setOtpVerified(false)
    setOtpMessage('')
    setField('otp', '')
  }

  const handleSendOtp = () => {
    const digits = form.values.mobile.replace(/\D/g, '')
    if (digits.length !== 10) {
      form.setErrors((current) => ({
        ...current,
        mobile: 'Please enter a valid 10-digit mobile number.',
      }))
      return
    }

    form.setErrors((current) => ({ ...current, mobile: undefined }))
    form.fail('')
    setOtpSent(true)
    setOtpVerified(false)
    setField('otp', '')
    setOtpMessage(
      'OTP sending is not connected to a server in this build. Enter any 4 digits to continue to patient details.',
    )
  }

  const handleVerifyOtp = () => {
    if (!otpSent) {
      form.setErrors((current) => ({
        ...current,
        otp: 'Please tap Send OTP first.',
      }))
      return
    }

    const parsed = parseForm(opdBookingSchema, form.values)
    const nextErrors = { ...parsed.errors }

    if (
      parsed.result.success &&
      !availableSlots.includes(parsed.result.data.slot)
    ) {
      nextErrors.slot = 'Please select a time slot available on the chosen date.'
    }

    form.setErrors(nextErrors)
    if (!parsed.result.success || nextErrors.slot) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    form.fail('')
    setOtpVerified(true)
  }

  const handleEditStepOne = () => {
    setOtpVerified(false)
    setOtpSent(false)
    setOtpMessage('')
    setField('otp', '')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const slotParsed = parseForm(opdBookingSchema, form.values)
    const patientParsed = parseForm(opdPatientSchema, form.values)
    const errors = { ...slotParsed.errors, ...patientParsed.errors }

    if (
      slotParsed.result.success &&
      !availableSlots.includes(slotParsed.result.data.slot)
    ) {
      errors.slot = 'Please select a time slot available on the chosen date.'
    }

    form.setErrors(errors)
    if (
      !slotParsed.result.success ||
      !patientParsed.result.success ||
      errors.slot
    ) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    const patient = patientParsed.result.data

    form.start()
    try {
      await submitOpdBooking({
        ...slotParsed.result.data,
        doctorName: selectedDoctor?.name ?? '',
        centre: selectedDoctor?.branch || 'Malda',
        title: patient.title,
        patientName: patient.patientName,
        ageYears: patient.ageYears,
        ageMonths: patient.ageMonths,
        ageDays: patient.ageDays,
        gender: patient.gender,
        religion: patient.religion,
        phone: patient.phone,
        address: patient.address,
        landmark: patient.landmark,
        pin: patient.pin,
        district: patient.district,
        state: patient.state,
        country: patient.country,
      })
      form.succeed()
      setOtpVerified(false)
      setOtpSent(false)
      setOtpMessage('')
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        form.fail(
          `Online slot booking is not connected to a server in this build. Please call ${hospitalInfo.phone} / ${hospitalInfo.phoneAlt} to confirm your slot.`,
        )
      } else {
        form.fail(
          'Your booking could not be submitted. Please try again or call the hospital.',
        )
      }
    } finally {
      form.finish()
    }
  }

  return (
    <div className="opd-form-card">
      <div className="opd-form-head">
        <span className="opd-form-eyebrow">Advance Doctor Booking</span>
        <h3>
          {selectedDoctor
            ? `Book your consultation with Dr. ${selectedDoctor.name}`
            : 'Book your consultation'}
        </h3>
        <p>
          {otpVerified
            ? "Enter the new patient's details to complete the appointment request."
            : 'Select the time slot for your chosen date, then verify the mobile number with OTP.'}
        </p>
      </div>

      <form className="opd-form php-email-form" noValidate onSubmit={handleSubmit}>
        {!otpVerified ? (
          <div className="opd-form-grid">
            <div className="opd-field opd-field--full">
              <label htmlFor="opd-book-doctor">
                Doctor Name <span className="opd-required">*</span>
              </label>
              <Select
                id="opd-book-doctor"
                className={`opd-control ${form.fieldClass('doctorId') ?? ''}`}
                value={form.values.doctorId}
                onChange={(event) => {
                  setField('doctorId', event.target.value)
                  setField('slot', '')
                  resetVerification()
                }}
                aria-invalid={Boolean(form.errors.doctorId)}
                required
              >
                <option value="">Select Doctor</option>
                {departmentGroups.map((group) => (
                  <optgroup key={group.id} label={group.name}>
                    {group.doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} — {doctor.specialty}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </Select>
              {form.errors.doctorId && (
                <p className="opd-error">{form.errors.doctorId}</p>
              )}
            </div>

            {selectedDoctor && (
              <div className="opd-selected-doctor">
                <strong>{selectedDoctor.name}</strong>
                <span>
                  {selectedDoctor.specialty} · {selectedDoctor.department} ·{' '}
                  {selectedDoctor.branch}
                </span>
              </div>
            )}

            <div className="opd-field">
              <label htmlFor="opd-book-date">
                Selected Date <span className="opd-required">*</span>
              </label>
              <Input
                id="opd-book-date"
                type="date"
                min={today}
                className={`opd-control ${form.fieldClass('date') ?? ''}`}
                value={form.values.date}
                onChange={(event) => {
                  setField('date', event.target.value)
                  setField('slot', '')
                  resetVerification()
                }}
                aria-invalid={Boolean(form.errors.date)}
                required
              />
              {form.values.date && (
                <p className="opd-field-hint">
                  Picked date: {formatOpdDate(form.values.date)}
                </p>
              )}
              {form.errors.date && (
                <p className="opd-error">{form.errors.date}</p>
              )}
            </div>

            <div className="opd-field">
              <label id="opd-slot-label">
                Select Time Slot <span className="opd-required">*</span>
              </label>
              {!selectedDoctor ? (
                <p className="opd-slot-hint">
                  Choose a doctor to see available OPD slots.
                </p>
              ) : availableSlots.length === 0 ? (
                <p className="opd-slot-empty">
                  No OPD slot is listed for this doctor on{' '}
                  {form.values.date
                    ? formatOpdDate(form.values.date)
                    : 'this date'}
                  . Choose another date or request a callback.
                </p>
              ) : (
                <div
                  className="opd-slot-grid"
                  role="group"
                  aria-labelledby="opd-slot-label"
                >
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`opd-slot${form.values.slot === slot ? ' active' : ''}`}
                      aria-pressed={form.values.slot === slot}
                      onClick={() => setField('slot', slot)}
                    >
                      <Clock
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      {slot}
                    </button>
                  ))}
                </div>
              )}
              {form.errors.slot && (
                <p className="opd-error">{form.errors.slot}</p>
              )}
            </div>

            <div className="opd-field opd-field--full">
              <label htmlFor="opd-book-mobile">
                Enter Patient's Mobile Number{' '}
                <span className="opd-required">*</span>
              </label>
              <div className="opd-mobile-row">
                <Input
                  id="opd-book-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  className={`opd-control ${form.fieldClass('mobile') ?? ''}`}
                  placeholder="Enter 10-digit Mobile Number"
                  value={form.values.mobile}
                  onChange={(event) => {
                    setField('mobile', event.target.value)
                    setOtpSent(false)
                    setOtpVerified(false)
                    setOtpMessage('')
                    setField('otp', '')
                  }}
                  aria-invalid={Boolean(form.errors.mobile)}
                  required
                />
                <button
                  type="button"
                  className="opd-otp-button"
                  onClick={handleSendOtp}
                >
                  {otpSent ? 'Resend OTP' : 'Send OTP'}
                </button>
              </div>
              {form.errors.mobile && (
                <p className="opd-error">{form.errors.mobile}</p>
              )}
              {otpMessage && (
                <p className="opd-otp-notice" role="status">
                  {otpMessage}
                </p>
              )}
            </div>

            <div className="opd-field opd-field--full">
              <label htmlFor="opd-book-otp">
                OTP <span className="opd-required">*</span>
              </label>
              <Input
                id="opd-book-otp"
                type="text"
                inputMode="numeric"
                maxLength={4}
                className={`opd-control ${form.fieldClass('otp') ?? ''}`}
                placeholder={
                  otpSent ? 'Enter 4-digit OTP' : 'Send OTP to enter code'
                }
                value={form.values.otp}
                onChange={form.update('otp')}
                aria-invalid={Boolean(form.errors.otp)}
                disabled={!otpSent}
                required
              />
              {form.errors.otp && (
                <p className="opd-error">{form.errors.otp}</p>
              )}
            </div>

            <div className="opd-field opd-field--full">
              <FormFeedback
                pending={false}
                message={form.message}
                success={false}
                successText=""
              />
              <Button
                type="button"
                variant="ghost"
                className="opd-submit"
                onClick={handleVerifyOtp}
              >
                Verify OTP &amp; Continue
              </Button>
            </div>
          </div>
        ) : (
          <div className="opd-booking-step2">
            <div className="opd-verified-summary">
              <span className="opd-verified-icon" aria-hidden="true">
                <Check className="h-[1em] w-[1em]" strokeWidth={2} />
              </span>
              <div className="opd-verified-text">
                <strong>Mobile number verified</strong>
                <p>
                  {selectedDoctor ? selectedDoctor.name : 'Doctor'} ·{' '}
                  {form.values.date ? formatOpdDate(form.values.date) : ''} ·{' '}
                  {form.values.slot}
                </p>
                <p>Patient mobile: {form.values.mobile}</p>
              </div>
              <button
                type="button"
                className="opd-edit-btn"
                onClick={handleEditStepOne}
              >
                Edit Slot / Mobile
              </button>
            </div>

            <div className="opd-patient-head">
              <span className="opd-form-eyebrow">New Patient</span>
              <h4>Enter patient's details</h4>
            </div>

            <div className="opd-form-grid">
              <div className="opd-field">
                <label htmlFor="opd-book-title">Title</label>
                <Select
                  id="opd-book-title"
                  className="opd-control"
                  value={form.values.title}
                  onChange={form.update('title')}
                >
                  <option value="">Select Title</option>
                  <option value="Mr.">Mr.</option>
                  <option value="Mrs.">Mrs.</option>
                  <option value="Ms.">Ms.</option>
                  <option value="Master">Master</option>
                  <option value="Baby">Baby</option>
                </Select>
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-name">
                  Name <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-book-name"
                  type="text"
                  className={`opd-control ${form.fieldClass('patientName') ?? ''}`}
                  placeholder="Enter patient name"
                  value={form.values.patientName}
                  onChange={form.update('patientName')}
                  aria-invalid={Boolean(form.errors.patientName)}
                  required
                />
                {form.errors.patientName && (
                  <p className="opd-error">{form.errors.patientName}</p>
                )}
              </div>

              <div className="opd-field opd-field--full">
                <span className="opd-age-label">
                  Age <span className="opd-required">*</span>
                </span>
                <div className="opd-age-grid">
                  <Input
                    id="opd-book-age-years"
                    type="text"
                    inputMode="numeric"
                    maxLength={3}
                    className={`opd-control ${form.fieldClass('ageYears') ?? ''}`}
                    placeholder="Years"
                    aria-label="Age in years"
                    value={form.values.ageYears}
                    onChange={form.update('ageYears')}
                    aria-invalid={Boolean(form.errors.ageYears)}
                  />
                  <Input
                    id="opd-book-age-months"
                    type="text"
                    inputMode="numeric"
                    maxLength={2}
                    className={`opd-control ${form.fieldClass('ageMonths') ?? ''}`}
                    placeholder="Months"
                    aria-label="Age in months"
                    value={form.values.ageMonths}
                    onChange={form.update('ageMonths')}
                    aria-invalid={Boolean(form.errors.ageMonths)}
                  />
                  <Input
                    id="opd-book-age-days"
                    type="text"
                    inputMode="numeric"
                    maxLength={2}
                    className={`opd-control ${form.fieldClass('ageDays') ?? ''}`}
                    placeholder="Days"
                    aria-label="Age in days"
                    value={form.values.ageDays}
                    onChange={form.update('ageDays')}
                    aria-invalid={Boolean(form.errors.ageDays)}
                  />
                </div>
                {form.errors.ageYears && (
                  <p className="opd-error">{form.errors.ageYears}</p>
                )}
                {form.errors.ageMonths && (
                  <p className="opd-error">{form.errors.ageMonths}</p>
                )}
                {form.errors.ageDays && (
                  <p className="opd-error">{form.errors.ageDays}</p>
                )}
              </div>

              <div className="opd-field opd-field--full">
                <span className="opd-age-label">
                  Sex <span className="opd-required">*</span>
                </span>
                <div className="opd-radio-group" role="radiogroup" aria-label="Sex">
                  {sexOptions.map((option) => (
                    <label
                      key={option}
                      className={`opd-radio${form.values.gender === option ? ' active' : ''}`}
                    >
                      <input
                        type="radio"
                        name="opd-gender"
                        value={option}
                        checked={form.values.gender === option}
                        onChange={form.update('gender')}
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {form.errors.gender && (
                  <p className="opd-error">{form.errors.gender}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-religion">
                  Religion <span className="opd-required">*</span>
                </label>
                <Select
                  id="opd-book-religion"
                  className={`opd-control ${form.fieldClass('religion') ?? ''}`}
                  value={form.values.religion}
                  onChange={form.update('religion')}
                  aria-invalid={Boolean(form.errors.religion)}
                  required
                >
                  <option value="">Select Religion</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Christian">Christian</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Buddhist">Buddhist</option>
                  <option value="Jain">Jain</option>
                  <option value="Other">Other</option>
                </Select>
                {form.errors.religion && (
                  <p className="opd-error">{form.errors.religion}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-mobile-readonly">Mobile</label>
                <Input
                  id="opd-book-mobile-readonly"
                  type="tel"
                  className="opd-control"
                  value={form.values.mobile}
                  readOnly
                  aria-readonly="true"
                />
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-phone">Phone</label>
                <Input
                  id="opd-book-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  className={`opd-control ${form.fieldClass('phone') ?? ''}`}
                  placeholder="Alternate phone (optional)"
                  value={form.values.phone}
                  onChange={form.update('phone')}
                  aria-invalid={Boolean(form.errors.phone)}
                />
                {form.errors.phone && (
                  <p className="opd-error">{form.errors.phone}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-landmark">Landmark</label>
                <Input
                  id="opd-book-landmark"
                  type="text"
                  className="opd-control"
                  placeholder="Nearby landmark (optional)"
                  value={form.values.landmark}
                  onChange={form.update('landmark')}
                />
              </div>

              <div className="opd-field opd-field--full">
                <label htmlFor="opd-book-address">
                  Address <span className="opd-required">*</span>
                </label>
                <Textarea
                  id="opd-book-address"
                  rows={2}
                  className={`opd-control ${form.fieldClass('address') ?? ''}`}
                  placeholder="House, street, area"
                  value={form.values.address}
                  onChange={form.update('address')}
                  aria-invalid={Boolean(form.errors.address)}
                  required
                />
                {form.errors.address && (
                  <p className="opd-error">{form.errors.address}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-pin">
                  Pin <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-book-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  className={`opd-control ${form.fieldClass('pin') ?? ''}`}
                  placeholder="PIN code"
                  value={form.values.pin}
                  onChange={form.update('pin')}
                  aria-invalid={Boolean(form.errors.pin)}
                  required
                />
                {form.errors.pin && (
                  <p className="opd-error">{form.errors.pin}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-district">
                  District <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-book-district"
                  type="text"
                  className={`opd-control ${form.fieldClass('district') ?? ''}`}
                  placeholder="District"
                  value={form.values.district}
                  onChange={form.update('district')}
                  aria-invalid={Boolean(form.errors.district)}
                  required
                />
                {form.errors.district && (
                  <p className="opd-error">{form.errors.district}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-state">
                  State <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-book-state"
                  type="text"
                  className={`opd-control ${form.fieldClass('state') ?? ''}`}
                  placeholder="State"
                  value={form.values.state}
                  onChange={form.update('state')}
                  aria-invalid={Boolean(form.errors.state)}
                  required
                />
                {form.errors.state && (
                  <p className="opd-error">{form.errors.state}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-book-country">
                  Country <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-book-country"
                  type="text"
                  className={`opd-control ${form.fieldClass('country') ?? ''}`}
                  placeholder="Country"
                  value={form.values.country}
                  onChange={form.update('country')}
                  aria-invalid={Boolean(form.errors.country)}
                  required
                />
                {form.errors.country && (
                  <p className="opd-error">{form.errors.country}</p>
                )}
              </div>

              <div className="opd-field opd-field--full">
                <FormFeedback
                  pending={form.pending}
                  message={form.message}
                  success={form.success}
                  successText="Your OPD booking request has been received. Our team will call you to confirm."
                />
                <Button
                  type="submit"
                  variant="ghost"
                  className="opd-submit opd-submit--compact"
                  disabled={form.pending}
                >
                  Submit
                </Button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
