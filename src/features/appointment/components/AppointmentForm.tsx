import type { FormEvent } from 'react'

import type { AppointmentPayload } from '@/utils/form-api'
import { FormFeedback } from '@/components/common/FormFeedback'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { parseForm, useFormState } from '@/core/hooks/use-form-state'
import { departments, doctors, hospitalInfo } from '@/data/hospital'
import { appointmentSchema } from '@/features/appointment/data/schema'
import {
  FormBackendUnavailableError,
  submitAppointment,
} from '@/utils/form-api'

const initialValues: AppointmentPayload = {
  name: '',
  email: '',
  phone: '',
  department: '',
  date: '',
  doctor: '',
  message: '',
}

export function AppointmentForm() {
  const form = useFormState<AppointmentPayload>(initialValues)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { result, errors } = parseForm(appointmentSchema, form.values)
    form.setErrors(errors)

    if (!result.success) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    form.start()
    try {
      await submitAppointment(result.data)
      form.succeed()
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        form.fail(
          `Online booking is not connected to a server in this build. Please call ${hospitalInfo.phone} / ${hospitalInfo.phoneAlt} to schedule your appointment.`,
        )
      } else {
        form.fail('Your appointment could not be submitted. Please try again.')
      }
    } finally {
      form.finish()
    }
  }

  return (
    <form className="php-email-form" noValidate onSubmit={handleSubmit}>
      <div className="flex flex-wrap -mx-3 gap-y-6">
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            name="name"
            className={form.fieldClass('name')}
            placeholder="Full Name"
            value={form.values.name}
            onChange={form.update('name')}
            aria-invalid={Boolean(form.errors.name)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="email"
            name="email"
            className={form.fieldClass('email')}
            placeholder="Email Address"
            value={form.values.email}
            onChange={form.update('email')}
            aria-invalid={Boolean(form.errors.email)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="tel"
            name="phone"
            className={form.fieldClass('phone')}
            placeholder="Phone Number"
            value={form.values.phone}
            onChange={form.update('phone')}
            aria-invalid={Boolean(form.errors.phone)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="department"
            className={form.fieldClass('department')}
            value={form.values.department}
            onChange={form.update('department')}
            aria-invalid={Boolean(form.errors.department)}
            required
          >
            <option value="">Select Department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="date"
            name="date"
            className={form.fieldClass('date')}
            value={form.values.date}
            onChange={form.update('date')}
            aria-invalid={Boolean(form.errors.date)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="doctor"
            className={form.fieldClass('doctor')}
            value={form.values.doctor}
            onChange={form.update('doctor')}
            aria-invalid={Boolean(form.errors.doctor)}
            required
          >
            <option value="">Select Doctor</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="px-3 w-full">
          <Textarea
            name="message"
            rows={4}
            placeholder="Additional notes or symptoms (optional)"
            value={form.values.message}
            onChange={form.update('message')}
          ></Textarea>
        </div>
        <div className="px-3 w-full">
          <FormFeedback
            pending={form.pending}
            message={form.message}
            success={form.success}
            successText="Your appointment has been scheduled. Thank you!"
          />
          <Button
            type="submit"
            variant="ghost"
            className="btn-book"
            disabled={form.pending}
          >
            Book Appointment Now
          </Button>
        </div>
      </div>
    </form>
  )
}
