// Resolve files in public/ under the site's deployment path.
// Keep external media URLs and empty, optional media fields unchanged.
export function publicAsset(path: string) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
