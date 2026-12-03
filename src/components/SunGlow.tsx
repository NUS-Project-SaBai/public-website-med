import { useEffect, useState } from 'react'

type Glow = { id: number; x: number; y: number }

/** A short golden glow wherever a mouse user clicks. Decorative only. */
export default function SunGlow() {
  const [glows, setGlows] = useState<Glow[]>([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let next = 0
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduced.matches) return
      const glow = { id: next++, x: event.clientX, y: event.clientY }
      setGlows((list) => [...list, glow])
      window.setTimeout(
        () => setGlows((list) => list.filter((item) => item.id !== glow.id)),
        700,
      )
    }
    window.addEventListener('pointerdown', onDown)
    return () => window.removeEventListener('pointerdown', onDown)
  }, [])

  return (
    <div className="sun-glow-layer" aria-hidden="true">
      {glows.map((glow) => (
        <span
          key={glow.id}
          className="sun-glow"
          style={{ left: glow.x, top: glow.y }}
        />
      ))}
    </div>
  )
}
