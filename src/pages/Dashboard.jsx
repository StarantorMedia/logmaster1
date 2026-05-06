import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import Topbar from '../components/Topbar.jsx';
import LogDetailModal from '../components/LogDetailModal.jsx';
import { Icon } from '../components/Icons.jsx';
import { logs, getStats } from '../lib/data.js';
import { formatTimeShort, CATEGORY_COLORS } from '../lib/format.js';

export default function Dashboard() {
  const stats = useMemo(getStats, []);
  const navigate = useNavigate();
  const [selectedLog, setSelectedLog] = useState(null);
  const [chartTab, setChartTab] = useState('24h');

  const serverData = Object.entries(stats.by_server).map(([name, count]) => ({ name, count }));
  const categoryData = Object.entries(stats.by_category).map(([name, value]) => ({ name, value }));
  const timelineData = stats.timeline.map((p) => ({
    time: p.label,
    logs: p.count,
  }));

  const recentCritical = logs
    .filter((l) => l.log_level === 'critical' || l.log_level === 'error')
    .slice(0, 6);

  let topCat = '—', topCount = 0;
  for (const [c, n] of Object.entries(stats.by_category)) {
    if (n > topCount) { topCount = n; topCat = c; }
  }

  return (
    <>
      <Topbar
        title="Dashboard"
        sub="Echtzeit-Übersicht aller Server-Logs und KI-Auswertungen"
      />

      <div className="kpi-grid">
        <KpiCard
          icon={<Icon.Database />}
          label="Total Logs"
          value={stats.total.toLocaleString('de-DE')}
          trend={<><Icon.TrendUp /> +12.4% vs. gestern</>}
          trendType="neutral"
        />
        <KpiCard
          icon={<Icon.AlertTriangle />}
          label="Fehlerquote"
          value={`${stats.error_rate}%`}
          trend={`${stats.by_level.error} Errors · ${stats.by_level.critical} Critical`}
          trendType="up"
        />
        <KpiCard
          icon={<Icon.Server />}
          label="Aktive Server"
          value={Object.keys(stats.by_server).length}
          trend={<><Icon.Check /> Alle online</>}
          trendType="down"
        />
        <KpiCard
          icon={<Icon.Tag />}
          label="Top Kategorie"
          value={topCat}
          trend={`${topCount} Einträge`}
          trendType="neutral"
        />
      </div>

      <div className="card">
        <div className="card-head">
          <h2>
            <Icon.Activity style={{ color: 'var(--accent)', width: 16, height: 16 }} />
            Log-Volumen über Zeit
          </h2>
          <div className="tabs">
            <button className={`tab${chartTab === '24h' ? ' active' : ''}`} onClick={() => setChartTab('24h')}>24h</button>
            <button className={`tab${chartTab === '7d' ? ' active' : ''}`} onClick={() => setChartTab('7d')}>7d</button>
            <button className={`tab${chartTab === '30d' ? ' active' : ''}`} onClick={() => setChartTab('30d')}>30d</button>
          </div>
        </div>
        <div style={{ width: '100%', height: 240 }}>
          <ResponsiveContainer>
            <AreaChart data={timelineData} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="logGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4aa" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#00d4aa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: 'var(--text-3)', fontSize: 10 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--text-3)', fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-2)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: '6px',
                  fontSize: 12,
                }}
                labelStyle={{ color: 'var(--text-1)', fontWeight: 500 }}
                cursor={{ stroke: 'var(--accent)', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Area
                type="monotone"
                dataKey="logs"
                stroke="#00d4aa"
                strokeWidth={2}
                fill="url(#logGradient)"
                dot={false}
                activeDot={{ r: 4, fill: '#00d4aa', stroke: '#0a0e1a', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h2>Logs pro Server</h2>
            <span className="card-sub">Letzte 36h</span>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={serverData} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--text-3)', fontSize: 10 }} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-2)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '6px',
                    fontSize: 12,
                  }}
                  cursor={{ fill: 'rgba(0, 212, 170, 0.06)' }}
                />
                <Bar dataKey="count" fill="#00d4aa" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Kategorien</h2>
            <span className="card-sub">Verteilung</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 160, height: 160, flexShrink: 0 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#9aa3bd'} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-2)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: '6px',
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {categoryData.sort((a, b) => b.value - a.value).map((c) => (
                <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5 }}>
                  <span style={{
                    width: 9, height: 9, borderRadius: 2,
                    background: CATEGORY_COLORS[c.name] || '#9aa3bd', flexShrink: 0,
                  }} />
                  <span style={{ color: 'var(--text-2)', flex: 1 }}>{c.name}</span>
                  <span style={{ color: 'var(--text-1)', fontVariantNumeric: 'tabular-nums', fontWeight: 500 }}>
                    {c.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>
            <Icon.AlertTriangle style={{ color: 'var(--critical)', width: 16, height: 16 }} />
            Aktuelle Critical Events
          </h2>
          <button className="btn-link" onClick={() => navigate('/logs')}>
            Alle ansehen →
          </button>
        </div>
        <div className="recent-list">
          {recentCritical.length === 0 ? (
            <div className="empty">Keine kritischen Events.</div>
          ) : (
            recentCritical.map((l) => (
              <div key={l.id} className="recent-item" onClick={() => setSelectedLog(l)}>
                <span className="recent-time">{formatTimeShort(l.timestamp)}</span>
                <span><span className={`pill level-${l.log_level}`}>{l.log_level}</span></span>
                <span className="recent-msg">{l.raw_log_message}</span>
                <span className="recent-server">{l.server_name}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedLog && <LogDetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />}
    </>
  );
}

function KpiCard({ icon, label, value, trend, trendType = 'neutral' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-head">
        <span className="kpi-label">{label}</span>
        <span className="kpi-icon">{icon}</span>
      </div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-trend ${trendType}`}>{trend}</div>
    </div>
  );
}
