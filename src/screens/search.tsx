import { Link, useSearchParams } from 'react-router'
import { PEOPLE } from '../data'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Card } from '../ui/card'
import { Input } from '../ui/input'
import { TeamCard } from './team-card'

export function SearchScreen() {
  const [params, setParams] = useSearchParams()
  const { teams } = useStore()
  const query = params.get('q') ?? ''
  const needle = query.trim().toLowerCase()
  const isActive = needle.length >= 2
  const people = isActive ? PEOPLE.filter((p) => [p.name, p.title, ...p.skills].some((text) => text.toLowerCase().includes(needle))) : []
  const foundTeams = isActive ? teams.filter((team) => team.name.toLowerCase().includes(needle)) : []

  return (
    <div className="flex flex-col gap-6">
      <h1>Search</h1>
      <Input type="search" aria-label="Search" value={query} onChange={(event) => setParams({ q: event.target.value })} placeholder="Name, team or skill, for example Figma" autoFocus />
      {isActive === false && <p className="text-sm text-muted-foreground">Type at least 2 characters</p>}
      {isActive && people.length + foundTeams.length === 0 && <Card className="text-sm text-muted-foreground">Nothing found. Try another word.</Card>}
      {people.length > 0 && (
        <section>
          <h2 className="mb-3">People ({people.length})</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {people.map((person) => (
              <Link key={person.id} to={`/people/${person.id}`}>
                <Card className="flex items-center gap-3 hover:shadow-md">
                  <Avatar name={person.name} />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-heading">{person.name}</p>
                    <p className="text-xs text-muted-foreground">{person.title}</p>
                  </div>
                  <div className="hidden gap-1 lg:flex">{person.skills.map((skill) => <Badge key={skill} tone="brand">{skill}</Badge>)}</div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
      {foundTeams.length > 0 && (
        <section>
          <h2 className="mb-3">Teams ({foundTeams.length})</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{foundTeams.map((team) => <TeamCard key={team.id} team={team} />)}</div>
        </section>
      )}
    </div>
  )
}
