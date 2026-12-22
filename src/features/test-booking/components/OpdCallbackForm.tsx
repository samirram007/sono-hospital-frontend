import type { FormEvent } from 'react'

import type { OpdCallbackFormValues } from '@/features/test-booking/data/opd-schema'
import { FormFeedback } from '@/components/common/FormFeedback'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { parseForm, useFormState } from '@/core/hooks/use-form-state'
import { doctors, groupDoctorsByDepartment, hospitalInfo } from '@/data/hospital'
import { todayIsoDate } from '@/features/test-booking/data/opd'
import { opdCallbackSchema } from '@/features/test-booking/data/opd-schema'
import {
  FormBackendUnavailableError,
  submitOpdCallback,
} from '@/utils/form-api'

type OpdCallbackFormProps = {
  initialDoctorId?: string
  initialDate?: string
}

function buildInitialValues({
  initialDoctorId,
  initialDate,
}: OpdCallbackFormProps): OpdCallbackFormValues {
  return {
    doctorId: initialDoctorId ?? '',
    firstName: '',
    lastName: '',
    gender: '',
    mobile: '',
    desiredDate: initialDate || todayIsoDate(),
    address: '',
    ageYears: '0',
    ageMonths: '0',
    ageDays: '0',
  }
}

export function OpdCallbackForm(props: OpdCallbackFormProps) {
  const today = todayIsoDate()
  const form = useFormState<OpdCallbackFormValues>(buildInitialValues(props))
  const departmentGroups = groupDoctorsByDepartment(doctors)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { result, errors } = parseForm(opdCallbackSchema, form.values)
    form.setErrors(errors)

    if (!result.success) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    const selectedDoctor = doctors.find(
      (doctor) => doctor.id === result.data.doctorId,
    )

    form.start()
    try {
      await submitOpdCallback({
        ...result.data,
        centre: 'Malda',
        doctorName: selectedDoctor?.name ?? '',
      })
      form.succeed()
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        form.fail(
          `Online callback requests are not connected to a server in this build. Please call ${hospitalInfo.phone} / ${hospitalInfo.phoneAlt} to request a callback.`,
        )
      } else {
        form.fail(
          'Your callback request could not be sent. Please try again or call the hospital.',
        )
      }
    } finally {
      form.finish()
    }
  }

  return (
    <div className="opd-form-card">
      <div className="opd-form-head">
        <span className="opd-form-eyebrow">OPD Request Callback</span>
        <h3>Patient Details</h3>
        <p>
          Share the patient details and our team will call you to confirm the
          OPD appointment.
        </p>
      </div>

      <form className="opd-form php-email-form" noValidate onSubmit={handleSubmit}>
        <div className="opd-form-grid">
          <div className="opd-field opd-field--full">
            <label htmlFor="opd-cb-doctor">
              Doctor Name <span className="opd-required">*</span>
            </label>
            <Select
              id="opd-cb-doctor"
              className={`opd-control ${form.fieldClass('doctorId') ?? ''}`}
              value={form.values.doctorId}
              onChange={form.update('doctorId')}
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

          <div className="opd-field">
            <label htmlFor="opd-cb-first-name">
              First Name <span className="opd-required">*</span>
            </label>
            <Input
              id="opd-cb-first-name"
              type="text"
              className={`opd-control ${form.fieldClass('firstName') ?? ''}`}
              placeholder="Enter First Name"
              value={form.values.firstName}
              onChange={form.update('firstName')}
              aria-invalid={Boolean(form.errors.firstName)}
              required
            />
            {form.errors.firstName && (
              <p className="opd-error">{form.errors.firstName}</p>
            )}
          </div>

          <div className="opd-field">
            <label htmlFor="opd-cb-last-name">
              Last Name <span className="opd-required">*</span>
            </label>
            <Input
              id="opd-cb-last-name"
              type="text"
              className={`opd-control ${form.fieldClass('lastName') ?? ''}`}
              placeholder="Enter Last Name"
              value={form.values.lastName}
              onChange={form.update('lastName')}
              aria-invalid={Boolean(form.errors.lastName)}
              required
            />
            {form.errors.lastName && (
              <p className="opd-error">{form.errors.lastName}</p>
            )}
          </div>

          <div className="opd-field opd-field--full">
            <div className="opd-callback-trio">
              <div className="opd-field">
                <label htmlFor="opd-cb-gender">
                  Gender <span className="opd-required">*</span>
                </label>
                <Select
                  id="opd-cb-gender"
                  className={`opd-control ${form.fieldClass('gender') ?? ''}`}
                  value={form.values.gender}
                  onChange={form.update('gender')}
                  aria-invalid={Boolean(form.errors.gender)}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </Select>
                {form.errors.gender && (
                  <p className="opd-error">{form.errors.gender}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-cb-mobile">
                  Mobile Number <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-cb-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  className={`opd-control ${form.fieldClass('mobile') ?? ''}`}
                  placeholder="Enter 10-digit Mobile Number"
                  value={form.values.mobile}
                  onChange={form.update('mobile')}
                  aria-invalid={Boolean(form.errors.mobile)}
                  required
                />
                {form.errors.mobile && (
                  <p className="opd-error">{form.errors.mobile}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-cb-date">
                  Desire Date <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-cb-date"
                  type="date"
                  min={today}
                  className={`opd-control ${form.fieldClass('desiredDate') ?? ''}`}
                  value={form.values.desiredDate}
                  onChange={form.update('desiredDate')}
                  aria-invalid={Boolean(form.errors.desiredDate)}
                  required
                />
                {form.errors.desiredDate && (
                  <p className="opd-error">{form.errors.desiredDate}</p>
                )}
              </div>
            </div>
          </div>

          <div className="opd-field opd-field--full">
            <label htmlFor="opd-cb-address">
              Address <span className="opd-required">*</span>
            </label>
            <Textarea
              id="opd-cb-address"
              rows={3}
              className={`opd-control ${form.fieldClass('address') ?? ''}`}
              placeholder="Patient's Address"
              value={form.values.address}
              onChange={form.update('address')}
              aria-invalid={Boolean(form.errors.address)}
              required
            />
            {form.errors.address && (
              <p className="opd-error">{form.errors.address}</p>
            )}
          </div>

          <div className="opd-field opd-field--full">
            <div className="opd-age-grid">
              <div className="opd-field">
                <label htmlFor="opd-cb-age-years">
                  Age (Years) <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-cb-age-years"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  className={`opd-control ${form.fieldClass('ageYears') ?? ''}`}
                  placeholder="YYYY"
                  value={form.values.ageYears}
                  onChange={form.update('ageYears')}
                  aria-invalid={Boolean(form.errors.ageYears)}
                  required
                />
                {form.errors.ageYears && (
                  <p className="opd-error">{form.errors.ageYears}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-cb-age-months">
                  Age (Months) <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-cb-age-months"
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  className={`opd-control ${form.fieldClass('ageMonths') ?? ''}`}
                  placeholder="MM"
                  value={form.values.ageMonths}
                  onChange={form.update('ageMonths')}
                  aria-invalid={Boolean(form.errors.ageMonths)}
                  required
                />
                {form.errors.ageMonths && (
                  <p className="opd-error">{form.errors.ageMonths}</p>
                )}
              </div>

              <div className="opd-field">
                <label htmlFor="opd-cb-age-days">
                  Age (Days) <span className="opd-required">*</span>
                </label>
                <Input
                  id="opd-cb-age-days"
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  className={`opd-control ${form.fieldClass('ageDays') ?? ''}`}
                  placeholder="DD"
                  value={form.values.ageDays}
                  onChange={form.update('ageDays')}
                  aria-invalid={Boolean(form.errors.ageDays)}
                  required
                />
                {form.errors.ageDays && (
                  <p className="opd-error">{form.errors.ageDays}</p>
                )}
              </div>
            </div>
          </div>

          <div className="opd-field opd-field--full">
            <FormFeedback
              pending={form.pending}
              message={form.message}
              success={form.success}
              successText="Your callback request has been received. Our team will call you to confirm the appointment."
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
      </form>
    </div>
  )
}
