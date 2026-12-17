import { ArrowLeft, Mail, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { personById } from '../data'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

export function PersonScreen() {
  const { personId } = useParams()
  const { teams } = useStore()
  const person = personById(personId ?? null)
  if (person === undefined) return <p>Person not found. <Link className="text-primary underline" to="/search">Back to search</Link></p>
  const memberships = teams.flatMap((team) => team.roles.filter((role) => role.personId === person.id).map((role) => ({ team, role })))

  return (
    <div className="flex flex-col gap-6">
      <Link to="/search" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-heading"><ArrowLeft size={16} /> Search</Link>
      <Card className="flex flex-wrap items-center gap-5">
        <Avatar name={person.name} size="lg" />
        <div className="flex-1">
          <h1>{person.name}</h1>
          <p className="text-sm">{person.title}</p>
          <p className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin size={16} /> {person.location}</span>
            <a className="flex items-center gap-1 hover:underline" href={`mailto:${person.email}`}><Mail size={16} /> {person.email}</a>
          </p>
        </div>
        <Button variant="outline">Edit profile</Button>
      </Card>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="mb-3">Teams and roles</h2>
          <ul className="flex flex-col gap-3">
            {memberships.map(({ team, role }) => (
              <li key={role.id} className="flex items-center justify-between gap-3 rounded-md bg-muted px-4 py-3">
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
          <div className="flex flex-wrap gap-2">{person.skills.map((skill) => <Badge key={skill} tone="brand">{skill}</Badge>)}</div>
        </Card>
      </div>
    </div>
  )
}
