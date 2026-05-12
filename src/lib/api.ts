import type {
  BankListItem,
  CardDetail,
  CardHistoryResponse,
  CardSourcesResponse,
  CardSummary,
  CompareResponse,
  DataIssuePayload,
  DataIssueReport,
  PaginatedResponse,
  RecentChangeItem,
} from '../types/api'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/$/, '')

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

export const api = {
  listBanks: () => fetchJson<PaginatedResponse<BankListItem>>('/banks/'),
  listCards: () => fetchJson<PaginatedResponse<CardSummary>>('/cards/'),
  getCard: (slug: string) => fetchJson<CardDetail>(`/cards/${slug}/`),
  compareCards: (slugs: string[]) => fetchJson<CompareResponse>(`/compare/?cards=${encodeURIComponent(slugs.join(','))}`),
  getCardSources: (slug: string) => fetchJson<CardSourcesResponse>(`/cards/${slug}/sources/`),
  getCardHistory: (slug: string) => fetchJson<CardHistoryResponse>(`/cards/${slug}/history/`),
  listRecentChanges: () => fetchJson<PaginatedResponse<RecentChangeItem>>('/recent-changes/'),
  reportIssue: (payload: DataIssuePayload) =>
    fetchJson<DataIssueReport>('/data-issues/', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}
