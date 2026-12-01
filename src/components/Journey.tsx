import { useState } from 'react'
import { phases } from '../content/site'
import { SectionHeading } from './Shared'

export default function Journey() {
  const [active, setActive] = useState(0)
  return (
    <section
      id="journey"
      className="section-wrap section-space journey-section"
    >
      <div className="heading-row">
        <SectionHeading label="03 / A FUTURE BEYOND US">
          The goal is to
          <br />
          <em>hand over the pen.</em>
        </SectionHeading>
        <p>
          Our Five Phase Plan puts sustainability first: supporting each village
          from initial conversations towards a community-led healthcare system.
        </p>
      </div>
      <div
        className="phase-track"
        role="group"
        aria-label="Explore the Five Phase Plan, including preparatory Phase 0"
      >
        {phases.map((phase, i) => (
          <button
            key={phase.name}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            aria-controls="phase-description"
            className={active === i ? 'phase-stop active' : 'phase-stop'}
          >
            <span>{i}</span>
            <small>PHASE {i}</small>
            <strong>{phase.name}</strong>
          </button>
        ))}
      </div>
      <div
        id="phase-description"
        className="phase-description"
        aria-live="polite"
      >
        <span className="phase-big" aria-hidden="true">
          0{active}
        </span>
        <div>
          <p className="eyebrow">
            {active === 0
              ? 'THE FOUNDATION / PREPARATORY PHASE 0'
              : `THE FIVE PHASE PLAN / PHASE ${active}`}
          </p>
          <h3>{phases[active].aim}</h3>
          <p>{phases[active].text}</p>
        </div>
        <span className="phase-flower" aria-hidden="true">
          ✳
        </span>
      </div>
    </section>
  )
}
