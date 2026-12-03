import { useState, type CSSProperties } from 'react'
import { publicAsset } from '../content/assets'
import { committees, placeholderPhoto, site } from '../content/site'
import { Chevron, Icon, SectionHeading, SunDoodle } from './Shared'

export default function Team() {
  const [active, setActive] = useState(0)
  const count = committees.length
  const go = (step: number) => setActive((active + step + count) % count)

  return (
    <section id="team" className="team-section section-space" aria-labelledby="team-title">
      <div className="container">
        <SunDoodle className="team-sun" />
        <SectionHeading
          id="team-title"
          label="meet the team"
          text="Medical and computing students from NUS, working with Cambodian volunteers and doctors."
        >
          Different wings.
          <br />
          The same heart.
        </SectionHeading>

        <div className="pills" role="group" aria-label="Choose a committee">
          {committees.map((item, i) => (
            <button
              key={item.name}
              type="button"
              className="pill pill-navy"
              aria-pressed={active === i}
              aria-controls="team-carousel"
              onClick={() => setActive(i)}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div id="team-carousel" className="carousel" aria-live="polite">
          <ul
            className="carousel-track"
            style={{ '--index': active } as CSSProperties}
          >
            {committees.map((item, i) => (
              <li
                key={item.name}
                className="team-card"
                aria-hidden={i !== active}
                onClick={() => setActive(i)}
              >
                <img
                  src={publicAsset(placeholderPhoto.src)}
                  alt=""
                  width="1100"
                  height="464"
                  loading="lazy"
                />
                <div className="team-card-caption">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                  <Icon name="heart" />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="carousel-controls">
          <div className="dots dots-navy" role="group" aria-label="Choose a committee">
            {committees.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
          <div className="arrows">
            <button
              type="button"
              className="round-button round-outline"
              aria-label="Previous committee"
              onClick={() => go(-1)}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              className="round-button round-navy"
              aria-label="Next committee"
              onClick={() => go(1)}
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>

        {site.video.src && (
          <figure id="team-video" className="team-video">
            <video
              controls
              preload="metadata"
              poster={publicAsset(placeholderPhoto.src)}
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
      </div>
    </section>
  )
}
