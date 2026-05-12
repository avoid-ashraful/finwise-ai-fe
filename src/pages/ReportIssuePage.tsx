import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'

import { api } from '../lib/api'

export function ReportIssuePage() {
  const [searchParams] = useSearchParams()
  const [cardSlug, setCardSlug] = useState(searchParams.get('card') ?? '')
  const [fieldPath, setFieldPath] = useState(searchParams.get('field') ?? '')
  const [sourceUrl, setSourceUrl] = useState(searchParams.get('source') ?? '')
  const [detail, setDetail] = useState('')
  const [reporterEmail, setReporterEmail] = useState('')

  const mutation = useMutation({
    mutationFn: api.reportIssue,
  })

  const successMessage = useMemo(() => {
    if (!mutation.data) return null
    return `Issue saved with status ${mutation.data.status}. Thanks for helping improve trust.`
  }, [mutation.data])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await mutation.mutateAsync({
      card_slug: cardSlug,
      field_path: fieldPath || undefined,
      source_url: sourceUrl || undefined,
      detail,
      reporter_email: reporterEmail || undefined,
    })
    setDetail('')
  }

  return (
    <div className="page-stack">
      <section className="surface section-block form-panel">
        <div>
          <p className="eyebrow">Report an issue</p>
          <h1>Flag anything that looks outdated, unclear, or incorrect.</h1>
          <p className="hero-copy">Your report becomes a structured review item for the data team.</p>
        </div>
        <form className="issue-form" onSubmit={onSubmit}>
          <label>
            Card slug
            <input required value={cardSlug} onChange={(event) => setCardSlug(event.target.value)} placeholder="ebl-visa-signature" />
          </label>
          <label>
            Field path
            <input value={fieldPath} onChange={(event) => setFieldPath(event.target.value)} placeholder="fees.annual" />
          </label>
          <label>
            Source URL
            <input value={sourceUrl} onChange={(event) => setSourceUrl(event.target.value)} placeholder="https://bank.example.com/schedule.pdf" />
          </label>
          <label>
            What looks wrong?
            <textarea required value={detail} onChange={(event) => setDetail(event.target.value)} rows={6} placeholder="Explain the mismatch or stale information…" />
          </label>
          <label>
            Your email (optional)
            <input type="email" value={reporterEmail} onChange={(event) => setReporterEmail(event.target.value)} placeholder="you@example.com" />
          </label>
          <div className="hero-actions">
            <button type="submit" className="button button--primary" disabled={mutation.isPending}>
              {mutation.isPending ? 'Submitting…' : 'Submit report'}
            </button>
          </div>
          {successMessage ? <p className="success-text">{successMessage}</p> : null}
          {mutation.isError ? <p className="error-text">Could not save the issue report. Check the card slug and try again.</p> : null}
        </form>
      </section>
    </div>
  )
}
