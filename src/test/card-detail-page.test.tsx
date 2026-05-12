import { screen } from '@testing-library/react'

import { renderRoute } from './render-route'

describe('CardDetailPage', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockImplementation((input) => {
      const url = String(input)
      if (url.includes('/cards/ebl-visa-signature/sources/')) {
        return Promise.resolve(new Response(JSON.stringify({
          sources: [
            {
              document_id: 'doc-1',
              url: 'https://bank.example.com/soc.pdf',
              retrieved_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
              fact_paths: ['fees.annual'],
            },
          ],
        })))
      }
      if (url.includes('/cards/ebl-visa-signature/history/')) {
        return Promise.resolve(new Response(JSON.stringify({
          history: [
            {
              variant_id: 'variant-1',
              version: 2,
              status: 'PUBLISHED',
              effective_from: '2026-05-01',
              published_at: '2026-05-01T10:00:00Z',
              fee_count: 1,
              source_document: { id: 'doc-1', url: 'https://bank.example.com/soc.pdf' },
              is_stale: true,
            },
          ],
        })))
      }
      if (url.includes('/cards/ebl-visa-signature/')) {
        return Promise.resolve(new Response(JSON.stringify({
          slug: 'ebl-visa-signature',
          name: 'EBL Visa Signature',
          bank: { slug: 'ebl', name: 'Eastern Bank PLC' },
          facts: [
            {
              field: { path: 'fees.annual', label: 'Annual fee', data_type: 'JSON' },
              value: { amount: '5000.00', currency: 'BDT' },
              value_text: 'Annual fee BDT 5000',
              confidence: '0.9800',
              source: {
                document_id: 'doc-1',
                url: 'https://bank.example.com/soc.pdf',
                retrieved_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                locator: { page: 2, bbox: { x: 1 } },
              },
              review: { decision: 'APPROVE' },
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

  it('shows source-backed facts and stale history badges', async () => {
    renderRoute('/cards/ebl-visa-signature')

    expect(await screen.findByText('Annual fee BDT 5000')).toBeInTheDocument()
    expect(screen.getAllByText(/Verified/).length).toBeGreaterThan(0)
    expect(screen.getByText('Stale source')).toBeInTheDocument()
    expect(screen.getAllByText(/Open source/i).length).toBeGreaterThan(0)
  })
})
