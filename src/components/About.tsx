import { publicAsset } from '../content/assets'
import { communities, site, vision } from '../content/site'
import { SectionHeading, Sun } from './Shared'

export default function About() {
  return (
    <section id="about" className="section-wrap section-space">
      <div className="story-grid">
        <div className="story-image">
          <figure className="photo-card">
            <img
              src={publicAsset(site.photos.connection.src)}
              alt={site.photos.connection.alt}
              width="1100"
              height="332"
              loading="lazy"
            />
            <figcaption>Connection comes before everything else. ♡</figcaption>
          </figure>
          <div className="story-photo-footer">
            <p className="story-year">
              It started with <strong>one small step.</strong>
              <span>2006 — today</span>
            </p>
            <Sun className="story-sun" />
          </div>
        </div>
        <div>
          <SectionHeading label="01 / THE SA’BAI STORY">
            Happiness is where
            <br />
            our story begins.
          </SectionHeading>
          <p>
            In Khmer, <em>sa’bai</em> means happiness. In December 2006, seven
            NUS medical students and five doctors travelled to Don Bosco School
            in Phum Chreh village. Inspired by the resilience and joy of the
            children they met, Project Sa’Bai was born.
          </p>
          <p>
            Today, as part of the Health, Humanitarian & Leadership Programme at
            NUS Medicine, we bring students and volunteer doctors together
            across Singapore and Cambodia. Our journey has reached over 3,000
            locals and over 100 Cambodian medical volunteers.
          </p>
          <p className="story-promise">
            Much has changed. Our heart for serving communities has stayed the
            same.
          </p>
        </div>
      </div>
      <div className="vision-grid">
        {vision.map((item, i) => (
          <article key={item.title}>
            <span className="vision-number">0{i + 1}</span>
            <h3>
              {item.title}
              <span aria-hidden="true">↗</span>
            </h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <details className="community-details">
        <summary>
          The communities at the heart of our work{' '}
          <span aria-hidden="true">+</span>
        </summary>
        <div className="community-content">
          <div>
            <h3>Villages</h3>
            <ul>
              {communities.villages.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Schools</h3>
            <ul>
              {communities.schools.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <p>
            Our December 2025 visit marked our final clinics in Phnom Penh,
            alongside continued work in Takéo Province. Our work is growing
            towards stronger local ownership and new village partnerships.
          </p>
        </div>
      </details>
    </section>
  )
}
