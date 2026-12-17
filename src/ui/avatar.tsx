import clsx from 'clsx'

const SIZES = { sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-16 text-xl' } as const

export function Avatar({ name, size = 'md' }: { name: string; size?: keyof typeof SIZES }) {
  const initials = name.split(' ').map((part) => part[0]).slice(0, 2).join('')
  return (
    <span className={clsx('inline-flex shrink-0 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground', SIZES[size])}>
      {initials}
    </span>
  )
}
