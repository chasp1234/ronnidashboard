import './App.css'

const status = {
  agent: 'running',
  task: 'Deploying dashboard shell',
  codex5h: 96,
  codexWeekly: 87,
  github: 'active',
  cloudflare: 'active',
}

function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Alert({ children }) {
  return <div className="alert">{children}</div>
}

export default function App() {
  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">Ronni Operational Dashboard</p>
          <h1>Control room</h1>
          <p className="sub">Stato agente, usage Codex, scadenze e progetto attivo. Niente fumo. Solo leva.</p>
        </div>
      </header>

      <div className="grid">
        <Card title="Agent status">
          <p><strong>State:</strong> {status.agent}</p>
          <p><strong>Current task:</strong> {status.task}</p>
          <Alert><strong>Live:</strong> il motore è acceso e sta macinando.</Alert>
        </Card>

        <Card title="Codex usage">
          <p><strong>5h window:</strong> {status.codex5h}% left</p>
          <p><strong>Weekly:</strong> {status.codexWeekly}% left</p>
          <div className="mini">Soglie alert: 50% / 25% / 10%</div>
        </Card>

        <Card title="Token watch">
          <p><strong>GitHub:</strong> {status.github}</p>
          <p><strong>Cloudflare:</strong> {status.cloudflare}</p>
          <div className="mini">Scadenze e alert arriveranno qui dentro.</div>
        </Card>

        <Card title="Project pulse">
          <p><strong>Current project:</strong> agent-dashboard</p>
          <p><strong>Next move:</strong> deploy shell live on Cloudflare</p>
          <blockquote>Quando qui compare roba utile, smetti di chiederti se sto lavorando davvero.</blockquote>
        </Card>
      </div>
    </main>
  )
}
