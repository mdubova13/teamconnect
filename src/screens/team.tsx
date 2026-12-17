import { ArrowLeft, Plus, UserPlus } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { personById } from '../data'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Button, buttonClass } from '../ui/button'
import { Card } from '../ui/card'

export function TeamScreen() {
  const { teamId } = useParams()
  const { teams, requests } = useStore()
  const team = teams.find((item) => item.id === teamId)
  if (team === undefined) return <p>Team not found. <Link className="text-primary underline" to="/">Back to map</Link></p>
  const lead = personById(team.leadId)

  return (
    <div className="flex flex-col gap-6">
      <Link to="/" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-heading"><ArrowLeft size={16} /> Team map</Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{team.department}</p>
          <h1>{team.name}</h1>
          <p className="mt-1 max-w-xl text-sm">{team.description}</p>
          {lead && <Link to={`/people/${lead.id}`} className="mt-3 flex items-center gap-2 text-sm hover:underline"><Avatar name={lead.name} size="sm" /> {lead.name}, team lead</Link>}
        </div>
        <Button variant="outline"><Plus size={16} /> Add role</Button>
      </div>
      <Card className="p-0">
        <h2 className="border-b border-border px-5 py-4">Team roles</h2>
        <ul>
          {team.roles.map((role) => {
            const holder = personById(role.personId)
            const isPending = requests.some((request) => request.roleId === role.id && request.status === 'pending')
            return (
              <li key={role.id} className="flex flex-wrap items-center gap-3 border-b border-border px-5 py-3 last:border-b-0">
                <div className="min-w-48 flex-1">
                  <p className="font-medium text-heading">{role.name}</p>
                  <p className="text-xs text-muted-foreground">{role.share}% time · {role.skills.join(', ') || 'no skills'}</p>
                </div>
                {holder ? (
                  <Link to={`/people/${holder.id}`} className="flex items-center gap-2 text-sm hover:underline"><Avatar name={holder.name} size="sm" /> {holder.name}</Link>
                ) : isPending ? (
                  <Badge tone="neutral">Request pending</Badge>
                ) : (
                  <>
                    <Badge tone="warning">Open</Badge>
                    <Link to={`/teams/${team.id}/request?role=${role.id}`} className={buttonClass('primary', 'sm')}><UserPlus size={16} /> Assign person</Link>
                  </>
                )}
              </li>
            )
          })}
        </ul>
      </Card>
    </div>
  )
}
