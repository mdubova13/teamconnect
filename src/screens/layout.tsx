import { Bell } from 'lucide-react'
import { Outlet, useNavigate } from 'react-router'
import { Avatar } from '../ui/avatar'
import { Input } from '../ui/input'
import { BottomNav, Logo, Sidebar } from '../ui/navigation'

export function Layout() {
  const navigate = useNavigate()
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3 md:px-8">
          <div className="md:hidden"><Logo /></div>
          <form
            className="hidden max-w-md flex-1 sm:block"
            onSubmit={(event) => {
              event.preventDefault()
              const query = new FormData(event.currentTarget).get('q')
              navigate(`/search?q=${encodeURIComponent(String(query ?? ''))}`)
            }}
          >
            <Input name="q" type="search" placeholder="Search people, teams, skills" aria-label="Search" />
          </form>
          <div className="ml-auto flex items-center gap-3">
            <button className="rounded-md p-2 text-muted-foreground hover:bg-muted" aria-label="Notifications"><Bell size={20} /></button>
            <Avatar name="Andrii Melnyk" size="sm" />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 pb-24 md:px-8 md:pb-8"><Outlet /></main>
      </div>
      <BottomNav />
    </div>
  )
}
