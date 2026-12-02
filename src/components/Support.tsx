import { publicAsset } from '../content/assets'
import { budget, contacts, site, sponsorshipTiers } from '../content/site'
import { Arrow, SectionHeading, Sun } from './Shared'
import { isDonationCurrent } from '../content/donation'

const dollars = (value: number) =>
  new Intl.NumberFormat('en-SG', {
    style: 'currency',
    currency: 'SGD',
    maximumFractionDigits: 0,
  }).format(value)

export default function Support() {
  const showQr = isDonationCurrent(site.donation)
  return (
    <>
      <section id="support" className="support-section section-space">
        <div className="section-wrap">
          <div className="support-top">
            <div>
              <SectionHeading label="06 / MAKE A DIFFERENCE WITH US">
                A little from you.
                <br />
                <em>A world of possibility.</em>
              </SectionHeading>
              <p>
                Our work is made possible by the generosity of people and
                organisations who share our heart for community. Every
                contribution helps us go a little further, together.
              </p>
              <a
                className="button button-ink"
                href={`mailto:${site.email}?subject=Supporting%20Project%20Sa%E2%80%99Bai`}
              >
                Let’s make a difference <Arrow diagonal />
              </a>
            </div>
            <div className="support-note">
              <Sun />
              <h3>
                There’s more than
                <br />
                one way to give.
              </h3>
              <p>
                Monetary gifts · Medication
                <br />
                Medical equipment · Logistics
                <br />
                Health education supplies
              </p>
              <a href={`mailto:${site.email}`}>
                {site.email} <span aria-hidden="true">↗</span>
              </a>
            </div>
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
          <details className="support-disclosure">
            <summary>
              Explore sponsorship opportunities{' '}
              <span aria-hidden="true">+</span>
            </summary>
            <p className="disclosure-intro">
              The following tiers are from our 2026 project overview. All
              amounts are in SGD. We are happy to discuss other ways to
              recognise your support.
            </p>
            <div className="tier-grid">
              {sponsorshipTiers.map((tier) => (
                <article key={tier.name}>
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
                  <ul className="check-list">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </details>
          <details className="support-disclosure">
            <summary>
              Where your support goes <span aria-hidden="true">+</span>
            </summary>
            <div
              className="table-scroll"
              role="region"
              aria-label="Estimated 2025 budget, scroll horizontally if needed"
              tabIndex={0}
            >
              <table>
                <caption>Estimated 2025 expenditure · SGD</caption>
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
                    <td>
                      {dollars(
                        budget.reduce((total, row) => total + row.recce, 0),
                      )}
                    </td>
                    <td>
                      {dollars(
                        budget.reduce((total, row) => total + row.main, 0),
                      )}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </details>
          <details className="support-disclosure">
            <summary>
              Get in touch with our team <span aria-hidden="true">+</span>
            </summary>
            <div className="contacts-grid">
              {contacts.map((contact) => (
                <article key={contact.name}>
                  <p className="eyebrow">{contact.role}</p>
                  <h3>{contact.name}</h3>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <a href={`tel:${contact.phone.replaceAll(' ', '')}`}>
                    {contact.phone}
                  </a>
                </article>
              ))}
            </div>
          </details>
        </div>
      </section>
      <section
        className="partners-section section-wrap"
        aria-labelledby="partners-title"
      >
        <p className="eyebrow">GOOD THINGS HAPPEN TOGETHER</p>
        <h2 id="partners-title">With a little help from our friends.</h2>
        <p>
          With thanks to the sponsors featured in our 2026 project materials,
          and to every individual who has supported our journey.
        </p>
        <img
          className="supporter-logos"
          src={publicAsset(site.supporters)}
          alt="Sponsor logos acknowledged in the Project Sa’Bai project overview"
          width="1206"
          height="392"
          loading="lazy"
        />
      </section>
      <section id="summary" className="summary-section section-wrap">
        <div className="summary-cover" aria-hidden="true">
          <span>PROJECT SA’BAI</span>
          <Sun />
          <strong>
            Small steps.
            <br />
            Lasting change.
          </strong>
          <span>EXECUTIVE SUMMARY / 2026</span>
        </div>
        <div>
          <p className="eyebrow">THE BIGGER PICTURE</p>
          <h2>
            There’s more
            <br />
            to our story.
          </h2>
          <p>
            Meet the communities, explore our work, and read about the journey
            so far in our 2026 executive summary.
          </p>
          <a
            className="button button-outline"
            href={site.executiveSummary}
            target="_blank"
            rel="noreferrer"
          >
            {site.executiveSummaryLabel} <Arrow diagonal />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
    </>
  )
}
