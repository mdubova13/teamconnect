import { ChevronRight, Minus, Plus } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useStore } from '../store'
import { Avatar } from '../ui/avatar'
import { Badge } from '../ui/badge'
import { buttonClass } from '../ui/button'
import { Card } from '../ui/card'
import { OrgMap, useMapRoot, type MapNode } from './org-map'

export function MapScreen() {
  const { teams, people } = useStore()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const root = useMapRoot(teams, people)
  const focusId = params.get('focus') ?? 'root'
  const focus = root.descendants().find((node) => node.data.id === focusId) ?? root
  const trail = focus.ancestors().reverse()
  const setFocus = (node: MapNode) => setParams(node.data.id === 'root' ? {} : { focus: node.data.id }, { replace: true })

  return (
    <div className="flex flex-col gap-4 lg:h-[calc(100vh-8rem)]">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1>Team map</h1>
          <nav aria-label="Breadcrumb" className="mt-1 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            {trail.map((node, index) => (
              <span key={node.data.id} className="flex items-center gap-1">
                {index > 0 && <ChevronRight size={16} aria-hidden />}
                <button aria-current={index === trail.length - 1 ? 'location' : undefined} className={index === trail.length - 1 ? 'font-medium text-heading' : 'hover:text-heading hover:underline'} onClick={() => setFocus(node)}>
                  {node.data.id === 'root' ? 'All teams' : node.data.name}
                </button>
              </span>
            ))}
          </nav>
        </div>
        <Legend />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
        <Card className="relative aspect-square min-h-0 overflow-hidden p-2 lg:aspect-auto lg:flex-1">
          <OrgMap
            teams={teams}
            people={people}
            focusId={focus.data.id}
            onFocus={setFocus}
            onOpenPerson={(personId) => navigate(`/people/${personId}`)}
            onOpenVacancy={(teamId, roleId) => navigate(`/teams/${teamId}/request?role=${roleId}`)}
          />
          <div className="absolute right-3 bottom-3 flex flex-col gap-1">
            <button aria-label="Zoom out" disabled={focus.parent === null} onClick={() => focus.parent && setFocus(focus.parent)} className={buttonClass('outline', 'sm', 'size-8 px-0')}><Minus size={16} aria-hidden /></button>
            <button aria-label="Zoom in" disabled={focus.children?.[0]?.children === undefined} onClick={() => focus.children?.[0] && setFocus(focus.children[0])} className={buttonClass('outline', 'sm', 'size-8 px-0')}><Plus size={16} aria-hidden /></button>
          </div>
        </Card>
        <Card className="flex flex-col gap-4 overflow-y-auto lg:w-80">
          <FocusPanel focus={focus} onFocus={setFocus} />
        </Card>
      </div>
    </div>
  )
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground" aria-hidden>
      <span className="flex items-center gap-1.5"><span className="size-3 rounded-full border border-dept-1-strong bg-dept-1" /> Person</span>
      <span className="flex items-center gap-1.5"><span className="size-3 rounded-full border border-dashed border-dept-1-strong bg-surface" /> Open role</span>
      <span className="flex items-center gap-1.5"><span className="size-3 rounded-full border border-dept-1-strong bg-surface" /> Team</span>
    </div>
  )
}

function FocusPanel({ focus, onFocus }: { focus: MapNode; onFocus: (node: MapNode) => void }) {
  const { teams, personById } = useStore()
  if (focus.data.kind === 'team') {
    const team = teams.find((item) => item.id === focus.data.teamId)!
    const lead = personById(team.leadId)
    const open = team.roles.filter((role) => role.personId === null)
    return (
      <>
        <div>
          <p className="text-sm text-muted-foreground">{team.department}</p>
          <h2>{team.name}</h2>
          <p className="mt-1 text-sm">{team.description}</p>
        </div>
        {lead && <div className="flex items-center gap-2 text-sm"><Avatar name={lead.name} size="sm" /> {lead.name}, team lead</div>}
        <div className="flex gap-2">
          <Badge>{team.roles.length - open.length} people</Badge>
          {open.length > 0 && <Badge tone="warning">{open.length} open</Badge>}
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          {team.roles.map((role) => (
            <li key={role.id} className="flex items-center justify-between gap-2">
              <span>{role.name}</span>
              <span className="text-muted-foreground">{personById(role.personId)?.name ?? 'Open'}</span>
            </li>
          ))}
        </ul>
        <Link to={`/teams/${team.id}`} className={buttonClass('primary', 'md', 'mt-auto')}>Open team page</Link>
      </>
    )
  }
  return (
    <>
      <h2>{focus.data.kind === 'root' ? 'All teams' : focus.data.name}</h2>
      <p className="text-sm text-muted-foreground">Select a circle to zoom in. Inside a team, select a person to open their profile or an open role to assign someone.</p>
      <ul className="flex flex-col gap-1">
        {focus.children?.map((child) => (
          <li key={child.data.id}>
            <button onClick={() => onFocus(child)} className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-muted">
              <span className="font-medium text-heading">{child.data.name}</span>
              <span className="text-xs text-muted-foreground">{child.children?.length ?? 0} {child.data.kind === 'department' ? 'teams' : 'roles'}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
