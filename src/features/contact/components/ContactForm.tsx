import type { FormEvent } from 'react'

import type { ContactPayload } from '@/utils/form-api'
import { FormFeedback } from '@/components/common/FormFeedback'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { parseForm, useFormState } from '@/core/hooks/use-form-state'
import { hospitalInfo } from '@/data/hospital'
import { contactSchema } from '@/features/contact/data/schema'
import {
  FormBackendUnavailableError,
  submitContactMessage,
} from '@/utils/form-api'

const initialValues: ContactPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function ContactForm() {
  const form = useFormState<ContactPayload>(initialValues)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { result, errors } = parseForm(contactSchema, form.values)
    form.setErrors(errors)

    if (!result.success) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    form.start()
    try {
      await submitContactMessage(result.data)
      form.succeed()
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        form.fail(
          `This contact form is not connected to a server in this build. Please email ${hospitalInfo.email} or call ${hospitalInfo.phone} / ${hospitalInfo.phoneAlt}.`,
        )
      } else {
        form.fail('Your message could not be sent. Please try again.')
      }
    } finally {
      form.finish()
    }
  }

  return (
    <form className="php-email-form" noValidate onSubmit={handleSubmit}>
      <div className="flex flex-wrap -mx-3">
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            className={form.fieldClass('name')}
            name="name"
            id="name"
            placeholder="Your Name"
            value={form.values.name}
            onChange={form.update('name')}
            aria-invalid={Boolean(form.errors.name)}
            required
          />
        </div>

        <div className="px-3 w-full md:w-1/2">
          <Input
            type="email"
            className={form.fieldClass('email')}
            name="email"
            id="email"
            placeholder="Your Email"
            value={form.values.email}
            onChange={form.update('email')}
            aria-invalid={Boolean(form.errors.email)}
            required
          />
        </div>

        <div className="px-3 w-full">
          <Input
            type="text"
            className={form.fieldClass('subject')}
            name="subject"
            id="subject"
            placeholder="Subject"
            value={form.values.subject}
            onChange={form.update('subject')}
            aria-invalid={Boolean(form.errors.subject)}
            required
          />
        </div>

        <div className="px-3 w-full">
          <Textarea
            className={form.fieldClass('message')}
            name="message"
            id="message"
            placeholder="Your Message"
            rows={6}
            value={form.values.message}
            onChange={form.update('message')}
            aria-invalid={Boolean(form.errors.message)}
            required
          />
        </div>

        <div className="px-3 w-full">
          <FormFeedback
            pending={form.pending}
            message={form.message}
            success={form.success}
            successText="Your message has been sent. Thank you!"
          />
        </div>

        <div className="px-3 w-full">
          <Button
            type="submit"
            variant="ghost"
            className="btn-submit"
            disabled={form.pending}
          >
            Send Message
          </Button>
        </div>
      </div>
    </form>
  )
}
