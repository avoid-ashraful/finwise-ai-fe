import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'

import { CompareProvider } from '../app/compare-context'
import { routes } from '../app/routes'

export function renderRoute(initialEntry: string) {
  const router = createMemoryRouter(routes, {
    initialEntries: [initialEntry],
  })
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return render(
    <QueryClientProvider client={client}>
      <CompareProvider>
        <RouterProvider router={router} />
      </CompareProvider>
    </QueryClientProvider>,
  )
}
