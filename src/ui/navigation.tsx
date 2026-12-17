import clsx from 'clsx'
import { Inbox, LayoutGrid, Network, Search } from 'lucide-react'
import { NavLink } from 'react-router'

export const NAV_ITEMS = [
  { to: '/', label: 'Team map', icon: Network },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/requests', label: 'Requests', icon: Inbox },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
] as const

function linkClass({ isActive }: { isActive: boolean }) {
  return clsx(
    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
    isActive ? 'bg-secondary text-secondary-foreground' : 'text-foreground hover:bg-muted',
  )
}

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col gap-6 border-r border-border bg-surface p-4 md:flex">
      <Logo />
      <nav className="flex flex-col gap-1" aria-label="Main navigation">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
            <Icon size={20} aria-hidden /> {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 flex border-t border-border bg-surface md:hidden" aria-label="Main navigation">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => clsx('flex flex-1 flex-col items-center gap-1 py-2 text-xs', isActive ? 'text-primary' : 'text-muted-foreground')}
        >
          <Icon size={20} aria-hidden /> {label}
        </NavLink>
      ))}
    </nav>
  )
}

export function Logo() {
  return (
    <div className="flex items-center gap-2 px-2">
      <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground"><Network size={16} aria-hidden /></span>
      <span className="text-lg font-semibold text-heading">TeamConnect</span>
    </div>
  )
}
