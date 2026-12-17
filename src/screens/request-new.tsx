import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { PEOPLE } from '../data'
import { useStore } from '../store'
import { Button, buttonClass } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'

export function NewRequestScreen() {
  const { teamId } = useParams()
  const [params] = useSearchParams()
  const { teams, submitRequest } = useStore()
  const [personId, setPersonId] = useState('')
  const [startDate, setStartDate] = useState('')
  const [errors, setErrors] = useState<{ person?: string; date?: string }>({})
  const [isSent, setIsSent] = useState(false)

  const team = teams.find((item) => item.id === teamId)
  const role = team?.roles.find((item) => item.id === params.get('role'))
  if (team === undefined || role === undefined) return <p>Role not found. <Link className="text-primary underline" to="/">Back to map</Link></p>

  if (isSent) {
    return (
      <Card className="mx-auto flex max-w-md flex-col items-center gap-3 text-center">
        <CheckCircle2 size={24} className="text-success" />
        <h2>Request sent</h2>
        <p className="text-sm text-muted-foreground">HR has been notified. The change appears on the map once approved.</p>
        <div className="mt-2 flex gap-2">
          <Link to="/requests" className={buttonClass('primary')}>My requests</Link>
          <Link to={`/teams/${team.id}`} className={buttonClass('outline')}>Back to team</Link>
        </div>
      </Card>
    )
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const nextErrors = {
      person: personId ? undefined : 'Choose a person',
      date: startDate ? undefined : 'Enter a start date',
    }
    setErrors(nextErrors)
    if (nextErrors.person || nextErrors.date) return
    submitRequest({ teamId: team!.id, roleId: role!.id, personId, startDate })
    setIsSent(true)
  }

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6">
      <div>
        <p className="text-sm text-muted-foreground">{team.name}</p>
        <h1>Assign person</h1>
      </div>
      <Card>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <Input label="Role" value={`${role.name}, ${role.share}% time`} disabled />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="person" className="text-sm font-medium text-heading">Person</label>
            <select
              id="person"
              value={personId}
              onChange={(event) => setPersonId(event.target.value)}
              aria-invalid={Boolean(errors.person)}
              className={`h-10 rounded-md border bg-surface px-3 text-sm ${errors.person ? 'border-error' : 'border-border'}`}
            >
              <option value="">Choose from the list</option>
              {PEOPLE.map((person) => <option key={person.id} value={person.id}>{person.name}, {person.title}</option>)}
            </select>
            {errors.person && <p className="text-xs text-error">{errors.person}</p>}
          </div>
          <Input label="Start date" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} error={errors.date} hint="The change appears on the map on this date" />
          <div className="flex justify-end gap-2 pt-2">
            <Link to={`/teams/${team.id}`} className={buttonClass('ghost')}>Cancel</Link>
            <Button type="submit">Send request</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
