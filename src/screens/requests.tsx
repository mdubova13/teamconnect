import { AlertTriangle } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { allocation, type ChangeRequest, type Person, type Team } from '../data'
import { useStore } from '../store'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'

const STATUS = {
  pending: { label: 'Pending', tone: 'warning' },
  approved: { label: 'Approved', tone: 'success' },
  rejected: { label: 'Rejected', tone: 'error' },
  withdrawn: { label: 'Withdrawn', tone: 'neutral' },
} as const

export function RequestsScreen() {
  const { requests, user } = useStore()
  const isHr = user.role === 'hr'
  const visible = isHr ? requests : requests.filter((request) => request.authorId === user.personId)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>{isHr ? 'Change requests' : 'My requests'}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isHr ? 'Approve or reject each change. Approved changes appear on the map right away.' : 'Changes you asked for. You can withdraw a request while HR has not reviewed it.'}
        </p>
      </div>
      {visible.length === 0 && (
        <Card className="text-sm text-muted-foreground">
          No requests yet. Open a team and use <span className="font-medium text-heading">Assign person</span> or <span className="font-medium text-heading">Add role</span>.
        </Card>
      )}
      <ul className="flex flex-col gap-4">
        {visible.map((request) => <RequestItem key={request.id} request={request} />)}
      </ul>
    </div>
  )
}

function RequestItem({ request }: { request: ChangeRequest }) {
  const { teams, user, personById, resolveRequest, withdrawRequest } = useStore()
  const [isRejecting, setIsRejecting] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  // The action buttons disappear after a decision; keep keyboard focus on this request instead of losing it to the page.
  const act = (action: () => void) => {
    action()
    setIsRejecting(false)
    requestAnimationFrame(() => heading.current?.focus())
  }
  const team = teams.find((item) => item.id === request.teamId)
  const author = personById(request.authorId)
  const status = STATUS[request.status]
  const isOwn = request.authorId === user.personId
  const isPending = request.status === 'pending'

  return (
    <li>
      <Card className="flex flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 ref={heading} tabIndex={-1} className="text-base outline-none">{title(request, teams, personById)}</h2>
            <p className="text-sm text-muted-foreground">
              <Link className="underline-offset-2 hover:underline" to={`/teams/${team?.id}`}>{team?.name}</Link>
              {request.kind === 'assign' && <> · from {new Date(request.startDate).toLocaleDateString('en-GB')}</>}
              {' '}· by {isOwn ? 'you' : author?.name}
            </p>
          </div>
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
        <Change request={request} />
        {request.comment && <p className="text-sm text-muted-foreground">HR comment: {request.comment}</p>}
        {isPending && user.role === 'hr' && isOwn && <p className="text-sm text-muted-foreground">You created this request, so another HR colleague has to review it.</p>}
        {isPending && user.role === 'hr' && isOwn === false && isRejecting === false && (
          <div className="flex gap-2">
            <Button size="sm" onClick={() => act(() => resolveRequest(request.id, 'approved'))}>Approve</Button>
            <Button size="sm" variant="outline" onClick={() => setIsRejecting(true)}>Reject</Button>
          </div>
        )}
        {isPending && user.role !== 'hr' && isOwn && (
          <div><Button size="sm" variant="outline" onClick={() => act(() => withdrawRequest(request.id))}>Withdraw request</Button></div>
        )}
        {isRejecting && <RejectForm onReject={(comment) => act(() => resolveRequest(request.id, 'rejected', comment))} onCancel={() => act(() => {})} />}
      </Card>
    </li>
  )
}

function title(request: ChangeRequest, teams: Team[], personById: (id: string) => Person | undefined) {
  if (request.kind === 'add-role') return `New role: ${request.roleName}`
  const role = teams.find((team) => team.id === request.teamId)?.roles.find((item) => item.id === request.roleId)
  return `${personById(request.personId)?.name} as ${role?.name}`
}

function Change({ request }: { request: ChangeRequest }) {
  const { teams, personById } = useStore()
  if (request.kind === 'add-role') {
    return <p className="text-sm">Before: <span className="text-muted-foreground">no such role</span> · After: <span className="font-medium text-heading">open role, {request.share}% time</span></p>
  }
  const person = personById(request.personId)
  const after = allocation(teams, request.personId) + (teams.find((team) => team.id === request.teamId)?.roles.find((role) => role.id === request.roleId)?.share ?? 0)
  return (
    <>
      <p className="text-sm">Before: <span className="text-muted-foreground">open</span> · After: <span className="font-medium text-heading">{person?.name}</span></p>
      {request.status === 'pending' && after > 100 && (
        <p className="flex items-center gap-1.5 text-sm text-warning"><AlertTriangle size={16} aria-hidden /> {person?.name} would be {after}% allocated after this change</p>
      )}
    </>
  )
}

function RejectForm({ onReject, onCancel }: { onReject: (comment: string) => void; onCancel: () => void }) {
  const [comment, setComment] = useState('')
  const [error, setError] = useState<string>()
  return (
    <form
      className="flex flex-col gap-2"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        if (comment.trim() === '') return setError('Tell the author why, so they can fix the request')
        onReject(comment.trim())
      }}
    >
      <Input label="Reason for rejection" value={comment} onChange={(event) => setComment(event.target.value)} error={error} autoFocus />
      <div className="flex gap-2">
        <Button size="sm" variant="danger" type="submit">Reject request</Button>
        <Button size="sm" variant="ghost" type="button" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}
