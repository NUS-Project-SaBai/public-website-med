import type { ReactNode } from 'react'

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === 'left' ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// A decorative sun motif, not a reproduction of the official Sa’Bai mascot.
export function Sun({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`sun ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <g
        className="sun-rays"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M60 5v12" transform={`rotate(${i * 30} 60 60)`} />
        ))}
      </g>
      <circle cx="60" cy="60" r="31" fill="currentColor" />
      <path
        d="M47 66q13 16 26 0"
        stroke="var(--navy)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M49 53v4m22-4v4"
        stroke="var(--navy)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Outline sun used as a doodle on light/gold backgrounds. */
export function SunDoodle({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`sun-doodle ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M60 6v14" transform={`rotate(${i * 30} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="27" />
      <path d="M48 66q12 13 24 0M50 53v4m20-4v4" />
    </svg>
  )
}

const iconPaths: Record<string, ReactNode> = {
  sprout: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12c0-4 3-7 8-7 0 4-3 7-8 7Z" />
      <path d="M12 14c0-3-2.5-6-7-6 0 3.5 2.5 6 7 6Z" />
    </>
  ),
  rings: (
    <>
      <circle cx="9" cy="12" r="5" />
      <circle cx="15" cy="12" r="5" />
    </>
  ),
  star: (
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
  ),
  heart: (
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
  ),
  gift: (
    <>
      <path d="M12 13s-4-2.6-4-5.3A2.2 2.2 0 0 1 12 6.6a2.2 2.2 0 0 1 4 1.1c0 2.7-4 5.3-4 5.3Z" />
      <path d="M3 15h4l3 2h4a1.5 1.5 0 0 1 0 3H9" />
      <path d="M14 20h3l4-4" />
    </>
  ),
  supplies: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M9 7V5h6v2M12 11v5M9.5 13.5h5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
}

export function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

/** Small hand-lettered label above a heading, e.g. "our story". */
export function HandLabel({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <p className={`hand-label ${className}`}>{children}</p>
}

export function SectionHeading({
  label,
  children,
  text,
  id,
}: {
  label: string
  children: ReactNode
  text?: string
  id?: string
}) {
  return (
    <div className="section-heading">
      <div>
        <HandLabel>{label}</HandLabel>
        <h2 id={id}>{children}</h2>
      </div>
      {text && <p className="section-intro">{text}</p>}
    </div>
  )
}
