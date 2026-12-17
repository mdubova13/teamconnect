import { useState } from 'react'
import { Link } from 'react-router'
import { personById } from '../data'
import { useStore } from '../store'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

const STATUS = {
  pending: { label: 'Pending', tone: 'warning' },
  approved: { label: 'Approved', tone: 'success' },
  rejected: { label: 'Rejected', tone: 'error' },
} as const

export function RequestsScreen() {
  const { requests, teams, resolveRequest } = useStore()
  const [rejectingId, setRejectingId] = useState<string | null>(null)
  const [comment, setComment] = useState('')

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Change requests</h1>
        <p className="mt-1 text-sm text-muted-foreground">Viewing as HR: approve or reject each change</p>
      </div>
      {requests.length === 0 && <Card className="text-sm text-muted-foreground">No requests yet</Card>}
      {requests.map((request) => {
        const team = teams.find((item) => item.id === request.teamId)
        const role = team?.roles.find((item) => item.id === request.roleId)
        const person = personById(request.personId)
        const status = STATUS[request.status]
        return (
          <Card key={request.id} className="flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3>{person?.name} as {role?.name}</h3>
                <p className="text-sm text-muted-foreground">
                  <Link className="hover:underline" to={`/teams/${team?.id}`}>{team?.name}</Link> · from {new Date(request.startDate).toLocaleDateString('en-GB')} · by {request.author}
                </p>
              </div>
              <Badge tone={status.tone}>{status.label}</Badge>
            </div>
            <p className="text-sm">Before: <span className="text-muted-foreground">open</span> · After: <span className="font-medium text-heading">{person?.name}</span></p>
            {request.comment && <p className="text-sm text-muted-foreground">Comment: {request.comment}</p>}
            {request.status === 'pending' && rejectingId !== request.id && (
              <div className="flex gap-2">
                <Button size="sm" onClick={() => resolveRequest(request.id, 'approved')}>Approve</Button>
                <Button size="sm" variant="outline" onClick={() => setRejectingId(request.id)}>Reject</Button>
              </div>
            )}
            {rejectingId === request.id && (
              <form
                className="flex flex-col gap-2 sm:flex-row"
                onSubmit={(event) => {
                  event.preventDefault()
                  resolveRequest(request.id, 'rejected', comment || undefined)
                  setRejectingId(null)
                  setComment('')
                }}
              >
                <input
                  aria-label="Reason for rejection"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Reason (optional)"
                  className="h-8 flex-1 rounded-md border border-border px-3 text-sm"
                />
                <Button size="sm" variant="danger" type="submit">Reject request</Button>
                <Button size="sm" variant="ghost" type="button" onClick={() => setRejectingId(null)}>Cancel</Button>
              </form>
            )}
          </Card>
        )
      })}
    </div>
  )
}
