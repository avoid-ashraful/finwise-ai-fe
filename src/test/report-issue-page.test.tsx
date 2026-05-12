import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { renderRoute } from './render-route'

describe('ReportIssuePage', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch').mockImplementation((input, init) => {
      const url = String(input)
      if (url.includes('/data-issues/') && init?.method === 'POST') {
        return Promise.resolve(new Response(JSON.stringify({
          id: 'issue-1',
          card_slug: 'ebl-visa-signature',
          field_path: 'fees.annual',
          source_url: 'https://bank.example.com/soc.pdf',
          detail: 'wrong fee',
          reporter_email: 'reader@example.com',
          status: 'OPEN',
        })))
      }
      return Promise.reject(new Error(`Unhandled fetch: ${url}`))
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('submits an issue report', async () => {
    const user = userEvent.setup()
    renderRoute('/report-issue?card=ebl-visa-signature')

    await user.type(screen.getByLabelText('Field path'), 'fees.annual')
    await user.type(screen.getByLabelText(/Source URL/i), 'https://bank.example.com/soc.pdf')
    await user.type(screen.getByLabelText(/What looks wrong/i), 'Annual fee looks outdated')
    await user.type(screen.getByLabelText(/Your email/i), 'reader@example.com')
    await user.click(screen.getByRole('button', { name: /submit report/i }))

    expect(await screen.findByText(/Issue saved with status OPEN/i)).toBeInTheDocument()
  })
})
