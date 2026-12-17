import { ArrowLeft, Mail, MapPin } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Button, buttonClass } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'
import { NotFound } from './team'

function BackLink() {
  const navigate = useNavigate()
  const location = useLocation()
  const hasHistory = location.key !== 'default'
  return (
    <button onClick={() => (hasHistory ? navigate(-1) : navigate('/'))} className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-heading">
      <ArrowLeft size={16} aria-hidden /> {hasHistory ? 'Back' : 'Team map'}
    </button>
  )
}

export function PersonScreen() {
  const { personId } = useParams()
  const { teams, user, personById } = useStore()
  const person = personById(personId ?? null)
  if (person === undefined) return <NotFound what="Person" />
  const memberships = teams.flatMap((team) => team.roles.filter((role) => role.personId === person.id).map((role) => ({ team, role })))
  const total = memberships.reduce((sum, { role }) => sum + role.share, 0)

  return (
    <div className="flex flex-col gap-6">
      <BackLink />
      <Card className="flex flex-wrap items-center gap-5">
        <Avatar name={person.name} size="lg" />
        <div className="flex-1">
          <h1>{person.name}</h1>
          <p className="text-sm">{person.title}</p>
          <p className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin size={16} aria-label="Location" /> {person.location}</span>
            <a className="flex items-center gap-1 hover:underline" href={`mailto:${person.email}`}><Mail size={16} aria-hidden /> {person.email}</a>
          </p>
        </div>
        {person.id === user.personId && <Link to={`/people/${person.id}/edit`} className={buttonClass('outline')}>Edit profile</Link>}
      </Card>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <h2>Teams and roles</h2>
            <span className="text-sm text-muted-foreground">{total}% allocated</span>
          </div>
          {memberships.length === 0 && <p className="text-sm text-muted-foreground">Not in any team yet. A team lead can assign this person to an open role.</p>}
          <ul className="flex flex-col gap-3">
            {memberships.map(({ team, role }) => (
              <li key={`${team.id}-${role.id}`} className="flex items-center justify-between gap-3 rounded-md bg-muted px-4 py-3">
                <div>
                  <Link to={`/teams/${team.id}`} className="font-medium text-heading hover:underline">{team.name}</Link>
                  <p className="text-xs text-muted-foreground">{role.name}</p>
                </div>
                <span className="text-sm font-medium">{role.share}%</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3">Skills</h2>
          <ul className="flex flex-wrap gap-2">{person.skills.map((skill) => <li key={skill}><Link to={`/search?q=${encodeURIComponent(skill)}`}><Badge tone="brand">{skill}</Badge></Link></li>)}</ul>
        </Card>
      </div>
    </div>
  )
}

export function EditProfileScreen() {
  const { personId } = useParams()
  const { user, personById, updatePerson } = useStore()
  const navigate = useNavigate()
  const [errors, setErrors] = useState<{ email?: string; location?: string }>({})
  const person = personById(personId ?? null)
  if (person === undefined) return <NotFound what="Person" />
  if (person.id !== user.personId) return <NotFound what="Your profile" />

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const email = String(data.get('email')).trim()
    const location = String(data.get('location')).trim()
    const next = {
      location: location === '' ? 'Enter a city or Remote' : undefined,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? undefined : 'Enter an email like name@company.com',
    }
    setErrors(next)
    const firstInvalid = (['location', 'email'] as const).find((name) => next[name])
    if (firstInvalid) return form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
    const skills = String(data.get('skills')).split(',').map((skill) => skill.trim()).filter(Boolean)
    updatePerson(person!.id, { location, email, skills })
    navigate(`/people/${person!.id}`)
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6">
      <div>
        <p className="text-sm text-muted-foreground">{person.name}</p>
        <h1>Edit profile</h1>
      </div>
      <Card>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <Input name="location" label="Location" defaultValue={person.location} error={errors.location} autoComplete="address-level2" />
          <Input name="email" label="Work email" type="email" defaultValue={person.email} error={errors.email} autoComplete="email" />
          <Input name="skills" label="Skills" defaultValue={person.skills.join(', ')} hint="Separate skills with commas. Colleagues find you by them in search" autoComplete="off" />
          <p className="text-xs text-muted-foreground">Teams and roles change only through a request to HR.</p>
          <div className="flex justify-end gap-2">
            <Link to={`/people/${person.id}`} className={buttonClass('ghost')}>Cancel</Link>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
