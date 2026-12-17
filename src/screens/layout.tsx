import { Bell, RotateCcw } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { USERS } from '../data'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Input } from '../ui/input'
import { BottomNav, Logo, Sidebar } from '../ui/navigation'

export function Layout() {
  const navigate = useNavigate()
  const { user, requests, personById, switchUser, resetDemo } = useStore()
  const me = personById(user.personId)
  const waiting = requests.filter((request) => request.status === 'pending' && (user.role === 'hr' || request.authorId === user.personId)).length
  useFocusOnNavigation()

  return (
    <div className="flex min-h-screen">
      <a href="#main" className="sr-only z-50 rounded-md bg-primary text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4 focus:py-2">Skip to content</a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3 md:px-8">
          <div className="md:hidden"><Logo /></div>
          <form
              role="search"
              className="hidden max-w-md flex-1 sm:block"
              onSubmit={(event) => {
                event.preventDefault()
                const query = new FormData(event.currentTarget).get('q')
                navigate(`/search?q=${encodeURIComponent(String(query ?? ''))}`)
              }}
            >
              <Input name="q" type="search" placeholder="Search people, teams, skills" aria-label="Search people, teams, skills" />
            </form>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="hidden lg:inline">Viewing as</span>
              <select
                value={user.personId}
                onChange={(event) => switchUser(event.target.value)}
                className="h-9 rounded-md border border-input-border bg-surface px-2 text-sm font-medium text-heading"
                aria-label="Viewing as"
              >
                {USERS.map((item) => <option key={item.personId} value={item.personId}>{item.label}</option>)}
              </select>
            </label>
            <button onClick={resetDemo} className="hidden rounded-md p-2 sm:inline-flex text-muted-foreground hover:bg-muted" aria-label="Reset demo data" title="Reset demo data">
              <RotateCcw size={18} aria-hidden />
            </button>
            <Link to="/requests" className="relative rounded-md p-2 text-muted-foreground hover:bg-muted" aria-label={`Requests, ${waiting} pending`}>
              <Bell size={20} aria-hidden />
              {waiting > 0 && <span aria-hidden className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-error text-[10px] font-semibold text-white">{waiting}</span>}
            </Link>
            {me && <Link to={`/people/${me.id}`} className="rounded-full"><Avatar name={me.name} size="sm" label={`My profile, ${me.name}`} /></Link>}
          </div>
        </header>
        <main id="main" tabIndex={-1} className="flex-1 px-4 py-6 pb-24 outline-none md:px-8 md:pb-8"><Outlet /></main>
      </div>
      <BottomNav />
      <Toast />
    </div>
  )
}

function Toast() {
  const { notice, announce } = useStore()
  useEffect(() => {
    if (notice === '') return
    const timer = setTimeout(() => announce(''), 4000)
    return () => clearTimeout(timer)
  }, [notice, announce])
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-20 flex justify-center px-4 md:bottom-6">
      {notice && <p className="rounded-md bg-heading px-4 py-2 text-sm text-white shadow-lg">{notice}</p>}
    </div>
  )
}

// After a route change, move focus to the new page's h1 so keyboard and screen-reader users start at the top of the new content.
function useFocusOnNavigation() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>('main h1')
    document.title = heading ? `${heading.textContent} · TeamConnect` : 'TeamConnect'
    if (previous.current === pathname) return
    previous.current = pathname
    heading?.setAttribute('tabindex', '-1')
    heading?.focus()
  }, [pathname])
}
