import { useMemo } from 'react';
import Topbar from '../components/Topbar.jsx';
import { Icon } from '../components/Icons.jsx';
import { logs } from '../lib/data.js';

export default function Insights() {
  const insights = useMemo(() => {
    const causeMap = {};
    for (const l of logs) {
      const key = l.analysis.cause;
      if (!causeMap[key]) {
        causeMap[key] = {
          cause: key,
          solution: l.analysis.solution,
          category: l.analysis.category,
          count: 0,
          avgSev: 0,
          avgConf: 0,
        };
      }
      causeMap[key].count += 1;
      causeMap[key].avgSev += l.analysis.severity_score;
      causeMap[key].avgConf += l.analysis.confidence;
    }
    return Object.values(causeMap).map((c) => ({
      ...c,
      avgSev: +(c.avgSev / c.count).toFixed(1),
      avgConf: Math.round(c.avgConf / c.count),
    })).sort((a, b) => b.count * b.avgSev - a.count * a.avgSev).slice(0, 12);
  }, []);

  return (
    <>
      <Topbar
        title="Insights"
        sub="KI-erkannte wiederkehrende Muster und Empfehlungen"
      />

      <div className="card">
        <div className="card-head">
          <h2>
            <Icon.Sparkles style={{ color: 'var(--accent)', width: 16, height: 16 }} />
            Top wiederkehrende Probleme
          </h2>
          <span className="card-sub">Sortiert nach Impact (Häufigkeit × Severity)</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {insights.map((it, i) => (
            <div key={i} style={{
              background: 'var(--bg-2)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              padding: '14px 16px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 24, height: 24, borderRadius: 4,
                    background: 'var(--bg-3)',
                    fontSize: 11, fontWeight: 600, color: 'var(--text-2)',
                    fontVariantNumeric: 'tabular-nums', flexShrink: 0,
                  }}>
                    {i + 1}
                  </span>
                  <span className={`pill cat-${it.category}`}>{it.category}</span>
                </div>
                <div style={{ display: 'flex', gap: 14, fontSize: 11.5, color: 'var(--text-3)', alignItems: 'center' }}>
                  <span><strong style={{ color: 'var(--text-1)', fontVariantNumeric: 'tabular-nums' }}>{it.count}×</strong> erkannt</span>
                  <span>Severity <strong style={{ color: 'var(--text-1)' }}>{it.avgSev}</strong></span>
                  <span>Confidence <strong style={{ color: 'var(--accent)' }}>{it.avgConf}%</strong></span>
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-1)', lineHeight: 1.5, marginBottom: 6 }}>
                {it.cause}
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
                <Icon.Lightbulb style={{ width: 14, height: 14, color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                <span>{it.solution}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
