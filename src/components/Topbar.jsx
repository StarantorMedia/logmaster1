import { Icon } from './Icons.jsx';

export default function Topbar({ title, sub, showLive = true, actions }) {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h1>{title}</h1>
        {sub && <p className="topbar-sub">{sub}</p>}
      </div>
      <div className="topbar-actions">
        {showLive && (
          <span className="live-indicator">
            <span className="live-dot" />
            Live
          </span>
        )}
        {actions ?? (
          <>
            <button className="btn">
              <Icon.Refresh /> Aktualisieren
            </button>
            <button className="btn btn-primary">
              <Icon.Download /> Export
            </button>
          </>
        )}
      </div>
    </header>
  );
}
