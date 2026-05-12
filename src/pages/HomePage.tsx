import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import { api } from '../lib/api'
import { formatDateTime } from '../lib/format'
import { LoadingState, ErrorState } from '../components/States'

export function HomePage() {
  const banksQuery = useQuery({ queryKey: ['banks'], queryFn: api.listBanks })
  const cardsQuery = useQuery({ queryKey: ['cards'], queryFn: api.listCards })
  const changesQuery = useQuery({ queryKey: ['recent-changes'], queryFn: api.listRecentChanges })

  if (banksQuery.isLoading || cardsQuery.isLoading || changesQuery.isLoading) {
    return <LoadingState label="Loading trust-first frontend…" />
  }

  if (banksQuery.isError || cardsQuery.isError || changesQuery.isError) {
    return <ErrorState message="Could not load the latest bank, card, and change data." />
  }

  const banksData = banksQuery.data!
  const cardsData = cardsQuery.data!
  const changesData = changesQuery.data!

  const banks = banksData.results.slice(0, 6)
  const cards = cardsData.results.slice(0, 6)
  const recentChanges = changesData.results.slice(0, 5)

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Bangladesh-first trust UX</p>
          <h1>Compare bank credit cards with source-backed confidence.</h1>
          <p className="hero-copy">
            Finwise highlights verified fees, provenance, freshness, and change history so users can compare without guessing.
          </p>
          <div className="hero-actions">
            <Link to="/cards" className="button button--primary">Browse cards</Link>
            <Link to="/methodology" className="button button--ghost">Read methodology</Link>
          </div>
        </div>
        <div className="surface hero-metrics">
          <div>
            <span className="hero-metric__label">Banks tracked</span>
            <strong>{banksData.count}</strong>
          </div>
          <div>
            <span className="hero-metric__label">Published cards</span>
            <strong>{cardsData.count}</strong>
          </div>
          <div>
            <span className="hero-metric__label">Recent changes</span>
            <strong>{changesData.count}</strong>
          </div>
        </div>
      </section>

      <section className="section-grid">
        <div className="surface">
          <div className="section-head">
            <div>
              <p className="eyebrow">Featured banks</p>
              <h2>Bank directory</h2>
            </div>
          </div>
          <div className="list-grid">
            {banks.map((bank) => (
              <a className="mini-card" href={bank.official_url} key={bank.slug} target="_blank" rel="noreferrer">
                <strong>{bank.name}</strong>
                <span>{bank.card_count} published card{bank.card_count > 1 ? 's' : ''}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="surface">
          <div className="section-head">
            <div>
              <p className="eyebrow">Start comparing</p>
              <h2>Recently updated cards</h2>
            </div>
          </div>
          <div className="list-stack">
            {cards.map((card) => (
              <Link className="mini-row" key={card.slug} to={`/cards/${card.slug}`}>
                <div>
                  <strong>{card.name}</strong>
                  <span>{card.bank.name}</span>
                </div>
                <span>{formatDateTime(card.updated_at)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surface">
        <div className="section-head">
          <div>
            <p className="eyebrow">Visible change history</p>
            <h2>Recent publishing activity</h2>
          </div>
          <Link to="/cards" className="text-link">View all cards</Link>
        </div>
        <div className="timeline-list">
          {recentChanges.map((change) => (
            <article className="timeline-item" key={change.variant_id}>
              <div>
                <strong>{change.card.name}</strong>
                <p>
                  Version {change.version} published on {formatDateTime(change.published_at)}
                </p>
              </div>
              <a href={change.source_document.url} target="_blank" rel="noreferrer" className="text-link">
                Source document
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
