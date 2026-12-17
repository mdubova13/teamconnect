import clsx from 'clsx'
import { useId, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
}

export function Input({ label, hint, error, className, ...props }: InputProps) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-sm font-medium text-heading">{label}</label>}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className={clsx(
          'h-10 rounded-md border bg-surface px-3 text-sm text-heading placeholder:text-muted-foreground',
          'focus:outline-2 focus:outline-offset-0 focus:outline-primary disabled:bg-muted disabled:opacity-60',
          error ? 'border-error' : 'border-border',
          className,
        )}
        {...props}
      />
      {error ? <p className="text-xs text-error">{error}</p> : hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}
