import clsx from 'clsx'

const SIZES = { sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-16 text-xl' } as const

// Decorative by default: the name is almost always printed next to it. Pass label when it stands alone.
export function Avatar({ name, size = 'md', label }: { name: string; size?: keyof typeof SIZES; label?: string }) {
  const initials = name.split(' ').map((part) => part[0]).slice(0, 2).join('')
  return (
    <span
      className={clsx('inline-flex shrink-0 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground', SIZES[size])}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {initials}
    </span>
  )
}
