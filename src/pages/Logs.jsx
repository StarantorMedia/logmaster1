import { useState, useMemo } from 'react';
import Topbar from '../components/Topbar.jsx';
import LogDetailModal from '../components/LogDetailModal.jsx';
import { Icon } from '../components/Icons.jsx';
import { filterLogs, getServers } from '../lib/data.js';
import { formatTime, severityClass } from '../lib/format.js';

export default function Logs() {
  const servers = useMemo(getServers, []);
  const [filters, setFilters] = useState({ server: '', level: '', category: '', search: '' });
  const [sort, setSort] = useState({ key: 'timestamp', order: 'desc' });
  const [selectedLog, setSelectedLog] = useState(null);

  const filtered = useMemo(
    () => filterLogs({ ...filters, sort: sort.key, order: sort.order }),
    [filters, sort]
  );

  const toggleSort = (key) => {
    setSort((s) => s.key === key
      ? { key, order: s.order === 'asc' ? 'desc' : 'asc' }
      : { key, order: 'desc' }
    );
  };

  const reset = () => setFilters({ server: '', level: '', category: '', search: '' });

  return (
    <>
      <Topbar
        title="Logs"
        sub={`${filtered.length.toLocaleString('de-DE')} Einträge · gefiltert nach aktuellen Kriterien`}
      />

      <div className="card">
        <div className="filters">
          <div className="search">
            <Icon.Search />
            <input
              type="text"
              placeholder="Logs durchsuchen (Message, Ursache)..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              maxLength={200}
            />
          </div>
          <select
            value={filters.server}
            onChange={(e) => setFilters({ ...filters, server: e.target.value })}
          >
            <option value="">Alle Server</option>
            {servers.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select
            value={filters.level}
            onChange={(e) => setFilters({ ...filters, level: e.target.value })}
          >
            <option value="">Alle Level</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
            <option value="critical">Critical</option>
          </select>
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">Alle Kategorien</option>
            <option value="Security">Security</option>
            <option value="Performance">Performance</option>
            <option value="Network">Network</option>
            <option value="Application">Application</option>
            <option value="System">System</option>
          </select>
          <button className="btn" onClick={reset}>Reset</button>
        </div>

        <div className="table-wrap">
          <table className="logs-table">
            <thead>
              <tr>
                <th
                  className="sortable"
                  onClick={() => toggleSort('timestamp')}
                  style={{ width: 150 }}
                >
                  Zeit
                  {sort.key === 'timestamp' && (
                    <span className="sort-ind">{sort.order === 'asc' ? '▲' : '▼'}</span>
                  )}
                </th>
                <th style={{ width: 130 }}>Server</th>
                <th style={{ width: 100 }}>Level</th>
                <th style={{ width: 130 }}>Kategorie</th>
                <th>Message</th>
                <th
                  className="sortable"
                  onClick={() => toggleSort('severity')}
                  style={{ width: 110 }}
                >
                  Severity
                  {sort.key === 'severity' && (
                    <span className="sort-ind">{sort.order === 'asc' ? '▲' : '▼'}</span>
                  )}
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    <div className="empty">
                      <Icon.Search className="empty-icon" />
                      <div>Keine Logs gefunden für die gewählten Filter.</div>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((l) => {
                  const sev = l.analysis.severity_score;
                  return (
                    <tr key={l.id} onClick={() => setSelectedLog(l)}>
                      <td className="cell-time">{formatTime(l.timestamp)}</td>
                      <td className="cell-server">{l.server_name}</td>
                      <td><span className={`pill level-${l.log_level}`}>{l.log_level}</span></td>
                      <td><span className={`pill cat-${l.analysis.category}`}>{l.analysis.category}</span></td>
                      <td className="cell-msg" title={l.raw_log_message}>{l.raw_log_message}</td>
                      <td>
                        <div className="cell-sev">
                          <span>{sev}/10</span>
                          <div className="severity-bar">
                            <div
                              className={`severity-bar-fill ${severityClass(sev)}`}
                              style={{ width: `${sev * 10}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="table-foot">
          <span>{filtered.length.toLocaleString('de-DE')} Einträge</span>
          <span style={{ color: 'var(--text-3)', fontSize: 11.5 }}>
            Klick auf eine Zeile öffnet die KI-Analyse
          </span>
        </div>
      </div>

      {selectedLog && <LogDetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />}
    </>
  );
}
