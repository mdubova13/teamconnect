import { createContext, useContext, useState, type ReactNode } from 'react'
import { INITIAL_REQUESTS, TEAMS, type ChangeRequest, type Team } from './data'

interface Store {
  teams: Team[]
  requests: ChangeRequest[]
  submitRequest: (request: Omit<ChangeRequest, 'id' | 'status' | 'author'>) => void
  resolveRequest: (id: string, status: 'approved' | 'rejected', comment?: string) => void
}

const StoreContext = createContext<Store | null>(null)

// ponytail: in-memory state, a real API replaces it in PZ3
export function StoreProvider({ children }: { children: ReactNode }) {
  const [teams, setTeams] = useState(TEAMS)
  const [requests, setRequests] = useState(INITIAL_REQUESTS)

  function submitRequest(request: Omit<ChangeRequest, 'id' | 'status' | 'author'>) {
    setRequests((current) => [{ ...request, id: `q${Date.now()}`, status: 'pending', author: 'Andrii Melnyk' }, ...current])
  }

  function resolveRequest(id: string, status: 'approved' | 'rejected', comment?: string) {
    const request = requests.find((item) => item.id === id)
    setRequests((current) => current.map((item) => (item.id === id ? { ...item, status, comment } : item)))
    if (status === 'approved' && request) {
      setTeams((current) => current.map((team) => team.id === request.teamId
        ? { ...team, roles: team.roles.map((role) => (role.id === request.roleId ? { ...role, personId: request.personId } : role)) }
        : team))
    }
  }

  return <StoreContext value={{ teams, requests, submitRequest, resolveRequest }}>{children}</StoreContext>
}

export function useStore() {
  const store = useContext(StoreContext)
  if (store === null) throw new Error('useStore must be used inside StoreProvider')
  return store
}
