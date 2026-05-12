import type { CardFact } from '../types/api'
import { formatFactValue, humanizePath } from '../lib/format'
import { FreshnessBadge } from './FreshnessBadge'

export function FactList({ facts }: { facts: CardFact[] }) {
  if (facts.length === 0) {
    return <p className="empty-state">No verified facts have been published for this card yet.</p>
  }

  return (
    <div className="fact-list">
      {facts.map((fact) => (
        <article className="surface fact-card" key={`${fact.field.path}-${fact.source.document_id}`}>
          <div className="fact-card__header">
            <div>
              <p className="eyebrow">{humanizePath(fact.field.path)}</p>
              <h3>{fact.field.label || humanizePath(fact.field.path)}</h3>
            </div>
            <FreshnessBadge timestamp={fact.source.retrieved_at} />
          </div>
          <p className="fact-card__value">{formatFactValue(fact.value, fact.value_text)}</p>
          <div className="fact-card__meta">
            <span>Confidence {fact.confidence}</span>
            <span>Review {fact.review.decision}</span>
            {fact.source.locator.page ? <span>Page {fact.source.locator.page}</span> : null}
          </div>
          <a href={fact.source.url} target="_blank" rel="noreferrer" className="fact-card__link">
            Open source document
          </a>
        </article>
      ))}
    </div>
  )
}
