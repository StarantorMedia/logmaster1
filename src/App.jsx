import { Routes, Route, Navigate } from 'react-router-dom';
import { useMemo } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Logs from './pages/Logs.jsx';
import Servers from './pages/Servers.jsx';
import Alerts from './pages/Alerts.jsx';
import Insights from './pages/Insights.jsx';
import Settings from './pages/Settings.jsx';
import { getStats } from './lib/data.js';

export default function App() {
  const stats = useMemo(getStats, []);

  return (
    <div className="app">
      <Sidebar stats={stats} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/logs" element={<Logs />} />
          <Route path="/servers" element={<Servers />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
