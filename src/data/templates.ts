import { INDUSTRY_CATEGORIES } from './categories'
import { TEMPLATES_PART_1 } from './templatesPart1'
import { TEMPLATES_PART_2 } from './templatesPart2'
import type { CapitalTier, IndustryTemplate } from '../types/roi'

export { INDUSTRY_CATEGORIES }

export const BUILTIN_TEMPLATES: IndustryTemplate[] = [
  ...TEMPLATES_PART_1,
  ...TEMPLATES_PART_2,
]

export const DEFAULT_TEMPLATE_ID = 'community-coffee'

export const CAPITAL_TIER_OPTIONS: Array<{ id: CapitalTier | 'all'; label: string; rangeText: string }> = [
  { id: 'all', label: '全部预算', rangeText: '不限' },
  { id: 'micro', label: '轻资产试水', rangeText: '≤ 1万' },
  { id: 'starter', label: '个人创业', rangeText: '1万 - 10万' },
  { id: 'standard', label: '标准开店', rangeText: '10万 - 50万' },
  { id: 'scale', label: '规模投入', rangeText: '> 50万' },
]

export function getTemplateById(
  id: string,
  userTemplates: IndustryTemplate[] = [],
): IndustryTemplate {
  const all = [...userTemplates, ...BUILTIN_TEMPLATES]
  return all.find((t) => t.id === id) ?? BUILTIN_TEMPLATES[0]
}

export function filterTemplates(
  templates: IndustryTemplate[],
  options: {
    categoryId?: string
    query?: string
    capitalTier?: CapitalTier | 'all'
  },
): IndustryTemplate[] {
  const q = (options.query ?? '').trim().toLowerCase()
  return templates.filter((tpl) => {
    if (options.categoryId && options.categoryId !== 'all' && tpl.categoryId !== options.categoryId) {
      return false
    }
    if (options.capitalTier && options.capitalTier !== 'all' && tpl.capitalTier !== options.capitalTier) {
      return false
    }
    if (!q) return true
    const haystack = [
      tpl.name,
      tpl.tagline,
      ...tpl.keywords,
      tpl.labels.unitLabel,
      tpl.entrepreneurTip,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}
