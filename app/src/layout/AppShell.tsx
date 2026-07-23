import { NavLink, Outlet } from 'react-router-dom';
import './AppShell.css';

const NAV_ITEMS = [
  { to: '/fleet', label: 'Fleet Overview' },
  { to: '/datacenter', label: 'NeuralGuard Data Center' },
  { to: '/use-case-switcher', label: 'Use-Case Switcher' },
];

export default function AppShell() {
  return (
    <div className="app-shell">
      <header className="app-shell__topstrip">
        <div className="brand">
          <div className="brand-mark" />
          <div>
            <div className="brand-name">NeuroCell</div>
            <div className="brand-sub">EMS / BESS Intelligence</div>
          </div>
        </div>
        <nav className="app-shell__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `app-shell__nav-link${isActive ? ' app-shell__nav-link--active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
