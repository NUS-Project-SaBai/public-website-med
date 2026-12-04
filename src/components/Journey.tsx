import { useState } from 'react'
import { phases } from '../content/site'
import { HandLabel } from './Shared'
import { washStyle } from '../content/assets'

export default function Journey() {
  const [active, setActive] = useState(0)
  const phase = phases[active]
  return (
    <section
      id="journey"
      className="journey-section photo-wash wash-cream section-space"
      style={washStyle('/images/journey/journey-background.jpg')}
      aria-labelledby="journey-title"
    >
      <div className="container">
        <HandLabel className="hand-blue">a future beyond us</HandLabel>
        <h2 id="journey-title">The goal is to hand over the pen.</h2>
        <p className="journey-intro">
          Our Five Phase Plan takes each village from first conversations to
          healthcare run by the community itself.
        </p>

        <ol className="timeline" aria-label="The Five Phase Plan, with preparatory Phase 0">
          {phases.map((item, i) => (
            <li key={item.name}>
              <button
                type="button"
                aria-pressed={active === i}
                aria-controls="phase-detail"
                onClick={() => setActive(i)}
              >
                <span className="timeline-dot">{i}</span>
                <span className="timeline-label">{item.short}</span>
              </button>
            </li>
          ))}
        </ol>

        <div id="phase-detail" className="phase-card" aria-live="polite">
          <p className="phase-kicker">
            Phase {active} · {phase.name}
          </p>
          <h3>{phase.aim}</h3>
          <p>{phase.text}</p>
        </div>
      </div>
    </section>
  )
}
