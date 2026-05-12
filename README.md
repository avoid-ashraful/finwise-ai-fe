# finwise-ai-fe

Frontend for the Finwise trust-first credit card comparison experience.

What’s included
- React 19 + Vite 8 + TypeScript
- React Router 7 navigation
- TanStack Query data fetching
- Trust-first UI for:
  - homepage
  - card directory
  - card detail with source and history panels
  - side-by-side comparison matrix
  - methodology page
  - issue report form
- Test coverage for route-level API integration behavior

Local development
1. Start the backend on http://127.0.0.1:8000
2. Install dependencies
   npm install
3. Start the frontend
   npm run dev
4. Open http://127.0.0.1:3000

Environment
Create a .env file if you need a non-default API target:

VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1

Scripts
- npm run dev
- npm run build
- npm run lint
- npm test

Notes
- The Vite dev server is pinned to port 3000 so it works with the backend CORS defaults.
- Compare selection is stored in localStorage and supports up to three cards.
