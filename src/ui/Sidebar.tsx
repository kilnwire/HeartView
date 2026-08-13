import { CONDITIONS, CONDITION_ORDER } from '../data/conditions'
import { ANATOMY } from '../data/anatomy'
import { useHeart } from '../state/HeartContext'
import type { ConditionId } from '../types'

export function Sidebar() {
  const { conditionId, setConditionId, condition, selectedPart, setSelectedPart } =
    useHeart()
  const part = selectedPart ? ANATOMY[selectedPart] : null

  return (
    <aside className="sidebar">
      <header className="brand">
        <div className="brand-mark" />
        <div>
          <h1>HeartView</h1>
          <p>Patient education</p>
        </div>
      </header>

      <section className="panel">
        <h2>Condition</h2>
        <ul className="condition-list">
          {CONDITION_ORDER.map((id) => (
            <li key={id}>
              <button
                type="button"
                className={id === conditionId ? 'is-active' : ''}
                onClick={() => setConditionId(id as ConditionId)}
              >
                <span className={`dot ${id === 'healthy' ? 'dot-ok' : 'dot-alert'}`} />
                {CONDITIONS[id].name}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel explain">
        <p className="clinical">{condition.clinicalName}</p>
        <h2>{condition.name}</h2>
        <p>{condition.summary}</p>
        <h3>What to show the patient</h3>
        <ul className="see-list">
          {condition.whatYouSee.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>How it works</h3>
        <p>{condition.howItWorks}</p>
      </section>

      {part ? (
        <section className="panel part-card">
          <div className="part-card-head">
            <h2>{part.name}</h2>
            <button type="button" className="text-btn" onClick={() => setSelectedPart(null)}>
              Clear
            </button>
          </div>
          <p>{part.description}</p>
        </section>
      ) : (
        <p className="hint">Click any structure on the heart to name it and read a short explanation.</p>
      )}
    </aside>
  )
}
