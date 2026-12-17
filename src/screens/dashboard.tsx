import { Link } from 'react-router'
import { useStore } from '../store'
import { Card } from '../ui/card'

export function DashboardScreen() {
  const { teams, requests, people } = useStore()
  const vacant = teams.flatMap((team) => team.roles.filter((role) => role.personId === null).map((role) => ({ team, role })))
  const stats = [
    { label: 'People', value: people.length, to: '/search' },
    { label: 'Teams', value: teams.length, to: '/' },
    { label: 'Open roles', value: vacant.length, to: '#vacant' },
    { label: 'Pending requests', value: requests.filter((r) => r.status === 'pending').length, to: '/requests' },
  ]
  return (
    <div className="flex flex-col gap-6">
      <h1>Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.to} className="rounded-md">
            <Card className="h-full hover:shadow-md">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-3xl font-semibold text-heading">{stat.value}</p>
            </Card>
          </Link>
        ))}
      </div>
      <Card id="vacant">
        <h2 className="mb-3">Open roles</h2>
        {vacant.length === 0 && <p className="text-sm text-muted-foreground">All roles are filled.</p>}
        <ul className="divide-y divide-border">
          {vacant.map(({ team, role }) => (
            <li key={role.id} className="flex justify-between py-2 text-sm">
              <span className="font-medium text-heading">{role.name}</span>
              <Link to={`/teams/${team.id}`} className="text-primary hover:underline">{team.name}</Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
