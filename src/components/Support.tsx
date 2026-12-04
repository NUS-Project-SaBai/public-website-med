import { useState } from 'react'
import { publicAsset, washStyle } from '../content/assets'
import { isDonationCurrent } from '../content/donation'
import { budget, site, sponsorshipTiers, waysToHelp } from '../content/site'
import { Icon } from './Shared'

const dollars = (value: number) =>
  new Intl.NumberFormat('en-SG', {
    style: 'currency',
    currency: 'SGD',
    maximumFractionDigits: 0,
  }).format(value)

const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`

// Gmail's web composer, for visitors with no desktop mail app set up.
const gmail = (subject: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}`

export default function Support() {
  const [tiersOpen, setTiersOpen] = useState(false)
  const [contact, setContact] = useState<{ title: string; subject: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const showQr = isDonationCurrent(site.donation)

  const openContact = (title: string, subject: string) => {
    setCopied(false)
    setTiersOpen(false) // only one panel open at a time
    setContact(contact?.subject === subject ? null : { title, subject })
  }

  const toggleTiers = () => {
    setContact(null) // only one panel open at a time
    setTiersOpen(!tiersOpen)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="support"
      className="support-section photo-wash section-space"
      style={washStyle('/images/support/support-background.jpg')}
      aria-labelledby="support-title"
    >
      <div className="container">
        <h2 id="support-title" className="big-hand">
          get involved.
        </h2>
        <p className="support-intro">
          Every contribution helps us go a little further, together.
        </p>

        <ul className="help-grid">
          {waysToHelp.map((item) => (
            <li key={item.title} className="help-item">
              <span className="help-icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.icon === 'globe' ? (
                <button
                  type="button"
                  className="help-link"
                  aria-expanded={tiersOpen}
                  aria-controls="sponsor-tiers"
                  onClick={toggleTiers}
                >
                  {tiersOpen ? 'Hide sponsor tiers' : item.link}
                </button>
              ) : (
                <button
                  type="button"
                  className="help-link"
                  aria-expanded={contact?.subject === item.subject}
                  aria-controls="contact-panel"
                  onClick={() => openContact(item.title, item.subject)}
                >
                  {item.link}
                </button>
              )}
            </li>
          ))}
        </ul>

        <div id="contact-panel" className="contact-panel" hidden={!contact} aria-live="polite">
          {contact && (
            <>
              <p className="contact-panel-title">{contact.title}: email us at</p>
              <p className="contact-panel-email">{site.email}</p>
              {contact.title === 'Give a gift' && !showQr && (
                <p className="contact-panel-note">
                  Tell us how you’d like to give and we’ll reply with the details.
                </p>
              )}
              <div className="contact-panel-actions">
                <button type="button" className="button button-gold" onClick={copyEmail}>
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
                <a
                  className="button button-navy"
                  href={gmail(contact.subject)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Gmail<span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a className="button button-outline" href={mailto(contact.subject)}>
                  Use my mail app
                </a>
              </div>
            </>
          )}
        </div>

        {showQr && (
          <figure className="donation-qr">
            <img
              src={publicAsset(site.donation.qrImage)}
              alt={`Donation QR code for ${site.donation.recipient}`}
              width="240"
              height="240"
            />
            <figcaption>
              Donate to {site.donation.recipient}
              <br />
              Valid through {site.donation.expiresOn}
            </figcaption>
          </figure>
        )}

        <div id="sponsor-tiers" className="tiers-panel" hidden={!tiersOpen}>
          <p>
            Tiers from our 2026 project overview. All amounts are in SGD, and
            we’re happy to discuss other ways to recognise your support.
          </p>
          <div className="tier-grid">
            {sponsorshipTiers.map((tier) => (
              <article key={tier.name} className="tier">
                <h3>{tier.name}</h3>
                <dl>
                  <div>
                    <dt>Monetary</dt>
                    <dd>{tier.monetary}</dd>
                  </div>
                  <div>
                    <dt>In kind</dt>
                    <dd>{tier.inKind}</dd>
                  </div>
                </dl>
                <ul className="dot-list">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div
            className="table-scroll"
            role="region"
            aria-label="Estimated 2025 budget, scroll horizontally if needed"
            tabIndex={0}
          >
            <table>
              <caption>Where your support goes · estimated 2025, SGD</caption>
              <thead>
                <tr>
                  <th scope="col">Necessities</th>
                  <th scope="col">Recce trip</th>
                  <th scope="col">Main trip</th>
                </tr>
              </thead>
              <tbody>
                {budget.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{dollars(row.recce)}</td>
                    <td>{dollars(row.main)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td>{dollars(budget.reduce((sum, row) => sum + row.recce, 0))}</td>
                  <td>{dollars(budget.reduce((sum, row) => sum + row.main, 0))}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
