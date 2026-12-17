import { CheckCircle2 } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { allocation, type Team } from '../data'
import { useStore } from '../store'
import { Button, buttonClass } from '../ui/button'
import { Card } from '../ui/card'
import { Input, Select } from '../ui/input'
import { NotFound } from './team'

type Errors = Record<string, string | undefined>

// Show errors, then move focus to the first invalid field so keyboard and screen-reader users land on it.
function validate(form: HTMLFormElement, errors: Errors, setErrors: (errors: Errors) => void) {
  setErrors(errors)
  const firstInvalid = Object.keys(errors).find((name) => errors[name])
  if (firstInvalid === undefined) return true
  requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus())
  return false
}

function useEditableTeam() {
  const { teamId } = useParams()
  const { teams, canEditTeam } = useStore()
  const team = teams.find((item) => item.id === teamId)
  return { team, canEdit: team !== undefined && canEditTeam(team) }
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

export function NewRequestScreen() {
  const [params] = useSearchParams()
  const { teams, people, submitRequest } = useStore()
  const { team, canEdit } = useEditableTeam()
  const [personId, setPersonId] = useState('')
  const [startDate, setStartDate] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [isSent, setIsSent] = useState(false)

  const role = team?.roles.find((item) => item.id === params.get('role'))
  if (team === undefined || role === undefined || role.personId !== null) return <NotFound what="Open role" />
  if (canEdit === false) return <NoAccess team={team} />
  if (isSent) return <RequestSent team={team} />

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const busy = personId ? allocation(teams, personId) : 0
    const isValid = validate(event.currentTarget, {
      person: personId === '' ? 'Choose a person' : busy + role!.share > 100 ? `This person is already ${busy}% allocated. The role needs ${role!.share}%, choose someone with free time` : undefined,
      date: startDate === '' ? 'Enter a start date' : startDate < today() ? 'The start date cannot be in the past' : undefined,
    }, setErrors)
    if (isValid === false) return
    submitRequest({ kind: 'assign', teamId: team!.id, roleId: role!.id, personId, startDate })
    setIsSent(true)
  }

  return (
    <RequestForm team={team} title="Assign person" onSubmit={handleSubmit}>
      <Input label="Role" value={`${role.name}, ${role.share}% time`} disabled />
      <Select name="person" label="Person" value={personId} onChange={(event) => setPersonId(event.target.value)} error={errors.person} hint="Allocation shows how busy each person already is">
        <option value="">Choose from the list</option>
        {[...people].sort((a, b) => allocation(teams, a.id) - allocation(teams, b.id)).map((person) => (
          <option key={person.id} value={person.id}>{person.name}, {person.title} · {allocation(teams, person.id)}% allocated</option>
        ))}
      </Select>
      <Input name="date" label="Start date" type="date" min={today()} value={startDate} onChange={(event) => setStartDate(event.target.value)} error={errors.date} hint="The change appears on the map after HR approves it" />
    </RequestForm>
  )
}

export function NewRoleScreen() {
  const { submitRequest } = useStore()
  const { team, canEdit } = useEditableTeam()
  const [errors, setErrors] = useState<Errors>({})
  const [isSent, setIsSent] = useState(false)

  if (team === undefined) return <NotFound what="Team" />
  if (canEdit === false) return <NoAccess team={team} />
  if (isSent) return <RequestSent team={team} />

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const share = Number(data.get('share'))
    const isTaken = team!.roles.some((role) => role.name.toLowerCase() === name.toLowerCase() && role.personId === null)
    const isValid = validate(event.currentTarget, {
      name: name === '' ? 'Enter a role name' : isTaken ? 'This team already has this open role' : undefined,
      share: Number.isInteger(share) && share >= 10 && share <= 100 ? undefined : 'Enter a whole number from 10 to 100',
    }, setErrors)
    if (isValid === false) return
    const skills = String(data.get('skills')).split(',').map((skill) => skill.trim()).filter(Boolean)
    submitRequest({ kind: 'add-role', teamId: team!.id, roleName: name, share, skills })
    setIsSent(true)
  }

  return (
    <RequestForm team={team} title="Add role" onSubmit={handleSubmit}>
      <Input name="name" label="Role name" placeholder="For example, Data engineer" error={errors.name} autoComplete="off" />
      <Input name="share" label="Time share, %" type="number" inputMode="numeric" min={10} max={100} step={10} defaultValue={100} error={errors.share} hint="How much of a full-time week the role takes" />
      <Input name="skills" label="Skills (optional)" placeholder="SQL, Python" hint="Separate skills with commas" autoComplete="off" />
    </RequestForm>
  )
}

function RequestForm({ team, title, onSubmit, children }: { team: Team; title: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void; children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6">
      <div>
        <p className="text-sm text-muted-foreground">{team.name}</p>
        <h1>{title}</h1>
      </div>
      <Card>
        <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
          {children}
          <p className="text-xs text-muted-foreground">HR reviews every change before it appears on the map.</p>
          <div className="flex justify-end gap-2">
            <Link to={`/teams/${team.id}`} className={buttonClass('ghost')}>Cancel</Link>
            <Button type="submit">Send request</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

function RequestSent({ team }: { team: Team }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <Card className="mx-auto flex max-w-md flex-col items-center gap-3 text-center">
      <CheckCircle2 size={24} className="text-success" aria-hidden />
      <h1 ref={heading} tabIndex={-1} className="text-xl">Request sent</h1>
      <p className="text-sm text-muted-foreground">HR has been notified. The change appears on the map once approved, and you can withdraw it until then.</p>
      <div className="mt-2 flex gap-2">
        <Link to="/requests" className={buttonClass('primary')}>My requests</Link>
        <Link to={`/teams/${team.id}`} className={buttonClass('outline')}>Back to team</Link>
      </div>
    </Card>
  )
}

function NoAccess({ team }: { team: Team }) {
  return (
    <div className="flex flex-col gap-2">
      <h1>No access</h1>
      <p className="text-sm">Only the team lead or HR can request changes to {team.name}. <Link className="text-primary underline" to={`/teams/${team.id}`}>Back to the team</Link></p>
    </div>
  )
}
