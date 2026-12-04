import { useState } from 'react'
import { publicAsset, washStyle } from '../content/assets'
import { communities, placeholderPhoto, site, vision } from '../content/site'
import { HandLabel, Icon, SunDoodle } from './Shared'

const visionIcons = ['sprout', 'rings', 'star'] as const

export default function About() {
  const [expanded, setExpanded] = useState(false)
  return (
    <section
      id="about"
      className="about-section photo-wash wash-cream section-space"
      style={washStyle(placeholderPhoto.src)}
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="story-grid">
          <div className="collage" aria-hidden="true">
            <svg className="squiggle" viewBox="0 0 120 20" fill="none">
              <path
                d="M2 10q7-8 14 0t14 0 14 0 14 0 14 0 14 0 14 0 14 0"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="blob blob-blue" />
            <span className="collage-heart collage-heart-top">
              <Icon name="heart" />
            </span>
            <figure className="polaroid polaroid-main">
              <span className="tape" />
              <img
                src={publicAsset(site.photos.connectionFirst.src)}
                alt={site.photos.connectionFirst.alt}
                width="1100"
                height="464"
                loading="lazy"
              />
              <figcaption>connection comes first</figcaption>
            </figure>
            <figure className="polaroid polaroid-small">
              <span className="tape tape-gold" />
              <img
                src={publicAsset(site.photos.smiles.src)}
                alt={site.photos.smiles.alt}
                width="1100"
                height="464"
                loading="lazy"
              />
              <figcaption>a few smiles, with love</figcaption>
            </figure>
            {/* "20 years" sticker for 2026. Update the number each year. */}
            <svg className="sticker" viewBox="0 0 200 200">
              <defs>
                <path id="sticker-top" d="M41.7 121.2A62 62 0 1 1 158.3 121.2" />
                <path id="sticker-bottom" d="M28 100a72 72 0 0 0 144 0" />
              </defs>
              <circle cx="104" cy="104" r="92" fill="var(--navy)" />
              <circle
                cx="100"
                cy="100"
                r="92"
                fill="var(--gold)"
                stroke="var(--navy)"
                strokeWidth="2.5"
              />
              <text className="sticker-label">
                <textPath href="#sticker-top" startOffset="50%" textAnchor="middle">
                  GROWING TOGETHER
                </textPath>
              </text>
              <text className="sticker-number" x="100" y="124" textAnchor="middle">
                20
              </text>
              <text className="sticker-label">
                <textPath href="#sticker-bottom" startOffset="50%" textAnchor="middle">
                  YEARS OF SA’BAI
                </textPath>
              </text>
            </svg>
          </div>

          <div className="story-copy">
            <SunDoodle className="story-sun" />
            <HandLabel className="hand-blue">our story</HandLabel>
            <h2 id="about-title">Happiness is where it all began.</h2>
            <p>
              In Khmer, <em>sa’bai</em> means happiness. In December 2006, seven
              NUS medical students and five doctors visited Don Bosco School in
              Phum Chreh village, and Project Sa’Bai was born.
            </p>
            <p>
              Today we’ve reached over 3,000 locals and worked with more than
              100 Cambodian medical volunteers. Much has changed. Our heart for
              these communities hasn’t.
            </p>
            <div id="full-story" className="story-more" hidden={!expanded}>
              <p>
                As part of the Health, Humanitarian &amp; Leadership Programme at
                NUS Medicine, we bring students and volunteer doctors together
                across Singapore and Cambodia.
              </p>
              <div className="story-places">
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
              </div>
              <p>
                Our December 2025 visit marked our final clinics in Phnom Penh,
                alongside continued work in Takéo Province.
              </p>
            </div>
            <button
              type="button"
              className="button button-gold"
              aria-expanded={expanded}
              aria-controls="full-story"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Show less' : 'Read the full story'}
            </button>
          </div>
        </div>

        <ul className="vision-cards" aria-label="Our vision">
          {vision.map((item, i) => (
            <li key={item.title} className={`vision-card vision-${i + 1}`}>
              <Icon name={visionIcons[i]} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
