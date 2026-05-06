import { useState, useMemo } from 'react';
import Topbar from '../components/Topbar.jsx';
import LogDetailModal from '../components/LogDetailModal.jsx';
import { Icon } from '../components/Icons.jsx';
import { logs } from '../lib/data.js';
import { formatTime, severityClass } from '../lib/format.js';

export default function Alerts() {
  const critical = useMemo(
    () => logs.filter((l) => l.log_level === 'critical' || l.log_level === 'error')
              .sort((a, b) => b.analysis.severity_score - a.analysis.severity_score)
              .slice(0, 30),
    []
  );
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Topbar
        title="Alerts"
        sub={`${critical.length} aktive Alarme nach Severity sortiert`}
      />

      <div className="card">
        <div className="card-head">
          <h2>
            <Icon.AlertTriangle style={{ color: 'var(--critical)', width: 16, height: 16 }} />
            Priorisierte Alarme
          </h2>
          <span className="card-sub">Höchste Severity zuerst</span>
        </div>

        <div className="recent-list" style={{ maxHeight: 'none' }}>
          {critical.map((l) => {
            const sev = l.analysis.severity_score;
            return (
              <div
                key={l.id}
                className="recent-item"
                onClick={() => setSelected(l)}
                style={{
                  gridTemplateColumns: '36px 60px 90px 1fr auto auto',
                }}
              >
                <span style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 28, height: 28, borderRadius: 6,
                  background: sev >= 9 ? 'rgba(232,72,85,0.15)' : 'rgba(255,107,107,0.12)',
                  color: sev >= 9 ? 'var(--critical)' : 'var(--error)',
                }}>
                  <Icon.AlertTriangle style={{ width: 14, height: 14 }} />
                </span>
                <span className="recent-time">{formatTime(l.timestamp).slice(6, 11)}</span>
                <span><span className={`pill level-${l.log_level}`}>{l.log_level}</span></span>
                <span className="recent-msg">{l.raw_log_message}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                  {l.server_name}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 500 }}>
                  {sev}/10
                  <div className="severity-bar">
                    <div className={`severity-bar-fill ${severityClass(sev)}`} style={{ width: `${sev * 10}%` }} />
                  </div>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {selected && <LogDetailModal log={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
