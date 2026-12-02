import { site } from '../content/site'
import { Arrow, Sun } from './Shared'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="footer-top">
          <a className="brand" href="#home">
            <Sun />
            <span>
              Project <strong>Sa’Bai</strong>
              <small>A love for children and a heart for community</small>
            </span>
          </a>
          <p>
            A love for children.
            <br />
            <em>A heart for community.</em>
          </p>
          <div className="footer-links">
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram <Arrow diagonal />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={site.facebook} target="_blank" rel="noreferrer">
              Facebook <Arrow diagonal />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${site.email}`}>
              Say hello <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Project Sa’Bai · NUS Medicine</span>
          <span>Growing with Cambodia since 2006.</span>
          <a href="#home">Back to the sunshine ↑</a>
        </div>
      </div>
    </footer>
  )
}
