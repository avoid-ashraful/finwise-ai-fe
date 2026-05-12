import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'finwise.compare-selection'
const MAX_COMPARE = 3

type CompareContextValue = {
  selected: string[]
  canAddMore: boolean
  toggleCard: (slug: string) => void
  clearSelection: () => void
}

const CompareContext = createContext<CompareContextValue | null>(null)

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<string[]>(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    try {
      const parsed = JSON.parse(stored) as string[]
      return Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selected))
  }, [selected])

  const value = useMemo<CompareContextValue>(
    () => ({
      selected,
      canAddMore: selected.length < MAX_COMPARE,
      toggleCard: (slug: string) => {
        setSelected((current) => {
          if (current.includes(slug)) return current.filter((item) => item !== slug)
          if (current.length >= MAX_COMPARE) return current
          return [...current, slug]
        })
      },
      clearSelection: () => setSelected([]),
    }),
    [selected],
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompareSelection() {
  const context = useContext(CompareContext)
  if (!context) throw new Error('useCompareSelection must be used inside CompareProvider')
  return context
}
