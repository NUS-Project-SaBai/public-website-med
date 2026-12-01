import { futureInitiatives, initiatives } from '../content/site'
import { SectionHeading } from './Shared'

export default function Initiatives() {
  return (
    <section id="initiatives" className="initiatives-section section-space">
      <div className="section-wrap initiatives-layout">
        <div className="initiatives-intro">
          <SectionHeading label="04 / IDEAS INTO ACTION">
            Lasting change,
            <br />
            <em>one step at a time.</em>
          </SectionHeading>
          <p>
            Listening, learning, and building with our communities. Explore the
            initiatives helping us turn short visits into long-term support.
          </p>
          <span className="handwritten">always a work in progress ♡</span>
        </div>
        <div className="initiative-list">
          {initiatives.map((item, i) => (
            <details key={item.title} open={i === 0}>
              <summary>
                <span className="initiative-index">0{i + 1}</span>
                <span>
                  <small>{item.tag}</small>
                  <span className="initiative-title">{item.title}</span>
                </span>
                <span className="details-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="section-wrap next-chapter">
        <p className="eyebrow">LOOKING AHEAD / OUR NEXT CHAPTER</p>
        <div className="future-grid">
          {futureInitiatives.map((item) => (
            <article key={item.title}>
              <span aria-hidden="true">↗</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
