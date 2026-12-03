import { useState } from 'react'
import { publicAsset, washStyle } from '../content/assets'
import { placeholderPhoto, programmes } from '../content/site'
import { SectionHeading } from './Shared'

export default function Work() {
  const [active, setActive] = useState(0)
  const programme = programmes[active]
  return (
    <section
      id="work"
      className="work-section photo-wash wash-navy section-space"
      style={washStyle(placeholderPhoto.src)}
      aria-labelledby="work-title"
    >
      <div className="container">
        <SectionHeading
          id="work-title"
          label="what we do"
          text="We combine care, education and connection so that one clinic visit becomes the start of something lasting."
        >
          Care today.
          <br />
          Change that stays.
        </SectionHeading>

        <div className="pills" role="group" aria-label="Choose a programme">
          {programmes.map((item, i) => (
            <button
              key={item.title}
              type="button"
              className="pill"
              aria-pressed={active === i}
              aria-controls="programme-detail"
              onClick={() => setActive(i)}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="programme-cards">
          {programmes.map((item, i) => (
            <button
              key={item.title}
              type="button"
              className="programme-card"
              aria-pressed={active === i}
              aria-controls="programme-detail"
              onClick={() => setActive(i)}
            >
              <img
                src={publicAsset(placeholderPhoto.src)}
                alt=""
                width="1100"
                height="464"
                loading="lazy"
              />
              <span className="programme-card-body">
                <span className="programme-card-title">{item.title}</span>
                <span className="programme-card-text">{item.short}</span>
              </span>
            </button>
          ))}
        </div>

        <div id="programme-detail" className="programme-panel" aria-live="polite">
          <div>
            <h3>{programme.title}</h3>
            <p>{programme.description}</p>
          </div>
          {programme.groups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul className="dot-list">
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
