import { Link } from 'react-router-dom'

import { useCompareSelection } from '../app/compare-context'

export function CompareTray() {
  const { selected, clearSelection } = useCompareSelection()

  if (selected.length === 0) return null

  return (
    <aside className="compare-tray" aria-label="Compare tray">
      <div>
        <p className="eyebrow">Compare queue</p>
        <strong>{selected.length} card{selected.length > 1 ? 's' : ''} selected</strong>
      </div>
      <div className="compare-tray__actions">
        <button type="button" className="button button--ghost" onClick={clearSelection}>
          Clear
        </button>
        <Link className="button button--primary" to={`/compare?cards=${selected.join(',')}`}>
          Compare now
        </Link>
      </div>
    </aside>
  )
}
