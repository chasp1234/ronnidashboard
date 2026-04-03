import './App.css'
import state from '../dashboard-state.json'

function StatPill({ label, value, tone = 'neutral' }) {
  return (
    <div className={`pill ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function Panel({ title, children, compact = false }) {
  return (
    <section className={`panel ${compact ? 'compact' : ''}`}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Event({ level, title, text }) {
  return (
    <div className={`event ${level}`}>
      <div className="eventTitle">{title}</div>
      <div className="eventText">{text}</div>
    </div>
  )
}

export default function App() {
  const { agent, usage, expiry, project, events } = state

  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">RONNI / OPERATIONAL COCKPIT</p>
          <h1>One glance. No bullshit.</h1>
          <p className="sub">Stato vivo, consumo, scadenze, progetto attivo. Le cazzate decorative stanno in panchina. Qui comanda il segnale.</p>
        </div>
        <div className="heroPills">
          <StatPill label="Agent" value={agent.status} tone="good" />
          <StatPill label="5h" value={`${usage.codex5h.remaining}%`} />
          <StatPill label="Week" value={`${usage.codexWeekly.remaining}%`} />
        </div>
      </header>

      <section className="heroBand">
        <div>
          <div className="bandLabel">Current task</div>
          <div className="bandValue">{agent.currentTask}</div>
        </div>
        <div>
          <div className="bandLabel">Last output</div>
          <div className="bandValue">{agent.lastOutput}</div>
        </div>
        <div>
          <div className="bandLabel">Updated</div>
          <div className="bandValue">{agent.updatedAt}</div>
        </div>
      </section>

      <div className="layout">
        <div className="mainCol">
          <Panel title="Event feed">
            <div className="eventList">
              {events.map((event, index) => <Event key={index} {...event} />)}
            </div>
          </Panel>

          <Panel title="Project pulse">
            <div className="stack">
              <div><span className="muted">Project</span><strong>{project.name}</strong></div>
              <div><span className="muted">Milestone</span><strong>{project.milestone}</strong></div>
              <div><span className="muted">Next move</span><strong>{project.nextMove}</strong></div>
            </div>
          </Panel>
        </div>

        <aside className="sideCol">
          <Panel title="Codex watch" compact>
            <div className="meterWrap">
              <div className="meterLabel"><span>5h window</span><strong>{usage.codex5h.remaining}%</strong></div>
              <div className="meter"><div className="fill" style={{ width: `${usage.codex5h.remaining}%` }} /></div>
            </div>
            <div className="meterWrap">
              <div className="meterLabel"><span>Weekly</span><strong>{usage.codexWeekly.remaining}%</strong></div>
              <div className="meter"><div className="fill alt" style={{ width: `${usage.codexWeekly.remaining}%` }} /></div>
            </div>
            <p className="tiny">Alert veri a 50% / 25% / 10%, scritti chiari e non da centralino sedato.</p>
          </Panel>

          <Panel title="Token watch" compact>
            <div className="stack tight">
              <div><span className="muted">GitHub</span><strong>{expiry.githubToken.status}</strong></div>
              <div><span className="muted">Cloudflare</span><strong>{expiry.cloudflareToken.status}</strong></div>
            </div>
            <p className="tiny">Le scadenze entrano qui appena le leghiamo al sync vero.</p>
          </Panel>
        </aside>
      </div>
    </main>
  )
}
