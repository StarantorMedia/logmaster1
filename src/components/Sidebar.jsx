import { NavLink } from 'react-router-dom';
import { Icon } from './Icons.jsx';

export default function Sidebar({ stats }) {
  const criticalCount = stats?.by_level?.critical || 0;

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo" />
        <div>
          <div className="brand-title">
            LogMaster
            <span className="brand-tag">Pro</span>
          </div>
          <div className="brand-sub">Log Intelligence</div>
        </div>
      </div>

      <nav className="nav">
        <div className="nav-section">Workspace</div>
        <NavLink to="/" end className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <Icon.Dashboard />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/logs" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <Icon.Logs />
          <span>Logs</span>
          <span className="nav-badge">{stats?.total ?? 0}</span>
        </NavLink>
        <NavLink to="/alerts" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <Icon.Alerts />
          <span>Alerts</span>
          {criticalCount > 0 && <span className="nav-badge alert">{criticalCount}</span>}
        </NavLink>
        <NavLink to="/insights" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <Icon.Insights />
          <span>Insights</span>
        </NavLink>

        <div className="nav-section">System</div>
        <NavLink to="/servers" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <Icon.Server />
          <span>Server</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
          <Icon.Settings />
          <span>Einstellungen</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="avatar">MR</div>
          <div className="user-info">
            <div className="user-name">Marc Reinhardt</div>
            <div className="user-email">m.reinhardt@logmaster.io</div>
          </div>
        </div>
        <div className="system-status">
          <div className="status-dot" />
          <span>Alle Systeme operativ</span>
        </div>
      </div>
    </aside>
  );
}
