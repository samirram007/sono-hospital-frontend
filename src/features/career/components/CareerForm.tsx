import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

import type { CareerPayload } from '@/utils/form-api'
import { FormFeedback } from '@/components/common/FormFeedback'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { parseForm, useFormState } from '@/core/hooks/use-form-state'
import { hospitalInfo } from '@/data/hospital'
import { centres, cvExtensions, genders } from '@/features/career/data/content'
import { careerSchema } from '@/features/career/data/schema'
import {
  FormBackendUnavailableError,
  submitCareerApplication,
} from '@/utils/form-api'

const initialValues: Omit<CareerPayload, 'cvFileName'> = {
  post: '',
  centre: '',
  name: '',
  fatherName: '',
  dateOfBirth: '',
  phone: '',
  email: '',
  gender: 'Male',
  qualification: '',
  experience: '',
  remuneration: '',
  localAddress: '',
  permanentAddress: '',
}

export function CareerForm() {
  const form = useFormState(initialValues)
  const [cvFileName, setCvFileName] = useState('')

  const onCvChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      setCvFileName('')
      return
    }

    const allowed = cvExtensions.some((extension) =>
      file.name.toLowerCase().endsWith(extension),
    )
    if (!allowed) {
      event.target.value = ''
      setCvFileName('')
      form.fail('Please attach your CV as a .doc, .docx or .pdf file.')
      return
    }

    setCvFileName(file.name)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { result, errors } = parseForm(careerSchema, form.values)
    form.setErrors(errors)

    if (!result.success) {
      form.fail('Please correct the highlighted fields and try again.')
      return
    }

    form.start()
    try {
      await submitCareerApplication({ ...result.data, cvFileName })
      form.succeed()
      setCvFileName('')
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        form.fail(
          `Online applications are not connected to a server in this build. Please email your CV to ${hospitalInfo.email}.`,
        )
      } else {
        form.fail('Your application could not be submitted. Please try again.')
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
            name="post"
            className={form.fieldClass('post')}
            placeholder="Post Applied For"
            value={form.values.post}
            onChange={form.update('post')}
            aria-invalid={Boolean(form.errors.post)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="centre"
            className={form.fieldClass('centre')}
            value={form.values.centre}
            onChange={form.update('centre')}
            aria-invalid={Boolean(form.errors.centre)}
            required
          >
            <option value="">Select Centre</option>
            {centres.map((centre) => (
              <option key={centre} value={centre}>
                {centre}
              </option>
            ))}
          </Select>
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            name="name"
            className={form.fieldClass('name')}
            placeholder="Name of the Applicant"
            value={form.values.name}
            onChange={form.update('name')}
            aria-invalid={Boolean(form.errors.name)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            name="fatherName"
            className={form.fieldClass('fatherName')}
            placeholder="Father's Name"
            value={form.values.fatherName}
            onChange={form.update('fatherName')}
            aria-invalid={Boolean(form.errors.fatherName)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="date"
            name="dateOfBirth"
            className={form.fieldClass('dateOfBirth')}
            value={form.values.dateOfBirth}
            onChange={form.update('dateOfBirth')}
            aria-invalid={Boolean(form.errors.dateOfBirth)}
            aria-label="Date of birth"
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="tel"
            name="phone"
            className={form.fieldClass('phone')}
            placeholder="Contact No"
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
            placeholder="E-mail ID"
            value={form.values.email}
            onChange={form.update('email')}
            aria-invalid={Boolean(form.errors.email)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="gender"
            className={form.fieldClass('gender')}
            value={form.values.gender}
            onChange={form.update('gender')}
            aria-invalid={Boolean(form.errors.gender)}
            required
          >
            {genders.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </Select>
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            name="qualification"
            className={form.fieldClass('qualification')}
            placeholder="Highest Qualification"
            value={form.values.qualification}
            onChange={form.update('qualification')}
            aria-invalid={Boolean(form.errors.qualification)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            name="experience"
            className={form.fieldClass('experience')}
            placeholder="Work Experience (optional)"
            value={form.values.experience}
            onChange={form.update('experience')}
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            name="remuneration"
            className={form.fieldClass('remuneration')}
            placeholder="Expected Remuneration"
            value={form.values.remuneration}
            onChange={form.update('remuneration')}
            aria-invalid={Boolean(form.errors.remuneration)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Textarea
            name="localAddress"
            rows={3}
            className={form.fieldClass('localAddress')}
            placeholder="Address (Local)"
            value={form.values.localAddress}
            onChange={form.update('localAddress')}
            aria-invalid={Boolean(form.errors.localAddress)}
            required
          ></Textarea>
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Textarea
            name="permanentAddress"
            rows={3}
            className={form.fieldClass('permanentAddress')}
            placeholder="Address (Permanent)"
            value={form.values.permanentAddress}
            onChange={form.update('permanentAddress')}
            aria-invalid={Boolean(form.errors.permanentAddress)}
            required
          ></Textarea>
        </div>
        <div className="px-3 w-full">
          <Input
            type="file"
            name="cv"
            accept={cvExtensions.join(',')}
            className="form-control"
            onChange={onCvChange}
            aria-label="Attach your CV"
          />
          <p className="mt-2 text-sm">
            Attach your CV (.doc, .docx or .pdf).{' '}
            {cvFileName ? `Selected: ${cvFileName}` : 'CV is optional.'}
          </p>
        </div>
        <div className="px-3 w-full">
          <FormFeedback
            pending={form.pending}
            message={form.message}
            success={form.success}
            successText="Your application has been submitted. Thank you!"
          />
          <Button
            type="submit"
            variant="ghost"
            className="btn-submit"
            disabled={form.pending}
          >
            Submit Application
          </Button>
        </div>
      </div>
    </form>
  )
}
