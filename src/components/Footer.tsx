import { publicAsset } from '../content/assets'
import { contacts, site, sponsors } from '../content/site'
import { Sun } from './Shared'

const directors = contacts.filter((person) => person.role === 'Project Director')

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <a className="brand" href="#home">
              <Sun />
              <span className="brand-text">
                <span className="brand-name">Project Sa’Bai</span>
                <span className="brand-motto">
                  A love for children and a heart for community
                </span>
              </span>
            </a>
            <p>
              Part of the Health, Humanitarian &amp; Leadership Programme at NUS
              Medicine.
            </p>
          </div>
          <div>
            <h2 className="footer-heading">Contact</h2>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {directors.map((person) => (
                <li key={person.name}>
                  <a href={`mailto:${person.email}`}>
                    {person.name}, {person.role}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-list">
              <li>
                <a href="#about">Our story</a>
              </li>
              <li>
                <a href="#work">What we do</a>
              </li>
              <li>
                <a href="#team">Our team</a>
              </li>
              <li>
                <a href={site.executiveSummary} target="_blank" rel="noreferrer">
                  2026 executive summary
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">Socials</h2>
            <ul className="footer-list">
              <li>
                <a className="social-link" href={site.instagram} target="_blank" rel="noreferrer">
                  <img className='socials-icon' src={publicAsset('/icons/instagram.svg')} alt="Instagram" />
                  Instagram<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a className="social-link" href={site.facebook} target="_blank" rel="noreferrer">
                  <img className='socials-icon' src={publicAsset('/icons/facebook.svg')} alt="Facebook" />
                  Facebook<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="thanks-card">
          <p className="hand-label" id="thanks-title">
            with thanks to
          </p>
          <div className="marquee" role="region" aria-labelledby="thanks-title">
            {/* Two identical lists make the loop seamless; the copy is hidden
                from screen readers. */}
            {[false, true].map((copy) => (
              <ul key={String(copy)} className="marquee-list" aria-hidden={copy || undefined}>
                {sponsors.map((sponsor) => (
                  <li key={sponsor.name} className="sponsor-logo">
                    <img
                      src={publicAsset(sponsor.logo)}
                      alt={copy ? '' : sponsor.name}
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
