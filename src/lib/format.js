export function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function formatTimeShort(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
}

export function formatDateShort(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('de-DE', { day: '2-digit', month: 'short' });
}

export function relativeTime(iso) {
  const d = new Date(iso);
  const now = Date.now();
  const diff = Math.floor((now - d.getTime()) / 1000);
  if (diff < 60) return 'gerade eben';
  if (diff < 3600) return `vor ${Math.floor(diff / 60)} Min`;
  if (diff < 86400) return `vor ${Math.floor(diff / 3600)} Std`;
  return `vor ${Math.floor(diff / 86400)} Tg`;
}

export function severityClass(score) {
  if (score >= 9) return 'sev-crit';
  if (score >= 7) return 'sev-high';
  if (score >= 4) return 'sev-mid';
  return 'sev-low';
}

export const CATEGORY_COLORS = {
  Security: '#b46cff',
  Performance: '#ffb547',
  Network: '#4dd0ff',
  Application: '#00d4aa',
  System: '#9aa3bd',
};

export const LEVEL_COLORS = {
  info: '#4d90ff',
  warning: '#f5b942',
  error: '#ff6b6b',
  critical: '#e84855',
};
