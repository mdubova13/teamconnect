import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { INITIAL_REQUESTS, PEOPLE, TEAMS, USERS, type ChangeRequest, type NewRequest, type Person, type Team, type User } from './data'

interface State {
  people: Person[]
  teams: Team[]
  requests: ChangeRequest[]
  userId: string
}

interface Store extends State {
  user: User
  personById: (id: string | null) => Person | undefined
  canEditTeam: (team: Team) => boolean
  switchUser: (personId: string) => void
  submitRequest: (request: NewRequest) => void
  resolveRequest: (id: string, status: 'approved' | 'rejected', comment?: string) => void
  withdrawRequest: (id: string) => void
  updatePerson: (id: string, changes: Pick<Person, 'location' | 'email' | 'skills'>) => void
  resetDemo: () => void
  notice: string
  announce: (message: string) => void
}

const STORAGE_KEY = 'teamconnect-state-v2'
const INITIAL: State = { people: PEOPLE, teams: TEAMS, requests: INITIAL_REQUESTS, userId: USERS[0].personId }

function load(): State {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw === null) return INITIAL
  try {
    return JSON.parse(raw) as State
  } catch (error) {
    console.warn('Saved demo state is corrupted, starting from the initial data', error)
    return INITIAL
  }
}

function applyApproved(teams: Team[], request: ChangeRequest): Team[] {
  return teams.map((team) => {
    if (team.id !== request.teamId) return team
    if (request.kind === 'add-role') {
      return { ...team, roles: [...team.roles, { id: `r${Date.now()}`, name: request.roleName, personId: null, share: request.share, skills: request.skills }] }
    }
    return { ...team, roles: team.roles.map((role) => (role.id === request.roleId ? { ...role, personId: request.personId } : role)) }
  })
}

// ponytail: localStorage instead of an API, a backend replaces it when real companies use it
export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load)
  const [notice, setNotice] = useState('')
  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(state)), [state])

  const user = USERS.find((item) => item.personId === state.userId) ?? USERS[0]
  const personById = (id: string | null) => state.people.find((person) => person.id === id)
  const update = (changes: Partial<State>) => setState((current) => ({ ...current, ...changes }))

  const store: Store = {
    ...state,
    user,
    personById,
    notice,
    announce: setNotice,
    canEditTeam: (team) => user.role === 'hr' || team.leadId === user.personId,
    switchUser: (personId) => {
      update({ userId: personId })
      setNotice(`Now viewing as ${personById(personId)?.name}`)
    },
    submitRequest: (request) => {
      const created = { ...request, id: `q${Date.now()}`, status: 'pending', authorId: user.personId } as ChangeRequest
      update({ requests: [created, ...state.requests] })
    },
    resolveRequest: (id, status, comment) => {
      const request = state.requests.find((item) => item.id === id)
      if (request === undefined) return
      update({
        requests: state.requests.map((item) => (item.id === id ? { ...item, status, comment } : item)),
        teams: status === 'approved' ? applyApproved(state.teams, request) : state.teams,
      })
      setNotice(status === 'approved' ? 'Request approved, the map is updated' : 'Request rejected, the author sees your reason')
    },
    withdrawRequest: (id) => {
      update({ requests: state.requests.map((item) => (item.id === id ? { ...item, status: 'withdrawn' } : item)) })
      setNotice('Request withdrawn')
    },
    updatePerson: (id, changes) => {
      update({ people: state.people.map((person) => (person.id === id ? { ...person, ...changes } : person)) })
      setNotice('Profile saved')
    },
    resetDemo: () => {
      setState(INITIAL)
      setNotice('Demo data reset')
    },
  }

  return <StoreContext value={store}>{children}</StoreContext>
}

const StoreContext = createContext<Store | null>(null)

export function useStore() {
  const store = useContext(StoreContext)
  if (store === null) throw new Error('useStore must be used inside StoreProvider')
  return store
}
