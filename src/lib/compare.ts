import type { CardDetail } from '../types/api'
import { formatFactValue, humanizePath } from './format'

export type CompareRow = {
  path: string
  label: string
  valuesByCard: Record<string, string>
}

export function buildCompareRows(cards: CardDetail[]): CompareRow[] {
  const rows = new Map<string, CompareRow>()

  cards.forEach((card) => {
    card.facts.forEach((fact) => {
      const key = fact.field.path
      const current = rows.get(key) || {
        path: key,
        label: fact.field.label || humanizePath(key),
        valuesByCard: {},
      }

      current.valuesByCard[card.slug] = formatFactValue(fact.value, fact.value_text)
      rows.set(key, current)
    })
  })

  return [...rows.values()].sort((a, b) => a.path.localeCompare(b.path))
}
