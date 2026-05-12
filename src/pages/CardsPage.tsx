import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import { useCompareSelection } from '../app/compare-context'
import { LoadingState, ErrorState } from '../components/States'
import { api } from '../lib/api'
import { formatDateTime } from '../lib/format'

export function CardsPage() {
  const [search, setSearch] = useState('')
  const [bankFilter, setBankFilter] = useState('all')
  const cardsQuery = useQuery({ queryKey: ['cards'], queryFn: api.listCards })
  const banksQuery = useQuery({ queryKey: ['banks'], queryFn: api.listBanks })
  const { selected, toggleCard } = useCompareSelection()

  const filteredCards = useMemo(() => {
    const cards = cardsQuery.data?.results ?? []
    return cards.filter((card) => {
      const matchesSearch = [card.name, card.bank.name, card.slug]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase())
      const matchesBank = bankFilter === 'all' || card.bank.slug === bankFilter
      return matchesSearch && matchesBank
    })
  }, [bankFilter, cardsQuery.data?.results, search])

  if (cardsQuery.isLoading || banksQuery.isLoading) return <LoadingState label="Loading published cards…" />
  if (cardsQuery.isError || banksQuery.isError) return <ErrorState message="Could not load the card directory." />

  const banksData = banksQuery.data!

  return (
    <div className="page-stack">
      <section className="surface filter-panel">
        <div>
          <p className="eyebrow">Trust-first directory</p>
          <h1>Find cards by bank and shortlist up to three.</h1>
        </div>
        <div className="filter-grid">
          <label>
            Search
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Visa, City Bank, lounge…" />
          </label>
          <label>
            Bank
            <select value={bankFilter} onChange={(event) => setBankFilter(event.target.value)}>
              <option value="all">All banks</option>
              {banksData.results.map((bank) => (
                <option key={bank.slug} value={bank.slug}>{bank.name}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="card-grid">
        {filteredCards.map((card) => {
          const selectedForCompare = selected.includes(card.slug)
          return (
            <article className="surface card-tile" key={card.slug}>
              <div className="card-tile__top">
                <div>
                  <p className="eyebrow">{card.bank.name}</p>
                  <h2>{card.name}</h2>
                </div>
                <button
                  type="button"
                  className={selectedForCompare ? 'button button--primary' : 'button button--ghost'}
                  onClick={() => toggleCard(card.slug)}
                >
                  {selectedForCompare ? 'Selected' : 'Add to compare'}
                </button>
              </div>
              <p className="card-tile__meta">Updated {formatDateTime(card.updated_at)}</p>
              <div className="card-tile__actions">
                <Link to={`/cards/${card.slug}`} className="text-link">View details</Link>
              </div>
            </article>
          )
        })}
      </section>

      {filteredCards.length === 0 ? <div className="surface status-panel">No cards match the current filters.</div> : null}
    </div>
  )
}
