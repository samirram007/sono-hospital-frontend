import type { FormEvent } from 'react'

import type { TestBookingPayload } from '@/utils/form-api'
import { FormFeedback } from '@/components/common/FormFeedback'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { parseForm, useFormState } from '@/core/hooks/use-form-state'
import { hospitalInfo } from '@/data/hospital'
import { testBookingSchema } from '@/features/test-booking/data/schema'
import {
  cities,
  labTests,
  testCategories,
} from '@/features/test-booking/data/tests'
import {
  FormBackendUnavailableError,
  submitTestBooking,
} from '@/utils/form-api'

const initialValues: TestBookingPayload = {
  name: '',
  phone: '',
  email: '',
  city: '',
  test: '',
  date: '',
  collection: 'lab',
  address: '',
  message: '',
}

export function TestBookingForm() {
  const form = useFormState<TestBookingPayload>(initialValues)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { result, errors } = parseForm(testBookingSchema, form.values)
    form.setErrors(errors)

    if (!result.success) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    form.start()
    try {
      await submitTestBooking(result.data)
      form.succeed()
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        form.fail(
          `Online test booking is not connected to a server in this build. Please call ${hospitalInfo.phone} to book your test.`,
        )
      } else {
        form.fail('Your test booking could not be submitted. Please try again.')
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
            placeholder="Patient Name"
            value={form.values.name}
            onChange={form.update('name')}
            aria-invalid={Boolean(form.errors.name)}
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
          <Input
            type="email"
            name="email"
            className={form.fieldClass('email')}
            placeholder="Email Address (optional)"
            value={form.values.email}
            onChange={form.update('email')}
            aria-invalid={Boolean(form.errors.email)}
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="city"
            className={form.fieldClass('city')}
            value={form.values.city}
            onChange={form.update('city')}
            aria-invalid={Boolean(form.errors.city)}
            required
          >
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </Select>
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="test"
            className={form.fieldClass('test')}
            value={form.values.test}
            onChange={form.update('test')}
            aria-invalid={Boolean(form.errors.test)}
            required
          >
            <option value="">Select Test or Package</option>
            {testCategories.map((category) => (
              <optgroup key={category} label={category}>
                {labTests
                  .filter((test) => test.category === category)
                  .map((test) => (
                    <option key={test.id} value={test.id}>
                      {test.name}
                    </option>
                  ))}
              </optgroup>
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
        <div className="px-3 w-full">
          <Select
            name="collection"
            value={form.values.collection}
            onChange={form.update('collection')}
            aria-label="Sample collection"
          >
            <option value="lab">Visit the laboratory</option>
            <option value="home">Home collection</option>
          </Select>
        </div>
        {form.values.collection === 'home' ? (
          <div className="px-3 w-full">
            <Textarea
              name="address"
              rows={3}
              className={form.fieldClass('address')}
              placeholder="Full address for home collection"
              value={form.values.address}
              onChange={form.update('address')}
              aria-invalid={Boolean(form.errors.address)}
              required
            ></Textarea>
          </div>
        ) : null}
        <div className="px-3 w-full">
          <Textarea
            name="message"
            rows={3}
            placeholder="Additional notes (optional)"
            value={form.values.message}
            onChange={form.update('message')}
          ></Textarea>
        </div>
        <div className="px-3 w-full">
          <FormFeedback
            pending={form.pending}
            message={form.message}
            success={form.success}
            successText="Your test booking request has been received. Our team will call you to confirm."
          />
          <Button
            type="submit"
            variant="ghost"
            className="btn-book"
            disabled={form.pending}
          >
            Book Test Now
          </Button>
        </div>
      </div>
    </form>
  )
}
