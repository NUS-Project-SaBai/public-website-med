import type { ReactNode } from 'react'

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.7"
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
        strokeWidth="3"
        strokeLinecap="round"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M60 5v12" transform={`rotate(${i * 30} 60 60)`} />
        ))}
      </g>
      <circle cx="60" cy="60" r="31" fill="currentColor" />
      <path
        d="M47 66q13 16 26 0"
        stroke="var(--ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M49 53v4m22-4v4"
        stroke="var(--ink)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SectionHeading({
  label,
  children,
  text,
}: {
  label: string
  children: ReactNode
  text?: string
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{children}</h2>
      {text && <p className="section-description">{text}</p>}
    </div>
  )
}
