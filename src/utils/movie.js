import { TMDB_IMAGE_BASE_URL } from '../constants/app.constants'

export function imageUrl(path, size = 'w500') {
  return path ? `${TMDB_IMAGE_BASE_URL}${size}${path}` : null
}

export function formatDate(value, fallback = 'Release date unknown') {
  if (!value) return fallback
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? fallback
    : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

export function rating(value) {
  return typeof value === 'number' ? value.toFixed(1) : '—'
}
