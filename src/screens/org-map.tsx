import { hierarchy, pack, type HierarchyCircularNode } from 'd3-hierarchy'
import { Plus } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { DEPARTMENTS, type Person, type Team } from '../data'

export interface MapDatum {
  id: string
  name: string
  kind: 'root' | 'department' | 'team' | 'person' | 'vacant'
  department: number
  teamId?: string
  personId?: string
  roleId?: string
  roleName?: string
  children?: MapDatum[]
}

export type MapNode = HierarchyCircularNode<MapDatum>

const SIZE = 800
const FILLS = ['var(--color-dept-1)', 'var(--color-dept-2)', 'var(--color-dept-3)']
const STROKES = ['var(--color-dept-1-strong)', 'var(--color-dept-2-strong)', 'var(--color-dept-3-strong)']

function buildTree(teams: Team[], people: Person[]): MapDatum {
  const nameOf = (id: string) => people.find((person) => person.id === id)?.name ?? ''
  return {
    id: 'root',
    name: 'TeamConnect',
    kind: 'root',
    department: 0,
    children: DEPARTMENTS.map((department, index) => ({
      id: `dept-${index}`,
      name: department,
      kind: 'department',
      department: index,
      children: teams.filter((team) => team.department === department).map((team) => ({
        id: team.id,
        name: team.name,
        kind: 'team',
        department: index,
        teamId: team.id,
        children: team.roles.map((role) => role.personId
          ? { id: `${team.id}-${role.id}`, name: nameOf(role.personId), kind: 'person', department: index, teamId: team.id, personId: role.personId, roleId: role.id, roleName: role.name }
          : { id: `${team.id}-${role.id}`, name: role.name, kind: 'vacant', department: index, teamId: team.id, roleId: role.id, roleName: role.name }),
      })),
    })),
  }
}

function describe(node: MapNode) {
  const { kind, name, roleName } = node.data
  if (kind === 'person') return `${name}, ${roleName}`
  if (kind === 'vacant') return `Open role: ${roleName}`
  const count = node.children?.length ?? 0
  return kind === 'department' ? `${name} department, ${count} teams` : `${name} team, ${count} roles`
}

function initials(name: string) {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('')
}

type View = [number, number, number]

function useAnimatedView(target: View) {
  const [view, setView] = useState(target)
  const current = useRef(target)
  useEffect(() => {
    const from = current.current
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650
    const start = performance.now()
    let frame = 0
    const step = (now: number) => {
      const t = duration === 0 ? 1 : Math.min(1, (now - start) / duration)
      const ease = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
      const next: View = [0, 1, 2].map((i) => from[i] + (target[i] - from[i]) * ease) as View
      current.current = next
      setView(next)
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return view
}

interface OrgMapProps {
  teams: Team[]
  people: Person[]
  focusId: string
  onFocus: (node: MapNode) => void
  onOpenPerson: (personId: string) => void
  onOpenVacancy: (teamId: string, roleId: string) => void
}

export function useMapRoot(teams: Team[], people: Person[]) {
  return useMemo(() => {
    const root = hierarchy(buildTree(teams, people))
      .sum((d) => (d.children ? 0 : 1))
      .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
    return pack<MapDatum>().size([SIZE, SIZE]).padding((d) => (d.data.kind === 'team' ? 4 : 14))(root)
  }, [teams, people])
}

export function OrgMap({ teams, people, focusId, onFocus, onOpenPerson, onOpenVacancy }: OrgMapProps) {
  const root = useMapRoot(teams, people)
  const nodes = root.descendants()
  const focus = nodes.find((node) => node.data.id === focusId) ?? root
  const target = useMemo<View>(() => [focus.x, focus.y, focus.r * 1.08], [focus])
  const [vx, vy, vr] = useAnimatedView(target)
  const k = SIZE / 2 / vr
  const place = (node: MapNode) => ({ cx: (node.x - vx) * k + SIZE / 2, cy: (node.y - vy) * k + SIZE / 2, r: node.r * k })

  function activate(node: MapNode) {
    const isLeaf = node.data.kind === 'person' || node.data.kind === 'vacant'
    if (isLeaf === false) return onFocus(node)
    const team = node.parent!
    if (focus !== team) return onFocus(team)
    if (node.data.kind === 'person') onOpenPerson(node.data.personId!)
    else onOpenVacancy(node.data.teamId!, node.data.roleId!)
  }

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="h-full w-full touch-manipulation select-none"
      role="group"
      aria-label="Org map. Enter or Space opens a circle, Escape zooms out"
      onClick={() => focus.parent && onFocus(focus.parent)}
      onKeyDown={(event) => { if (event.key === 'Escape' && focus.parent) onFocus(focus.parent) }}
    >
      {nodes.filter((node) => node.data.kind !== 'root').map((node) => {
        const { cx, cy, r } = place(node)
        if (r < 1.5 || cx + r < 0 || cy + r < 0 || cx - r > SIZE || cy - r > SIZE) return null
        const { kind, department, name } = node.data
        const isLeaf = kind === 'person' || kind === 'vacant'
        return (
          <g
            key={node.data.id}
            role="button"
            tabIndex={0}
            aria-label={describe(node)}
            className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-primary [&:focus-visible>circle]:stroke-[3]"
            onClick={(event) => { event.stopPropagation(); activate(node) }}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return
              event.preventDefault()
              event.stopPropagation()
              activate(node)
            }}
          >
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill={kind === 'department' ? FILLS[department] : kind === 'team' ? 'var(--color-surface)' : kind === 'person' ? FILLS[department] : 'var(--color-surface)'}
              fillOpacity={kind === 'department' ? 0.55 : 1}
              stroke={isLeaf ? STROKES[department] : kind === 'team' ? STROKES[department] : 'none'}
              strokeWidth={kind === 'team' ? 1.5 : 1}
              strokeDasharray={kind === 'vacant' ? '3 3' : undefined}
              className="transition-[stroke-width] hover:stroke-[2.5]"
            />
            {kind === 'person' && r > 11 && r <= 90 && (
              <text x={cx} y={cy + Math.min(r * 0.35, 6)} textAnchor="middle" fontSize={Math.min(r * 0.75, 18)} fontWeight={600} fill={STROKES[department]} pointerEvents="none">
                {initials(name)}
              </text>
            )}
            {kind === 'vacant' && r > 9 && r <= 90 && (
              <Plus x={cx - Math.min(r * 0.5, 10)} y={cy - Math.min(r * 0.5, 10)} width={Math.min(r, 20)} height={Math.min(r, 20)} color={STROKES[department]} pointerEvents="none" />
            )}
            {isLeaf && r > 90 && (
              <g pointerEvents="none" textAnchor="middle">
                {kind === 'person'
                  ? <circle cx={cx} cy={cy - 22} r={22} fill="var(--color-surface)" />
                  : <Plus x={cx - 14} y={cy - 36} width={28} height={28} color={STROKES[department]} />}
                {kind === 'person' && <text x={cx} y={cy - 16} fontSize={16} fontWeight={600} fill={STROKES[department]}>{initials(name)}</text>}
                <text x={cx} y={cy + 20} fontSize={15} fontWeight={600} fill="var(--color-heading)">{kind === 'person' ? name : 'Open role'}</text>
                <text x={cx} y={cy + 40} fontSize={13} fill="var(--color-muted-foreground)">{node.data.roleName}</text>
              </g>
            )}
          </g>
        )
      })}
      {nodes.filter((node) => node.data.kind === 'department' || node.data.kind === 'team').map((node) => {
        const { cx, cy, r } = place(node)
        const isDepartment = node.data.kind === 'department'
        const isVisible = isDepartment ? focus.depth < 1 || focus === node : r > 45 && r < 700
        if (isVisible === false) return null
        return (
          <text
            key={`label-${node.data.id}`}
            x={cx}
            y={isDepartment ? cy - r + 26 : cy - r - 6}
            textAnchor="middle"
            fontSize={isDepartment ? 18 : Math.max(11, Math.min(15, r / 6))}
            fontWeight={600}
            fill="var(--color-heading)"
            stroke="var(--color-background)"
            strokeWidth={4}
            paintOrder="stroke"
            pointerEvents="none"
          >
            {node.data.name}
          </text>
        )
      })}
    </svg>
  )
}
