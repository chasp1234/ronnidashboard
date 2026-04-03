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

function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Event({ livello, titolo, testo }) {
  return (
    <div className={`event ${livello}`}>
      <div className="eventTitle">{titolo}</div>
      <div className="eventText">{testo}</div>
    </div>
  )
}

export default function App() {
  const { agente, uso, scadenze, progetto, eventi } = state

  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">RONNI / COCKPIT OPERATIVO</p>
          <h1>Un colpo d’occhio. Zero fumo.</h1>
          <p className="sub">Qui dentro devi capire al volo se sono attivo, se ti sto solo rispondendo, se sto lavorando davvero a qualcosa, quanto siamo messi coi limiti e dove sta il prossimo intoppo.</p>
        </div>
        <div className="heroPills">
          <StatPill label="Agente" value={agente.statoGenerale} tone="good" />
          <StatPill label="5h" value={`${uso.codex5h.rimanente}%`} />
          <StatPill label="Settimana" value={`${uso.codexSettimanale.rimanente}%`} />
        </div>
      </header>

      <section className="heroBand">
        <div>
          <div className="bandLabel">Stato attuale</div>
          <div className="bandValue">{agente.statoAttuale}</div>
        </div>
        <div>
          <div className="bandLabel">Task lungo</div>
          <div className="bandValue">{agente.taskLungo}</div>
        </div>
        <div>
          <div className="bandLabel">Ultimo output</div>
          <div className="bandValue">{agente.ultimoOutput}</div>
        </div>
      </section>

      <div className="layout">
        <div className="mainCol">
          <Panel title="Feed eventi">
            <div className="eventList">
              {eventi.map((event, index) => <Event key={index} {...event} />)}
            </div>
          </Panel>

          <Panel title="Progetto attivo">
            <div className="stack">
              <div><span className="muted">Progetto</span><strong>{progetto.nome}</strong></div>
              <div><span className="muted">Milestone</span><strong>{progetto.milestone}</strong></div>
              <div><span className="muted">Prossima mossa</span><strong>{progetto.prossimaMossa}</strong></div>
            </div>
          </Panel>
        </div>

        <aside className="sideCol">
          <Panel title="Uso Codex">
            <div className="meterWrap">
              <div className="meterLabel"><span>Finestra 5 ore</span><strong>{uso.codex5h.rimanente}%</strong></div>
              <div className="meter"><div className="fill" style={{ width: `${uso.codex5h.rimanente}%` }} /></div>
              <p className="tiny">{uso.codex5h.nota}</p>
            </div>
            <div className="meterWrap">
              <div className="meterLabel"><span>Limite settimanale</span><strong>{uso.codexSettimanale.rimanente}%</strong></div>
              <div className="meter"><div className="fill alt" style={{ width: `${uso.codexSettimanale.rimanente}%` }} /></div>
              <p className="tiny">{uso.codexSettimanale.nota}</p>
            </div>
            <blockquote>Gli alert veri arriveranno a 50%, 25% e 10%, scritti chiari e senza farti indovinare di che cazzo sto parlando.</blockquote>
          </Panel>

          <Panel title="Scadenze e token">
            <div className="stack tight">
              <div><span className="muted">GitHub token</span><strong>{scadenze.githubToken.stato}</strong></div>
              <div><span className="muted">Cloudflare token</span><strong>{scadenze.cloudflareToken.stato}</strong></div>
            </div>
            <p className="tiny">Le scadenze precise entrano qui appena le colleghiamo al layer di sync reale.</p>
          </Panel>
        </aside>
      </div>
    </main>
  )
}
