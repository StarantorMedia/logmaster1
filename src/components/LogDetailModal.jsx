import { useEffect } from 'react';
import { Icon } from './Icons.jsx';
import { formatTime, severityClass } from '../lib/format.js';

export default function LogDetailModal({ log, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!log) return null;

  const conf = Math.max(0, Math.min(100, log.analysis.confidence));
  const sev = Math.max(1, Math.min(10, log.analysis.severity_score));
  const segments = Array.from({ length: 10 }, (_, i) => {
    if (i >= sev) return { active: false };
    if (sev >= 9) return { active: true, cls: 'crit' };
    if (sev >= 7) return { active: true, cls: 'high' };
    if (sev >= 4) return { active: true, cls: 'mid' };
    return { active: true, cls: 'low' };
  });

  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-panel">
        <div className="modal-head">
          <div className="modal-title">
            <h2>Log Detail</h2>
            <span className="modal-id">#{log.id}</span>
            <span className={`pill level-${log.log_level}`}>{log.log_level}</span>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Schließen">
            <Icon.Close />
          </button>
        </div>

        <div className="modal-body">
          <div className="ai-banner">
            <Icon.Sparkles className="ai-banner-icon" />
            <span>
              <strong>KI-Analyse abgeschlossen</strong> · Diese Auswertung wurde automatisch generiert
            </span>
          </div>

          <div className="detail-section">
            <span className="detail-label">
              <Icon.Database /> Raw Log Message
            </span>
            <div className="detail-raw">{log.raw_log_message}</div>
          </div>

          <div className="detail-meta">
            <div className="detail-card">
              <div className="detail-card-label">Zeitstempel</div>
              <div className="detail-value">{formatTime(log.timestamp)}</div>
            </div>
            <div className="detail-card">
              <div className="detail-card-label">Server</div>
              <div className="detail-value" style={{ fontFamily: 'var(--font-mono)' }}>
                {log.server_name}
              </div>
            </div>
            <div className="detail-card">
              <div className="detail-card-label">Kategorie</div>
              <div className="detail-value">
                <span className={`pill cat-${log.analysis.category}`}>{log.analysis.category}</span>
              </div>
            </div>
            <div className="detail-card">
              <div className="detail-card-label">Log Level</div>
              <div className="detail-value">
                <span className={`pill level-${log.log_level}`}>{log.log_level}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <span className="detail-label">
              <Icon.Brain /> Erkannte Ursache
            </span>
            <div className="detail-value">{log.analysis.cause}</div>
          </div>

          <div className="detail-section">
            <span className="detail-label">
              <Icon.Lightbulb /> Empfohlene Maßnahme
            </span>
            <div className="detail-value">{log.analysis.solution}</div>
          </div>

          <div className="detail-meta">
            <div className="detail-card">
              <div className="detail-card-label">Confidence Score</div>
              <div className="confidence-row">
                <div className="confidence-bar">
                  <div className="confidence-fill" style={{ width: `${conf}%` }} />
                </div>
                <span className="confidence-value">{conf}%</span>
              </div>
            </div>
            <div className="detail-card">
              <div className="detail-card-label">Severity</div>
              <div className="severity-row">
                <span className="severity-num">{sev}</span>
                <span className="severity-max">/ 10</span>
              </div>
              <div className="severity-meter">
                {segments.map((s, i) => (
                  <span
                    key={i}
                    className={`severity-segment${s.active ? ' ' + s.cls : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { severityClass };
