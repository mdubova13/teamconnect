import { BrowserRouter, Route, Routes } from 'react-router'
import { DashboardScreen } from './screens/dashboard'
import { Layout } from './screens/layout'
import { MapScreen } from './screens/map'
import { EditProfileScreen, PersonScreen } from './screens/person'
import { NewRequestScreen, NewRoleScreen } from './screens/request-new'
import { RequestsScreen } from './screens/requests'
import { SearchScreen } from './screens/search'
import { NotFound, TeamScreen } from './screens/team'
import { StoreProvider } from './store'

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<MapScreen />} />
            <Route path="search" element={<SearchScreen />} />
            <Route path="people/:personId" element={<PersonScreen />} />
            <Route path="teams/:teamId" element={<TeamScreen />} />
            <Route path="people/:personId/edit" element={<EditProfileScreen />} />
            <Route path="teams/:teamId/request" element={<NewRequestScreen />} />
            <Route path="teams/:teamId/roles/new" element={<NewRoleScreen />} />
            <Route path="*" element={<NotFound what="Page" />} />
            <Route path="requests" element={<RequestsScreen />} />
            <Route path="dashboard" element={<DashboardScreen />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
