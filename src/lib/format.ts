export function formatDateTime(value: string | null | undefined) {
  if (!value) return 'Unknown'
  return new Intl.DateTimeFormat('en-BD', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function formatDate(value: string | null | undefined) {
  if (!value) return 'Unknown'
  return new Intl.DateTimeFormat('en-BD', {
    dateStyle: 'medium',
  }).format(new Date(value))
}

export function formatRelativeDays(value: string | null | undefined) {
  if (!value) return 'Unknown freshness'
  const ms = Date.now() - new Date(value).getTime()
  const days = Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)))
  if (days === 0) return 'Verified today'
  if (days === 1) return 'Verified 1 day ago'
  return `Verified ${days} days ago`
}

export function getFreshnessTone(value: string | null | undefined) {
  if (!value) return 'muted'
  const days = Math.floor((Date.now() - new Date(value).getTime()) / (1000 * 60 * 60 * 24))
  if (days <= 30) return 'fresh'
  if (days <= 90) return 'watch'
  return 'stale'
}

export function humanizePath(path: string) {
  return path
    .split('.')
    .map((part) => part.replace(/_/g, ' '))
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' • ')
}

export function formatFactValue(value: unknown, valueText?: string): string {
  if (typeof valueText === 'string' && valueText.trim()) return valueText
  if (value === null || value === undefined) return '—'
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) return value.map((item) => formatFactValue(item)).join(', ')
  return JSON.stringify(value)
}
