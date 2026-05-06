import Topbar from '../components/Topbar.jsx';
import { Icon } from '../components/Icons.jsx';

export default function Settings() {
  return (
    <>
      <Topbar
        title="Einstellungen"
        sub="Konfiguration und Integrationen"
        showLive={false}
        actions={<button className="btn btn-primary">Speichern</button>}
      />

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h2>Allgemein</h2>
          </div>
          <SettingRow label="Zeitzone" value="Europe/Zurich (UTC+1)" />
          <SettingRow label="Sprache" value="Deutsch (DE)" />
          <SettingRow label="Theme" value="Dark (System)" />
          <SettingRow label="Datenaufbewahrung" value="90 Tage" />
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Benachrichtigungen</h2>
          </div>
          <SettingToggle label="Critical Events" desc="Slack, E-Mail, Push" enabled />
          <SettingToggle label="Wöchentlicher Report" desc="Jeden Montag 09:00" enabled />
          <SettingToggle label="Neue Insights" desc="Bei erkannten Mustern" enabled={false} />
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>
            <Icon.Sparkles style={{ color: 'var(--accent)', width: 16, height: 16 }} />
            KI-Analyse
          </h2>
          <span className="card-sub">Konfiguration der automatischen Auswertung</span>
        </div>
        <SettingRow label="Modell" value="Claude Sonnet 4.6" />
        <SettingRow label="Confidence-Schwelle" value="75%" />
        <SettingRow label="Auto-Klassifizierung" value="Aktiv" />
        <SettingRow label="API Status" value={<span style={{ color: 'var(--accent)' }}>● Verbunden</span>} />
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Integrationen</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <IntegrationRow name="Slack" status="connected" sub="#alerts-prod, #alerts-staging" />
          <IntegrationRow name="PagerDuty" status="connected" sub="On-Call Routing aktiv" />
          <IntegrationRow name="Datadog" status="disconnected" sub="Nicht konfiguriert" />
          <IntegrationRow name="GitHub" status="connected" sub="Auto-Issue für Critical Events" />
        </div>
      </div>
    </>
  );
}

function SettingRow({ label, value }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13,
    }}>
      <span style={{ color: 'var(--text-2)' }}>{label}</span>
      <span style={{ color: 'var(--text-1)' }}>{value}</span>
    </div>
  );
}

function SettingToggle({ label, desc, enabled }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px 0', borderBottom: '1px solid var(--border)',
    }}>
      <div>
        <div style={{ fontSize: 13, color: 'var(--text-1)' }}>{label}</div>
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1 }}>{desc}</div>
      </div>
      <div style={{
        width: 36, height: 20, borderRadius: 10,
        background: enabled ? 'var(--accent)' : 'var(--bg-3)',
        position: 'relative', transition: 'background 0.15s',
        cursor: 'pointer',
      }}>
        <div style={{
          width: 16, height: 16, borderRadius: '50%', background: '#fff',
          position: 'absolute', top: 2, left: enabled ? 18 : 2,
          transition: 'left 0.15s',
        }} />
      </div>
    </div>
  );
}

function IntegrationRow({ name, status, sub }) {
  const isConnected = status === 'connected';
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 14px', background: 'var(--bg-2)', borderRadius: 'var(--radius-sm)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 6, background: 'var(--bg-3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 600, fontSize: 12, color: 'var(--text-2)',
        }}>
          {name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-3)' }}>{sub}</div>
        </div>
      </div>
      <span style={{
        fontSize: 11, padding: '3px 9px', borderRadius: 999, fontWeight: 500,
        background: isConnected ? 'var(--accent-dim)' : 'var(--bg-3)',
        color: isConnected ? 'var(--accent)' : 'var(--text-3)',
      }}>
        {isConnected ? '● Verbunden' : 'Nicht verbunden'}
      </span>
    </div>
  );
}
