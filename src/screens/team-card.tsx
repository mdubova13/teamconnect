import { Link } from 'react-router'
import type { Team } from '../data'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Card } from '../ui/card'

const PLURAL = new Intl.PluralRules('en')
const WORDS = {
  people: { one: 'person', few: 'people', many: 'people', other: 'people' },
  roles: { one: 'role', few: 'roles', many: 'roles', other: 'roles' },
} as const

function count(n: number, word: keyof typeof WORDS) {
  return `${n} ${WORDS[word][PLURAL.select(n) as keyof (typeof WORDS)['people']]}`
}

export function TeamCard({ team }: { team: Team }) {
  const { personById } = useStore()
  const lead = personById(team.leadId)
  const vacancies = team.roles.filter((role) => role.personId === null).length
  const people = new Set(team.roles.map((role) => role.personId).filter(Boolean)).size
  return (
    <Link to={`/teams/${team.id}`} className="block rounded-md focus-visible:outline-2 focus-visible:outline-primary">
      <Card className="h-full transition-shadow hover:shadow-md">
        <div className="flex items-start justify-between gap-2">
          <h3>{team.name}</h3>
          {vacancies > 0 && <Badge tone="warning">{vacancies} open</Badge>}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{count(people, 'people')} · {count(team.roles.length, 'roles')}</p>
        {lead && <div className="mt-4 flex items-center gap-2 text-sm"><Avatar name={lead.name} size="sm" /> {lead.name}</div>}
      </Card>
    </Link>
  )
}
