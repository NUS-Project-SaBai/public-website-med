import { publicAsset } from '../content/assets'
import { useState } from 'react'
import { committees, site, wings } from '../content/site'
import { SectionHeading, Sun } from './Shared'

export default function Team() {
  const [active, setActive] = useState(0)
  return (
    <section id="team" className="section-wrap section-space">
      <SectionHeading
        label="05 / THE PEOPLE BEHIND THE PURPOSE"
        text="Two countries. Many disciplines. One shared belief that everyone deserves access to care."
      >
        Different wings.
        <br />
        <em>The same heart.</em>
      </SectionHeading>
      <div className="team-layout">
        <div className="team-illustration" aria-hidden="true">
          <div className="team-orbit orbit-one" />
          <div className="team-orbit orbit-two" />
          <Sun />
          <span className="team-note note-singapore">Singapore</span>
          <span className="team-note note-cambodia">Cambodia</span>
          <p>better, together.</p>
        </div>
        <div className="team-info">
          <div
            className="team-choices"
            role="group"
            aria-label="Explore our team"
          >
            {wings.map((wing, i) => (
              <button
                key={wing.title}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                aria-controls="team-detail"
              >
                {wing.title}
              </button>
            ))}
          </div>
          <div id="team-detail" aria-live="polite">
            <p className="eyebrow">{wings[active].eyebrow}</p>
            <h3>{wings[active].title}</h3>
            <p>{wings[active].description}</p>
            <p>{wings[active].detail}</p>
          </div>
        </div>
      </div>
      <details className="committee-details">
        <summary>
          Meet the committees & Computing Wing <span aria-hidden="true">+</span>
        </summary>
        <div className="committee-grid">
          {committees.map((item) => (
            <article key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </details>
      {site.video.src && (
        <figure className="team-video">
          <video
            controls
            preload="metadata"
            poster={publicAsset(site.photos.community.src)}
          >
            <source src={publicAsset(site.video.src)} type="video/mp4" />
            <track
              kind="captions"
              src={publicAsset('/videos/sabai-en.vtt')}
              srcLang="en"
              label="English"
              default
            />
          </video>
          <figcaption>{site.video.caption}</figcaption>
        </figure>
      )}
    </section>
  )
}
