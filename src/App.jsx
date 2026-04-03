import './App.css'
import state from '../dashboard-state.json'

function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Event({ level, title, text }) {
  return (
    <div className={`event ${level}`}>
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  )
}

export default function App() {
  const { agent, usage, expiry, project, events } = state

  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">Ronni Operational Dashboard</p>
          <h1>Control room</h1>
          <p className="sub">Non una vetrina. Un cruscotto per capire cosa sto facendo, quanto stiamo consumando e dove sta il prossimo cazzo di collo di bottiglia.</p>
        </div>
      </header>

      <div className="grid">
        <Card title="Agent status">
          <p><strong>Name:</strong> {agent.name}</p>
          <p><strong>Status:</strong> {agent.status}</p>
          <p><strong>Current task:</strong> {agent.currentTask}</p>
          <p><strong>Last output:</strong> {agent.lastOutput}</p>
          <div className="mini"><strong>Updated:</strong> {agent.updatedAt}</div>
          {agent.blocker ? <div className="alert danger"><strong>Blocker:</strong> {agent.blocker}</div> : <div className="alert"><strong>Live:</strong> il motore è acceso e sta macinando davvero.</div>}
        </Card>

        <Card title="Codex usage">
          <p><strong>5h window:</strong> {usage.codex5h.remaining}% left</p>
          <p><strong>Weekly:</strong> {usage.codexWeekly.remaining}% left</p>
          <blockquote>Alert previsti a 50%, 25%, 10%. E te lo dirò chiaro, non con frasi da centralinista lobotomizzato.</blockquote>
        </Card>

        <Card title="Token watch">
          <p><strong>GitHub:</strong> {expiry.githubToken.status}</p>
          <p><strong>Cloudflare:</strong> {expiry.cloudflareToken.status}</p>
          <div className="mini">Le scadenze vere entrano qui appena fissiamo il layer di sync.</div>
        </Card>

        <Card title="Project pulse">
          <p><strong>Current project:</strong> {project.name}</p>
          <p><strong>Milestone:</strong> {project.milestone}</p>
          <p><strong>Next move:</strong> {project.nextMove}</p>
        </Card>
      </div>

      <section className="eventsPanel">
        <h2>Event feed</h2>
        <div className="eventsList">
          {events.map((event, index) => (
            <Event key={index} {...event} />
          ))}
        </div>
      </section>
    </main>
  )
}
