import { useEffect, useState } from 'react'
import { Sun } from './Shared'

const links = [
  ['Home', 'home'],
  ['Our story', 'about'],
  ['What we do', 'work'],
  ['Our team', 'team'],
  ['Initiatives', 'journey'],
] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [current, setCurrent] = useState('home')

  // Transparent over the hero, solid navy once the page scrolls.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the navigation item for the section in view.
  useEffect(() => {
    const sections = links
      .map(([, id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const close = () => setOpen(false)

  return (
    <header
      className={[
        'site-header',
        solid || open ? 'is-solid' : '',
        open ? 'is-open' : '',
      ].join(' ')}
    >
      <div className="header-inner">
        <a className="brand" href="#home" onClick={close}>
          <Sun />
          <span className="brand-text">
            <span className="brand-name">Project Sa’Bai</span>
            <span className="brand-motto">
              A love for children and a heart for community
            </span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav
          id="main-navigation"
          className="main-nav"
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              close()
              document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
            }
          }}
        >
          <ul>
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={current === id ? 'location' : undefined}
                  onClick={close}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="button button-gold" href="#support" onClick={close}>
            Make a difference
          </a>
        </nav>
      </div>
    </header>
  )
}
