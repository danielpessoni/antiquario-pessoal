import type { CategoryInfo, CompletenessLevel } from '../types/catalog'
import { getStoreConfig } from './store'

export const CATEGORIES: readonly CategoryInfo[] = getStoreConfig().categories

export const CATEGORY_MAP: Record<string, CategoryInfo> = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category]),
)

export const COMPLETENESS_LABELS: Record<CompletenessLevel, string> = {
  completo: 'Completo',
  'quase-completo': 'Quase completo',
  'poucas-pecas': 'Poucas peças',
}

export function isCategorySlug(value: string): boolean {
  return Object.hasOwn(CATEGORY_MAP, value)
}
