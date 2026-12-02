import { useState } from 'react'
import { Arrow, Sun } from './Shared'

const links = [
  ['Our story', '#about'],
  ['Our work', '#work'],
  ['Our team', '#team'],
  ['Initiatives', '#initiatives'],
] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a
        className="brand"
        href="#home"
        aria-label="Project Sa’Bai home"
        onClick={() => setOpen(false)}
      >
        <Sun />
        <span>
          Project <strong>Sa’Bai</strong>
          <small>A love for children and a heart for community</small>
        </span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <nav
        id="main-navigation"
        className={open ? 'main-nav is-open' : 'main-nav'}
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setOpen(false)
            document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
          }
        }}
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="button button-small"
          href="#support"
          onClick={() => setOpen(false)}
        >
          Make a difference <Arrow diagonal />
        </a>
      </nav>
    </header>
  )
}
