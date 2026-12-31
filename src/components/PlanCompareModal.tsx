import { ArrowRight, Trash2, Trophy, X } from 'lucide-react'
import { GlassButton } from './liquid-glass'
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from './liquid-glass/glass-dialog'
import { DEFAULT_CURRENCY } from '../data/currencies'
import { calculateRoi } from '../engine/roiEngine'
import { useI18n } from '../i18n/context'
import type { SavedPlan } from '../types/roi'
import { formatCurrency, formatPercent } from '../utils/format'

interface PlanCompareModalProps {
  open: boolean
  onClose: () => void
  plans: SavedPlan[]
  onLoadPlan: (plan: SavedPlan) => void
  onDeletePlan: (id: string) => void
}

export function PlanCompareModal({
  open,
  onClose,
  plans,
  onLoadPlan,
  onDeletePlan,
}: PlanCompareModalProps) {
  const { locale, meta, messages, fmt } = useI18n()
  const cm = messages.compareModal
  const evaluated = plans.map((plan) => ({
    plan,
    result: calculateRoi(plan.input, locale),
  }))

  const bestRoi =
    evaluated.length > 1
      ? Math.max(...evaluated.map((e) => e.result.roiOnPeakCapital))
      : null
  const fastestPayback =
    evaluated.filter((e) => e.result.paybackMonth !== null).length > 1
      ? Math.min(
          ...evaluated
            .filter((e) => e.result.paybackMonth !== null)
            .map((e) => e.result.paybackMonth!),
        )
      : null

  return (
    <GlassDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <GlassDialogContent
        dim={0.5}
        className="!w-[min(1000px,calc(100%-2rem))] !max-h-[82dvh] !rounded-[32px] !p-6 text-neutral-950 dark:text-white"
      >
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden">
          <div className="flex shrink-0 items-center justify-between gap-3">
            <div>
              <GlassDialogTitle className="!text-xl !font-bold tracking-tight text-neutral-950 dark:text-white">
                {cm.title}
              </GlassDialogTitle>
              <GlassDialogDescription className="!mt-1 !text-xs text-neutral-500 dark:text-white/55">
                {cm.desc}
              </GlassDialogDescription>
            </div>
            <GlassButton
              size="sm"
              icon={<X className="h-4 w-4" />}
              aria-label={cm.closeAria}
              className="!px-2.5"
              onClick={onClose}
            />
          </div>

          {evaluated.length === 0 ? (
            <div className="obsidian-cell rounded-3xl px-6 py-12 text-center">
              <p className="text-sm font-medium text-neutral-950 dark:text-white">
                {cm.emptyTitle}
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-white/50">
                {cm.emptyDesc}
              </p>
            </div>
          ) : (
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {evaluated.map(({ plan, result }) => {
                const isRoiChamp = bestRoi !== null && result.roiOnPeakCapital === bestRoi
                const isPaybackChamp =
                  fastestPayback !== null && result.paybackMonth === fastestPayback
                const unit = plan.input.labels.unitLabel || messages.common.defaultUnit
                const planCurrency = plan.input.currencyCode ?? DEFAULT_CURRENCY

                return (
                  <div
                    key={plan.id}
                    className="obsidian-cell flex flex-col justify-between gap-3 rounded-3xl p-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-[15px] font-bold text-neutral-950 dark:text-white">
                              {plan.title}
                            </h3>
                            <span className="rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-semibold text-neutral-600 dark:bg-white/[0.08] dark:text-white/65">
                              {planCurrency}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-500 dark:text-white/45">
                            {fmt(cm.metaLine, {
                              months: plan.input.horizonMonths,
                              price: formatCurrency(plan.input.unitPrice, false, planCurrency, locale),
                            })}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeletePlan(plan.id)}
                          className="rounded-lg p-1.5 text-neutral-400 hover:bg-rose-500/15 hover:text-rose-500 dark:text-white/40 dark:hover:text-rose-400"
                          aria-label={cm.deleteAria}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {(isRoiChamp || isPaybackChamp) && (
                        <div className="flex flex-wrap gap-1.5">
                          {isRoiChamp && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:bg-emerald-500/18 dark:text-emerald-300">
                              <Trophy className="h-3 w-3" /> {cm.roiChamp}
                            </span>
                          )}
                          {isPaybackChamp && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-sky-700 dark:bg-sky-500/18 dark:text-sky-300">
                              <Trophy className="h-3 w-3" /> {cm.paybackChamp}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="num-tabular space-y-1.5 border-t border-black/[0.08] pt-2.5 text-xs dark:border-white/[0.08]">
                        <div className="flex justify-between">
                          <span className="text-neutral-500 dark:text-white/50">{cm.peakCapital}</span>
                          <span dir="ltr" className="font-semibold text-neutral-950 dark:text-white">
                            {formatCurrency(result.peakCapitalRequired, true, planCurrency, locale)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500 dark:text-white/50">{cm.exactPayback}</span>
                          <span className="font-semibold text-neutral-950 dark:text-white">
                            {result.paybackMonth !== null
                              ? fmt(messages.format.paybackMain, {
                                  months: result.paybackMonth.toFixed(1),
                                })
                              : cm.notPaidBack}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500 dark:text-white/50">{cm.roi}</span>
                          <span
                            dir="ltr"
                            className={`font-bold ${
                              result.roiOnPeakCapital >= 0
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {formatPercent(result.roiOnPeakCapital, true)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500 dark:text-white/50">{cm.totalNetProfit}</span>
                          <span
                            dir="ltr"
                            className={`font-bold ${
                              result.totalNetProfit >= 0
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {result.totalNetProfit > 0 ? '+' : ''}
                            {formatCurrency(result.totalNetProfit, true, planCurrency, locale)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500 dark:text-white/50">{cm.monthlyBreakEven}</span>
                          <span className="font-semibold text-neutral-950 dark:text-white">
                            {result.breakEvenMonthlyUnits !== null
                              ? `${Math.ceil(result.breakEvenMonthlyUnits).toLocaleString(meta.intlLocale)} ${unit}`
                              : cm.unitLoss}
                          </span>
                        </div>
                      </div>
                    </div>

                    <GlassButton
                      size="sm"
                      icon={<ArrowRight className="h-3.5 w-3.5" />}
                      iconPosition="end"
                      onClick={() => {
                        onLoadPlan(plan)
                        onClose()
                      }}
                    >
                      {cm.loadBtn}
                    </GlassButton>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </GlassDialogContent>
    </GlassDialog>
  )
}
