import { useMemo, useState } from 'react'
import { Plus, Search, Trash2, X } from 'lucide-react'
import { GlassButton } from './liquid-glass'
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from './liquid-glass/glass-dialog'
import { GlassInput } from './liquid-glass/glass-input'
import {
  CAPITAL_TIER_OPTIONS,
  INDUSTRY_CATEGORIES,
  filterTemplates,
} from '../data/templates'
import {
  DEFAULT_CURRENCY,
  convertAmount,
  type CurrencyCode,
} from '../data/currencies'
import { useI18n } from '../i18n/context'
import type { CapitalTier, IndustryTemplate } from '../types/roi'
import { formatCurrency } from '../utils/format'
import { DynamicIcon } from './DynamicIcon'

interface TemplateLibraryModalProps {
  open: boolean
  onClose: () => void
  templates: IndustryTemplate[]
  activeTemplateId: string
  currencyCode: CurrencyCode
  onSelect: (template: IndustryTemplate) => void
  onDeleteUserTemplate?: (id: string) => void
}

export function TemplateLibraryModal({
  open,
  onClose,
  templates,
  activeTemplateId,
  currencyCode,
  onSelect,
  onDeleteUserTemplate,
}: TemplateLibraryModalProps) {
  const { locale, messages, fmt } = useI18n()
  const tm = messages.templatesModal
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [capitalTier, setCapitalTier] = useState<CapitalTier | 'all'>('all')

  const filtered = useMemo(
    () => filterTemplates(templates, { categoryId, query, capitalTier }),
    [templates, categoryId, query, capitalTier],
  )

  const blankTemplate = useMemo(
    () => templates.find((t) => t.id === 'blank-custom'),
    [templates],
  )

  return (
    <GlassDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <GlassDialogContent
        dim={0.5}
        className="!w-[min(1060px,calc(100%-2rem))] !max-h-[86dvh] !rounded-[32px] !p-6 text-neutral-950 dark:text-white"
      >
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden">
          {/* 顶栏标题 */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
            <div>
              <GlassDialogTitle className="!text-xl !font-bold tracking-tight text-neutral-950 dark:text-white">
                {tm.title}
              </GlassDialogTitle>
              <GlassDialogDescription className="!mt-1 !text-xs text-neutral-500 dark:text-white/55">
                {fmt(tm.desc, { count: templates.length })}
              </GlassDialogDescription>
            </div>
            <div className="flex items-center gap-2">
              {blankTemplate && (
                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-sky-500 text-white"
                  icon={<Plus className="h-3.5 w-3.5" />}
                  iconPosition="start"
                  onClick={() => {
                    onSelect(blankTemplate)
                    onClose()
                  }}
                >
                  {tm.blankModelBtn}
                </GlassButton>
              )}
              <GlassButton
                size="sm"
                icon={<X className="h-4 w-4" />}
                aria-label={tm.closeAria}
                className="!px-2.5"
                onClick={onClose}
              />
            </div>
          </div>

          {/* 搜索框 + 预算筛选 */}
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <GlassInput
                size="md"
                placeholder={tm.searchPlaceholder}
                value={query}
                onValueChange={setQuery}
                clearLabel={tm.clearSearchAria}
                start={<Search className="h-4 w-4 text-neutral-400 dark:text-white/50" />}
                className="w-full"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {CAPITAL_TIER_OPTIONS.map((tier) => {
                const active = capitalTier === tier.id
                const tierRange =
                  tier.id === 'micro'
                    ? `≤ ${formatCurrency(convertAmount(10_000, 'CNY', currencyCode), true, currencyCode, locale)}`
                    : tier.id === 'starter'
                      ? `${formatCurrency(convertAmount(10_000, 'CNY', currencyCode), true, currencyCode, locale)} - ${formatCurrency(convertAmount(100_000, 'CNY', currencyCode), true, currencyCode, locale)}`
                      : tier.id === 'standard'
                        ? `${formatCurrency(convertAmount(100_000, 'CNY', currencyCode), true, currencyCode, locale)} - ${formatCurrency(convertAmount(500_000, 'CNY', currencyCode), true, currencyCode, locale)}`
                        : tier.id === 'scale'
                          ? `> ${formatCurrency(convertAmount(500_000, 'CNY', currencyCode), true, currencyCode, locale)}`
                          : ''
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setCapitalTier(tier.id)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-neutral-950 text-white dark:bg-white dark:text-black'
                        : 'border border-black/[0.1] bg-black/[0.04] text-neutral-600 hover:bg-black/[0.08] hover:text-neutral-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white/65 dark:hover:bg-white/[0.09] dark:hover:text-white'
                    }`}
                  >
                    {tm.capitalTiers[tier.id]}
                    {tierRange && (
                      <span dir="ltr" className="ml-1 inline-block opacity-70">
                        {tierRange}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 10 大行业分类标签 */}
          <div className="flex shrink-0 flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCategoryId('all')}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                categoryId === 'all'
                  ? 'bg-neutral-950 text-white dark:bg-white dark:text-black'
                  : 'border border-black/[0.1] bg-black/[0.04] text-neutral-600 hover:bg-black/[0.08] hover:text-neutral-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white/65 dark:hover:bg-white/[0.09] dark:hover:text-white'
              }`}
            >
              {fmt(tm.allIndustries, { count: templates.length })}
            </button>
            {INDUSTRY_CATEGORIES.map((cat) => {
              const active = categoryId === cat.id
              const count = templates.filter((t) => t.categoryId === cat.id).length
              const catLabel = messages.categories[cat.id]?.shortName ?? cat.shortName
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryId(cat.id)}
                  className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-sky-500 text-white'
                      : 'border border-black/[0.1] bg-black/[0.04] text-neutral-600 hover:bg-black/[0.08] hover:text-neutral-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white/65 dark:hover:bg-white/[0.09] dark:hover:text-white'
                  }`}
                >
                  <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                  <span>{catLabel}</span>
                  <span className="opacity-70">{count}</span>
                </button>
              )
            })}
          </div>

          {/* 模板卡片滚动网格 */}
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-y-auto pt-1 pr-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tpl) => {
              const isSelected = tpl.id === activeTemplateId
              const tplCur = tpl.currencyCode ?? DEFAULT_CURRENCY
              const displayInit = convertAmount(tpl.initialInvestment, tplCur, currencyCode)
              const displayPrice = convertAmount(tpl.unitPrice, tplCur, currencyCode)
              return (
                <div
                  key={tpl.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    onSelect(tpl)
                    onClose()
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onSelect(tpl)
                      onClose()
                    }
                  }}
                  className={`flex cursor-pointer flex-col justify-between gap-3 rounded-[22px] border p-4 transition-all duration-150 hover:border-black/25 hover:bg-black/[0.04] dark:hover:border-white/25 dark:hover:bg-white/[0.07] ${
                    isSelected
                      ? 'border-sky-500/70 bg-sky-500/[0.1] dark:border-sky-400/70 dark:bg-sky-500/[0.12]'
                      : 'border-black/[0.08] bg-white/75 dark:border-white/[0.09] dark:bg-white/[0.035]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-black/[0.05] text-sky-600 dark:bg-white/[0.08] dark:text-sky-400">
                          <DynamicIcon name={tpl.icon} className="h-4 w-4" />
                        </span>
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="text-[14px] font-bold leading-snug text-neutral-950 dark:text-white">
                            {tpl.name}
                          </span>
                          {tpl.isUserCustom && (
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-purple-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                              {tm.myBadge}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="shrink-0 rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-medium text-neutral-600 dark:bg-white/[0.08] dark:text-white/60">
                          {tm.modelTags[tpl.businessModel]}
                        </span>
                        {tpl.isUserCustom && onDeleteUserTemplate && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              onDeleteUserTemplate(tpl.id)
                            }}
                            className="rounded-lg p-1 text-neutral-400 hover:bg-rose-500/15 hover:text-rose-500 dark:text-white/40 dark:hover:text-rose-400"
                            aria-label={tm.deleteAria}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="line-clamp-2 text-xs leading-relaxed text-neutral-500 dark:text-white/55">
                      {tpl.tagline}
                    </p>
                  </div>

                  <div className="num-tabular flex items-center justify-between gap-2 border-t border-black/[0.07] pt-2.5 text-[11.5px] dark:border-white/[0.08]">
                    <span className="shrink-0 text-neutral-500 dark:text-white/50">
                      {tm.initLabel}{' '}
                      <strong dir="ltr" className="inline-block text-neutral-950 dark:text-white">
                        {formatCurrency(displayInit, true, currencyCode, locale)}
                      </strong>
                    </span>
                    <span className="shrink-0 text-neutral-500 dark:text-white/50">
                      {tm.priceLabel}{' '}
                      <strong dir="ltr" className="inline-block text-neutral-950 dark:text-white">
                        {formatCurrency(displayPrice, true, currencyCode, locale)}
                      </strong>
                    </span>
                    <span className="truncate font-medium text-sky-600 dark:text-sky-400">
                      {tpl.typicalPaybackHint.replace(/^(行业均值|行業均值)\s*/, '')}
                    </span>
                  </div>
                </div>
              )
            })}

            {filtered.length === 0 && (
              <div className="col-span-full py-12 text-center text-sm text-neutral-500 dark:text-white/50">
                {tm.emptyHint}
              </div>
            )}
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  )
}
