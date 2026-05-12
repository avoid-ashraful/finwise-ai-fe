import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'

import { useCompareSelection } from '../app/compare-context'
import { ErrorState, LoadingState } from '../components/States'
import { api } from '../lib/api'
import { buildCompareRows } from '../lib/compare'

export function ComparePage() {
  const [searchParams] = useSearchParams()
  const { selected } = useCompareSelection()
  const slugs = useMemo(() => {
    const raw = searchParams.get('cards')
    if (raw) return raw.split(',').map((item) => item.trim()).filter(Boolean)
    return selected
  }, [searchParams, selected])

  const compareQuery = useQuery({
    queryKey: ['compare', slugs],
    queryFn: () => api.compareCards(slugs),
    enabled: slugs.length > 0,
  })

  if (slugs.length === 0) {
    return (
      <div className="surface status-panel">
        No cards selected yet. <Link to="/cards" className="text-link">Go to the card list</Link> and pick up to three.
      </div>
    )
  }

  if (compareQuery.isLoading) return <LoadingState label="Building the comparison matrix…" />
  if (compareQuery.isError) return <ErrorState message="Could not load the requested comparison." />

  const compareData = compareQuery.data!
  const rows = buildCompareRows(compareData.cards)

  return (
    <div className="page-stack">
      <section className="surface section-block">
        <div className="section-head">
          <div>
            <p className="eyebrow">Normalized comparison</p>
            <h1>Side-by-side fact matrix</h1>
          </div>
          <Link to="/cards" className="text-link">Edit selection</Link>
        </div>
        <div className="compare-table-wrapper">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Fact</th>
                {compareData.cards.map((card) => (
                  <th key={card.slug}>{card.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.path}>
                  <th>{row.label}</th>
                  {compareData.cards.map((card) => (
                    <td key={`${row.path}-${card.slug}`}>{row.valuesByCard[card.slug] || '—'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
