import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { renderRoute } from './render-route'

const cardsResponse = {
  count: 2,
  next: null,
  previous: null,
  results: [
    {
      slug: 'ebl-visa-signature',
      name: 'EBL Visa Signature',
      bank: { slug: 'ebl', name: 'Eastern Bank PLC' },
      updated_at: '2026-05-11T10:00:00Z',
    },
    {
      slug: 'city-bank-amex-gold',
      name: 'City Bank American Express Gold',
      bank: { slug: 'city-bank', name: 'The City Bank PLC' },
      updated_at: '2026-05-10T10:00:00Z',
    },
  ],
}

const banksResponse = {
  count: 2,
  next: null,
  previous: null,
  results: [
    { slug: 'ebl', name: 'Eastern Bank PLC', official_url: 'https://ebl.example', card_count: 1 },
    { slug: 'city-bank', name: 'The City Bank PLC', official_url: 'https://city.example', card_count: 1 },
  ],
}

describe('CardsPage', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockImplementation((input) => {
      const url = String(input)
      if (url.includes('/cards/')) {
        return Promise.resolve(new Response(JSON.stringify(cardsResponse)))
      }
      if (url.includes('/banks/')) {
        return Promise.resolve(new Response(JSON.stringify(banksResponse)))
      }
      return Promise.reject(new Error(`Unhandled fetch: ${url}`))
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('filters cards by search and bank', async () => {
    const user = userEvent.setup()
    renderRoute('/cards')

    expect(await screen.findByText('EBL Visa Signature')).toBeInTheDocument()
    expect(screen.getByText('City Bank American Express Gold')).toBeInTheDocument()

    await user.type(screen.getByPlaceholderText(/Visa, City Bank/i), 'city')
    await waitFor(() => expect(screen.queryByText('EBL Visa Signature')).not.toBeInTheDocument())
    expect(screen.getByText('City Bank American Express Gold')).toBeInTheDocument()

    await user.clear(screen.getByPlaceholderText(/Visa, City Bank/i))
    await user.selectOptions(screen.getByLabelText('Bank'), 'ebl')

    await waitFor(() => expect(screen.getByText('EBL Visa Signature')).toBeInTheDocument())
    expect(screen.queryByText('City Bank American Express Gold')).not.toBeInTheDocument()
  })
})
