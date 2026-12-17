import { Link, useSearchParams } from 'react-router'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Card } from '../ui/card'
import { Input } from '../ui/input'
import { TeamCard } from './team-card'

export function SearchScreen() {
  const [params, setParams] = useSearchParams()
  const { teams, people } = useStore()
  const query = params.get('q') ?? ''
  const needle = query.trim().toLowerCase()
  const isActive = needle.length >= 2
  const found = isActive ? people.filter((p) => [p.name, p.title, ...p.skills].some((text) => text.toLowerCase().includes(needle))) : []
  const foundTeams = isActive ? teams.filter((team) => team.name.toLowerCase().includes(needle)) : []

  return (
    <div className="flex flex-col gap-6">
      <h1>Search</h1>
      <Input type="search" aria-label="Search people, teams, skills" value={query} onChange={(event) => setParams({ q: event.target.value })} placeholder="Name, team or skill, for example Figma" autoFocus />
      <p role="status" className="text-sm text-muted-foreground">
        {isActive === false ? 'Type at least 2 characters' : `${found.length + foundTeams.length} results`}
      </p>
      {isActive && found.length + foundTeams.length === 0 && <Card className="text-sm text-muted-foreground">Nothing found. Try a skill like Figma or a team name.</Card>}
      {found.length > 0 && (
        <section>
          <h2 className="mb-3">People ({found.length})</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {found.map((person) => (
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
