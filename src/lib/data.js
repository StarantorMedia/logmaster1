import logsRaw from '../data/logs.json';

export const logs = logsRaw;

export function getStats() {
  const total = logs.length;
  const byLevel = { info: 0, warning: 0, error: 0, critical: 0 };
  const byServer = {};
  const byCategory = {};
  const byHour = {};

  for (const l of logs) {
    byLevel[l.log_level] = (byLevel[l.log_level] || 0) + 1;
    byServer[l.server_name] = (byServer[l.server_name] || 0) + 1;
    const cat = l.analysis?.category || 'Unknown';
    byCategory[cat] = (byCategory[cat] || 0) + 1;
    const hourKey = l.timestamp.slice(0, 13);
    byHour[hourKey] = (byHour[hourKey] || 0) + 1;
  }

  const errorCount = byLevel.error + byLevel.critical;
  const errorRate = total > 0 ? +(errorCount / total * 100).toFixed(1) : 0;

  const timeline = Object.keys(byHour).sort().map((k) => ({
    hour: k,
    label: new Date(k + ':00:00Z').toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
    count: byHour[k],
  }));

  return {
    total,
    error_rate: errorRate,
    error_count: errorCount,
    by_level: byLevel,
    by_server: byServer,
    by_category: byCategory,
    timeline,
  };
}

export function getServers() {
  return Array.from(new Set(logs.map((l) => l.server_name))).sort();
}

export function getServerStats(serverName) {
  const sl = logs.filter((l) => l.server_name === serverName);
  const errors = sl.filter((l) => l.log_level === 'error' || l.log_level === 'critical').length;
  const warnings = sl.filter((l) => l.log_level === 'warning').length;
  const avgSev = sl.length > 0
    ? sl.reduce((a, l) => a + l.analysis.severity_score, 0) / sl.length
    : 0;
  return {
    total: sl.length,
    errors,
    warnings,
    avgSev: +avgSev.toFixed(1),
    healthScore: Math.max(0, Math.round(100 - (errors / Math.max(sl.length, 1)) * 100)),
  };
}

export function getById(id) {
  const numId = Number(id);
  if (!Number.isInteger(numId)) return null;
  return logs.find((l) => l.id === numId) || null;
}

export function filterLogs({ server, level, category, search, sort = 'timestamp', order = 'desc' }) {
  let result = [...logs];
  if (server) result = result.filter((l) => l.server_name === server);
  if (level) result = result.filter((l) => l.log_level === level);
  if (category) result = result.filter((l) => l.analysis?.category === category);
  if (search) {
    const s = search.toLowerCase();
    result = result.filter((l) =>
      l.raw_log_message.toLowerCase().includes(s) ||
      (l.analysis?.cause || '').toLowerCase().includes(s)
    );
  }
  const dir = order === 'asc' ? 1 : -1;
  result.sort((a, b) => {
    let av, bv;
    if (sort === 'timestamp') { av = a.timestamp; bv = b.timestamp; }
    else if (sort === 'severity') { av = a.analysis.severity_score; bv = b.analysis.severity_score; }
    else { av = a.log_level; bv = b.log_level; }
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
  return result;
}
