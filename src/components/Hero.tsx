import { publicAsset } from '../content/assets'
import { impact, site } from '../content/site'
import { Arrow, Sun } from './Shared'

export default function Hero() {
  return (
    <>
      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> SINGAPORE × CAMBODIA · SINCE 2006
          </p>
          <h1 id="hero-title">
            A love for children.
            <br />A heart for <span>community.</span>
          </h1>
          <p className="hero-description">
            More than a medical mission. A shared journey towards healthier,
            happier communities in Cambodia.
          </p>
          <div className="hero-actions">
            <a className="button" href="#work">
              Discover our work <Arrow />
            </a>
            <a className="text-link" href="#about">
              The Sa’Bai story <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="hero-footnote">
            Student-led. Community-centred. Here for the long run.
          </p>
        </div>
        <div className="hero-art">
          <div className="hero-scribble" aria-hidden="true">
            a little care goes a long way <span>↘</span>
          </div>
          <figure className="photo-card hero-photo">
            <span className="tape" aria-hidden="true" />
            <img
              src={publicAsset(site.photos.community.src)}
              alt={site.photos.community.alt}
              width="1100"
              height="464"
              fetchPriority="high"
            />
            <figcaption>A few smiles, with love ♡</figcaption>
          </figure>
          <div className="hero-photo-footer">
            <div className="anniversary-sticker">
              <span>GROWING TOGETHER</span>
              <strong>20</strong>
              <span>YEARS OF SA’BAI</span>
            </div>
            <div className="location-note">
              <span aria-hidden="true">⌁</span> Rooted in kindness.
              <br />
              Growing with Cambodia.
            </div>
          </div>
          <Sun className="hero-sun" />
        </div>
      </section>
      <section className="impact-band" aria-label="December 2025 impact">
        <div className="section-wrap impact-inner">
          <div className="impact-label">
            <span className="eyebrow">
              LITTLE ACTIONS.
              <br />
              MEANINGFUL IMPACT.
            </span>
            <small>December 2025 clinics</small>
          </div>
          {impact.map((stat) => (
            <div className="impact-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
