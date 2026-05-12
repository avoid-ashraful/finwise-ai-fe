export function MethodologyPage() {
  return (
    <div className="page-stack">
      <section className="surface section-block prose-panel">
        <p className="eyebrow">Methodology</p>
        <h1>How Finwise keeps comparison trustworthy.</h1>
        <div className="prose-grid">
          <article>
            <h2>1. Source-first publishing</h2>
            <p>
              Public facts are published only after they are linked to a source document, review trail, and retrieval timestamp.
            </p>
          </article>
          <article>
            <h2>2. Review between extraction and publishing</h2>
            <p>
              The ingestion pipeline stages extracted facts before they are approved, edited, or rejected by the review workflow.
            </p>
          </article>
          <article>
            <h2>3. Freshness is visible</h2>
            <p>
              Every card exposes source recency and version history so users can spot older information before acting on it.
            </p>
          </article>
          <article>
            <h2>4. Change history is first-class</h2>
            <p>
              Recent changes and historical versions make it easier to understand what changed, when it changed, and what source triggered it.
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}
