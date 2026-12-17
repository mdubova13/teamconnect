import clsx from 'clsx'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from 'react'

interface FieldProps {
  label?: string
  hint?: string
  error?: string
}

const fieldClass = (error?: string, className?: string) => clsx(
  'h-10 rounded-md border bg-surface px-3 text-sm text-heading placeholder:text-muted-foreground',
  'focus:outline-2 focus:outline-offset-0 focus:outline-primary disabled:bg-muted disabled:opacity-60',
  error ? 'border-error' : 'border-input-border',
  className,
)

function Field({ id, label, hint, error, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-sm font-medium text-heading">{label}</label>}
      {children}
      {error ? <p id={`${id}-error`} className="text-xs text-error">{error}</p> : hint && <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

function describedBy(id: string, { hint, error }: FieldProps) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined
}

export function Input({ label, hint, error, className, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <input id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy(id, { hint, error })} className={fieldClass(error, className)} {...props} />
    </Field>
  )
}

export function Select({ label, hint, error, className, children, ...props }: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <select id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy(id, { hint, error })} className={fieldClass(error, className)} {...props}>
        {children}
      </select>
    </Field>
  )
}
