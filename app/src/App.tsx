import { Navigate, Route, BrowserRouter, Routes } from 'react-router-dom';
import AppShell from './layout/AppShell';
import FleetDashboardPage from './pages/FleetDashboardPage';
import DatacenterPage from './pages/DatacenterPage';
import UseCaseSwitcherPage from './pages/UseCaseSwitcherPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/fleet" replace />} />
          <Route path="fleet" element={<FleetDashboardPage />} />
          <Route path="datacenter" element={<DatacenterPage />} />
          <Route path="use-case-switcher" element={<UseCaseSwitcherPage />} />
          <Route path="*" element={<Navigate to="/fleet" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
