import { useState } from 'react'
import { programmes } from '../content/site'
import { Arrow, SectionHeading } from './Shared'

export default function Work() {
  const [active, setActive] = useState(0)
  const programme = programmes[active]
  return (
    <section id="work" className="work-section section-space">
      <div className="section-wrap">
        <div className="heading-row">
          <SectionHeading label="02 / WHAT WE DO">
            Care today.
            <br />
            <em>Change that stays.</em>
          </SectionHeading>
          <p>
            Healthcare is a journey. We combine care, education, and connection
            so that a clinic visit can become the start of something lasting.
          </p>
        </div>
        <div
          className="programme-choices"
          role="group"
          aria-label="Explore our programmes"
        >
          {programmes.map((item, i) => (
            <button
              type="button"
              className={
                active === i ? 'programme-choice active' : 'programme-choice'
              }
              key={item.title}
              aria-pressed={active === i}
              aria-controls="programme-detail"
              onClick={() => setActive(i)}
            >
              <span className="programme-number">{item.number}</span>
              <span className="programme-title">{item.title}</span>
              <span className="programme-short">{item.short}</span>
              <Arrow diagonal />
            </button>
          ))}
        </div>
        <div
          id="programme-detail"
          className="programme-detail"
          aria-live="polite"
        >
          <div>
            <span className="eyebrow">A CLOSER LOOK / {programme.number}</span>
            <h3>{programme.title}</h3>
            <p>{programme.description}</p>
          </div>
          {programme.groups.map((group) => (
            <div key={group.title}>
              <h4>{group.title}</h4>
              <ul className="check-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
