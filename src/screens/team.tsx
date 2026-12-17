import { ArrowLeft, Plus, UserPlus } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { buttonClass } from '../ui/button'
import { Card } from '../ui/card'

export function TeamScreen() {
  const { teamId } = useParams()
  const { teams, requests, personById, canEditTeam } = useStore()
  const team = teams.find((item) => item.id === teamId)
  if (team === undefined) return <NotFound what="Team" />
  const lead = personById(team.leadId)
  const canEdit = canEditTeam(team)
  const pending = requests.filter((request) => request.teamId === team.id && request.status === 'pending')
  const newRoles = pending.flatMap((request) => (request.kind === 'add-role' ? [request] : []))

  return (
    <div className="flex flex-col gap-6">
      <Link to="/" className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-heading"><ArrowLeft size={16} aria-hidden /> Team map</Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{team.department}</p>
          <h1>{team.name}</h1>
          <p className="mt-1 max-w-xl text-sm">{team.description}</p>
          {lead && <Link to={`/people/${lead.id}`} className="mt-3 flex w-fit items-center gap-2 text-sm hover:underline"><Avatar name={lead.name} size="sm" /> {lead.name}, team lead</Link>}
        </div>
        {canEdit && <Link to={`/teams/${team.id}/roles/new`} className={buttonClass('outline')}><Plus size={16} aria-hidden /> Add role</Link>}
      </div>
      {canEdit === false && <p className="text-sm text-muted-foreground">Only the team lead or HR can request changes to this team.</p>}
      <Card className="p-0">
        <h2 className="border-b border-border px-5 py-4">Team roles</h2>
        <ul>
          {team.roles.map((role) => {
            const holder = personById(role.personId)
            const isPending = pending.some((request) => request.kind === 'assign' && request.roleId === role.id)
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
                    {canEdit && (
                      <Link to={`/teams/${team.id}/request?role=${role.id}`} className={buttonClass('primary', 'sm')} aria-label={`Assign person to ${role.name}`}>
                        <UserPlus size={16} aria-hidden /> Assign person
                      </Link>
                    )}
                  </>
                )}
              </li>
            )
          })}
          {newRoles.map((request) => (
            <li key={request.id} className="flex flex-wrap items-center gap-3 border-b border-border bg-muted/50 px-5 py-3 last:border-b-0">
              <div className="min-w-48 flex-1">
                <p className="font-medium text-heading">{request.roleName}</p>
                <p className="text-xs text-muted-foreground">{request.share}% time · new role, waiting for HR</p>
              </div>
              <Badge tone="neutral">Request pending</Badge>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export function NotFound({ what }: { what: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h1>{what} not found</h1>
      <p className="text-sm">The link may be outdated. <Link className="text-primary underline" to="/">Back to the team map</Link></p>
    </div>
  )
}
