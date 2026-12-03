import type { CSSProperties } from 'react'

// Resolve files in public/ under the site's deployment path.
// Keep external media URLs and empty, optional media fields unchanged.
export function publicAsset(path: string) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

/** Inline style that paints a faded photo behind a `.photo-wash` section. */
export function washStyle(path: string): CSSProperties {
  return { '--wash': `url("${publicAsset(path)}")` } as CSSProperties
}
