import { useMemo } from 'react';
import Topbar from '../components/Topbar.jsx';
import { Icon } from '../components/Icons.jsx';
import { getServers, getServerStats } from '../lib/data.js';

const SERVER_META = {
  'Webserver-01': { region: 'eu-central-1', ip: '10.0.1.21', os: 'Ubuntu 22.04 LTS' },
  'Webserver-02': { region: 'eu-central-1', ip: '10.0.1.22', os: 'Ubuntu 22.04 LTS' },
  'Webserver-03': { region: 'eu-west-1', ip: '10.0.2.18', os: 'Ubuntu 24.04 LTS' },
};

export default function Servers() {
  const servers = useMemo(getServers, []);

  return (
    <>
      <Topbar
        title="Server"
        sub="Status der überwachten Endpunkte"
      />

      <div className="server-grid">
        {servers.map((s) => {
          const stats = getServerStats(s);
          const meta = SERVER_META[s] || { region: 'unknown', ip: '—', os: '—' };
          const meterCls = stats.healthScore < 50 ? 'crit' : stats.healthScore < 80 ? 'warn' : '';

          return (
            <div className="server-card" key={s}>
              <div className="server-head">
                <div>
                  <div className="server-name">{s}</div>
                  <div className="server-meta">{meta.ip} · {meta.region}</div>
                </div>
                <div className="server-status">
                  <span className="status-dot" />
                  Online
                </div>
              </div>

              <div className="server-stats">
                <div className="server-stat">
                  <div className="server-stat-label">Logs (36h)</div>
                  <div className="server-stat-value">{stats.total}</div>
                </div>
                <div className="server-stat">
                  <div className="server-stat-label">Errors</div>
                  <div className="server-stat-value" style={{
                    color: stats.errors > 20 ? 'var(--critical)' : 'var(--text-1)',
                  }}>
                    {stats.errors}
                  </div>
                </div>
                <div className="server-stat">
                  <div className="server-stat-label">Avg Severity</div>
                  <div className="server-stat-value">{stats.avgSev}</div>
                </div>
                <div className="server-stat">
                  <div className="server-stat-label">Warnings</div>
                  <div className="server-stat-value">{stats.warnings}</div>
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 500 }}>
                  Health Score · {stats.healthScore}%
                </div>
                <div className="server-meter">
                  <div className="meter-track">
                    <div className={`meter-fill ${meterCls}`} style={{ width: `${stats.healthScore}%` }} />
                  </div>
                </div>
              </div>

              <div style={{
                marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)',
                display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--text-3)',
              }}>
                <span><Icon.Cpu style={{ width: 12, height: 12, verticalAlign: '-2px', marginRight: 4 }} />{meta.os}</span>
                <span>Uptime 99.97%</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
