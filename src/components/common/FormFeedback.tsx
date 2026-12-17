import { cn } from '@/lib/utils'

type FormFeedbackProps = {
  pending: boolean
  message: string
  success: boolean
  successText: string
}

/** Loading, error and success rows used by every site form. */
export function FormFeedback({
  pending,
  message,
  success,
  successText,
}: FormFeedbackProps) {
  return (
    <>
      <div className={cn('loading', pending && 'block!')}>Loading</div>
      <div className={cn('error-message', message && 'block!')} role="alert">
        {message}
      </div>
      <div className={cn('sent-message', success && 'block!')} role="status">
        {successText}
      </div>
    </>
  )
}
