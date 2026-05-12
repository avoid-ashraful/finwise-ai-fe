import type { RouteObject } from 'react-router-dom'
import { Link, NavLink, Outlet, createBrowserRouter } from 'react-router-dom'

import { CompareTray } from '../components/CompareTray'
import { CardDetailPage } from '../pages/CardDetailPage'
import { CardsPage } from '../pages/CardsPage'
import { ComparePage } from '../pages/ComparePage'
import { HomePage } from '../pages/HomePage'
import { MethodologyPage } from '../pages/MethodologyPage'
import { ReportIssuePage } from '../pages/ReportIssuePage'

function AppLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand-mark">Finwise</Link>
        <nav>
          <NavLink to="/cards">Cards</NavLink>
          <NavLink to="/compare">Compare</NavLink>
          <NavLink to="/methodology">Methodology</NavLink>
          <NavLink to="/report-issue">Report issue</NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <CompareTray />
    </div>
  )
}

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'cards', element: <CardsPage /> },
      { path: 'cards/:slug', element: <CardDetailPage /> },
      { path: 'compare', element: <ComparePage /> },
      { path: 'methodology', element: <MethodologyPage /> },
      { path: 'report-issue', element: <ReportIssuePage /> },
    ],
  },
]

export const router = createBrowserRouter(routes)
