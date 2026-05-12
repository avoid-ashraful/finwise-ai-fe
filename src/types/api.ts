export type PaginatedResponse<T> = {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export type BankSummary = {
  slug: string
  name: string
}

export type BankListItem = BankSummary & {
  official_url: string
  card_count: number
}

export type CardSummary = {
  slug: string
  name: string
  bank: BankSummary
  updated_at: string
}

export type CardFact = {
  field: {
    path: string
    label: string
    data_type: string
  }
  value: unknown
  value_text: string
  confidence: string
  source: {
    document_id: string
    url: string
    retrieved_at: string
    locator: {
      page: number | null
      bbox: Record<string, unknown> | null
    }
  }
  review: {
    decision: string
  }
}

export type CardDetail = {
  slug: string
  name: string
  bank: BankSummary
  facts: CardFact[]
}

export type CompareResponse = {
  cards: CardDetail[]
}

export type CardSource = {
  document_id: string
  url: string
  retrieved_at: string
  fact_paths: string[]
}

export type CardSourcesResponse = {
  sources: CardSource[]
}

export type CardHistoryItem = {
  variant_id: string
  version: number
  status: string
  effective_from: string
  published_at: string | null
  fee_count: number
  source_document: {
    id: string
    url: string
  } | null
  is_stale: boolean
}

export type CardHistoryResponse = {
  history: CardHistoryItem[]
}

export type RecentChangeItem = {
  variant_id: string
  version: number
  published_at: string
  card: {
    slug: string
    name: string
  }
  source_document: {
    id: string
    url: string
  }
}

export type DataIssuePayload = {
  card_slug: string
  field_path?: string
  source_url?: string
  detail: string
  reporter_email?: string
}

export type DataIssueReport = {
  id: string
  card_slug: string
  field_path: string
  source_url: string
  detail: string
  reporter_email: string
  status: string
}
