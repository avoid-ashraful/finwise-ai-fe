import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'

import { FactList } from '../components/FactList'
import { FreshnessBadge } from '../components/FreshnessBadge'
import { ErrorState, LoadingState } from '../components/States'
import { api } from '../lib/api'
import { formatDate, formatDateTime } from '../lib/format'

export function CardDetailPage() {
  const { slug = '' } = useParams()
  const cardQuery = useQuery({ queryKey: ['card', slug], queryFn: () => api.getCard(slug), enabled: Boolean(slug) })
  const sourcesQuery = useQuery({ queryKey: ['card-sources', slug], queryFn: () => api.getCardSources(slug), enabled: Boolean(slug) })
  const historyQuery = useQuery({ queryKey: ['card-history', slug], queryFn: () => api.getCardHistory(slug), enabled: Boolean(slug) })

  if (cardQuery.isLoading || sourcesQuery.isLoading || historyQuery.isLoading) return <LoadingState label="Loading card details…" />
  if (cardQuery.isError || sourcesQuery.isError || historyQuery.isError) return <ErrorState message="Could not load this card profile." />

  const card = cardQuery.data!
  const sources = sourcesQuery.data!
  const history = historyQuery.data!

  return (
    <div className="page-stack">
      <section className="hero-panel hero-panel--compact">
        <div>
          <p className="eyebrow">{card.bank.name}</p>
          <h1>{card.name}</h1>
          <p className="hero-copy">Every published fact below is linked to a source document and review decision.</p>
        </div>
        <div className="surface hero-actions hero-actions--stacked">
          <Link to={`/compare?cards=${card.slug}`} className="button button--primary">Compare this card</Link>
          <Link to={`/report-issue?card=${card.slug}`} className="button button--ghost">Report an issue</Link>
        </div>
      </section>

      <section className="detail-grid">
        <div className="page-stack">
          <div className="surface section-block">
            <div className="section-head">
              <div>
                <p className="eyebrow">Verified facts</p>
                <h2>Published data points</h2>
              </div>
            </div>
            <FactList facts={card.facts} />
          </div>

          <div className="surface section-block">
            <div className="section-head">
              <div>
                <p className="eyebrow">Version history</p>
                <h2>Change timeline</h2>
              </div>
            </div>
            <div className="timeline-list">
              {history.history.map((item) => (
                <article className="timeline-item" key={item.variant_id}>
                  <div>
                    <strong>Version {item.version}</strong>
                    <p>
                      Effective {formatDate(item.effective_from)} • Published {formatDateTime(item.published_at)} • {item.fee_count} fee row{item.fee_count === 1 ? '' : 's'}
                    </p>
                  </div>
                  <div className="timeline-meta">
                    <FreshnessBadge stale={item.is_stale} timestamp={item.published_at} />
                    {item.source_document ? (
                      <a href={item.source_document.url} target="_blank" rel="noreferrer" className="text-link">Source</a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <aside className="page-stack">
          <div className="surface section-block">
            <div className="section-head">
              <div>
                <p className="eyebrow">Source coverage</p>
                <h2>Documents behind this card</h2>
              </div>
            </div>
            <div className="list-stack">
              {sources.sources.map((source) => (
                <article className="mini-row mini-row--stacked" key={source.document_id}>
                  <div>
                    <FreshnessBadge timestamp={source.retrieved_at} />
                    <strong>{source.fact_paths.length} cited field{source.fact_paths.length === 1 ? '' : 's'}</strong>
                    <span>{source.fact_paths.join(', ')}</span>
                  </div>
                  <a href={source.url} target="_blank" rel="noreferrer" className="text-link">Open source</a>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  )
}
