import { screen } from '@testing-library/react'

import { renderRoute } from './render-route'

describe('ComparePage', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockImplementation((input) => {
      const url = String(input)
      if (url.includes('/compare/')) {
        return Promise.resolve(new Response(JSON.stringify({
          cards: [
            {
              slug: 'ebl-visa-signature',
              name: 'EBL Visa Signature',
              bank: { slug: 'ebl', name: 'Eastern Bank PLC' },
              facts: [
                {
                  field: { path: 'fees.annual', label: 'Annual fee', data_type: 'JSON' },
                  value: { amount: '5000.00' },
                  value_text: 'Annual fee BDT 5000',
                  confidence: '0.98',
                  source: { document_id: '1', url: 'https://one', retrieved_at: '2026-05-11T00:00:00Z', locator: { page: 1, bbox: null } },
                  review: { decision: 'APPROVE' },
                },
              ],
            },
            {
              slug: 'city-bank-amex-gold',
              name: 'City Bank American Express Gold',
              bank: { slug: 'city-bank', name: 'The City Bank PLC' },
              facts: [
                {
                  field: { path: 'fees.annual', label: 'Annual fee', data_type: 'JSON' },
                  value: { amount: '3000.00' },
                  value_text: 'Annual fee BDT 3000',
                  confidence: '0.98',
                  source: { document_id: '2', url: 'https://two', retrieved_at: '2026-05-11T00:00:00Z', locator: { page: 1, bbox: null } },
                  review: { decision: 'APPROVE' },
                },
              ],
            },
          ],
        })))
      }
      return Promise.reject(new Error(`Unhandled fetch: ${url}`))
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders a normalized side-by-side matrix', async () => {
    renderRoute('/compare?cards=ebl-visa-signature,city-bank-amex-gold')

    expect(await screen.findByRole('table')).toBeInTheDocument()
    expect(screen.getByText('Annual fee')).toBeInTheDocument()
    expect(screen.getByText('Annual fee BDT 5000')).toBeInTheDocument()
    expect(screen.getByText('Annual fee BDT 3000')).toBeInTheDocument()
  })
})
