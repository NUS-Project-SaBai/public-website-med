import { useState } from 'react'
import { publicAsset } from '../content/assets'
import { heroSlides, impact, site } from '../content/site'
import { Chevron, Sun } from './Shared'

export default function Hero() {
  const [slide, setSlide] = useState(0)
  const count = heroSlides.length
  const go = (step: number) => setSlide((slide + step + count) % count)

  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-slides" aria-hidden="true">
          {heroSlides.map((item, i) => (
            <img
              key={i}
              className={i === slide ? 'is-active' : undefined}
              src={publicAsset(item.photo.src)}
              alt=""
              width="1100"
              height="464"
              fetchPriority={i === 0 ? 'high' : 'low'}
            />
          ))}
        </div>

        <div className="hero-content">
          <h1 id="hero-title">
            <span className="hero-line">A love for children.</span>
            <span className="hero-line hero-hand">a heart for community</span>
          </h1>
          <p className="hero-text">
            Students and volunteer doctors from Singapore and Cambodia, bringing
            care to villages and schools since 2006.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#work">
              See what we do
            </a>
            {site.video.src ? (
              <a className="button button-ghost" href="#team-video">
                Watch our story
              </a>
            ) : (
              <a className="button button-ghost" href="#about">
                Read our story
              </a>
            )}
          </div>
          <div className="hero-sun-note" aria-hidden="true">
            <span>
              sun cursor
              <br />
              glows on click!
            </span>
            <Sun />
          </div>
        </div>

        <div className="hero-controls">
          <div className="dots" role="group" aria-label="Choose hero photo">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-pressed={i === slide}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
          <p className="hero-caption" aria-live="polite">
            {heroSlides[slide].caption}
          </p>
          <div className="arrows">
            <button
              type="button"
              className="round-button"
              aria-label="Previous photo"
              onClick={() => go(-1)}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              className="round-button"
              aria-label="Next photo"
              onClick={() => go(1)}
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>
      </section>

      <section className="stats-band" aria-label="December 2025 clinics">
        <div className="container stats-inner">
          <p className="stats-title">
            December 2025
            <br />
            clinics
          </p>
          <dl className="stats-list">
            {impact.map((stat) => (
              <div className="stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
