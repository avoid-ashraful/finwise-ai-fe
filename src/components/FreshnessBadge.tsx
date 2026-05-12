import { formatRelativeDays, getFreshnessTone } from '../lib/format'

export function FreshnessBadge({ timestamp, stale }: { timestamp?: string | null; stale?: boolean }) {
  const tone = stale ? 'stale' : getFreshnessTone(timestamp)
  const label = stale ? 'Stale source' : formatRelativeDays(timestamp)

  return <span className={`badge badge--${tone}`}>{label}</span>
}
