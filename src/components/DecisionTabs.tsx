import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Sparkles, Target } from 'lucide-react'
import { DEFAULT_CURRENCY, getCurrency } from '../data/currencies'
import { useI18n } from '../i18n/context'
import { GlassButton, GlassTabs } from './liquid-glass'
import { RangeSlider } from './liquid-glass/controls/RangeSlider'
import { solveForTargetPayback } from '../engine/goalSeek'
import type { RoiCalculationResult, RoiScenarioInput } from '../types/roi'
import { formatCurrency, formatCurrencyExact, formatNumber, formatPercent } from '../utils/format'

interface DecisionTabsProps {
  input: RoiScenarioInput
  result: RoiCalculationResult
  onApplyPatch: (patch: Partial<RoiScenarioInput>) => void
}

type TabKey = 'goal' | 'scenarios' | 'ledger'

export function DecisionTabs({ input, result, onApplyPatch }: DecisionTabsProps) {
  const { locale, messages, fmt } = useI18n()
  const dt = messages.decision
  const [tab, setTab] = useState<TabKey>('goal')
  const [targetPayback, setTargetPayback] = useState(() =>
    Math.min(input.horizonMonths, Math.max(3, Math.round(input.horizonMonths * 0.5))),
  )
  const [copied, setCopied] = useState(false)

  const safeTarget = Math.min(input.horizonMonths, Math.max(1, targetPayback))

  const goalResult = useMemo(
    () => solveForTargetPayback(input, safeTarget, locale),
    [input, safeTarget, locale],
  )

  const currencyCode = input.currencyCode ?? DEFAULT_CURRENCY
  const cur = getCurrency(currencyCode)
  const unit = input.labels.unitLabel || messages.common.defaultUnit

  const exportCsv = () => {
    const header = dt.csvHeaders.map((h) => fmt(h, { unit, code: cur.code }))
    const rows = result.monthly.map((m) => [
      m.month === 0 ? dt.csvStartup : fmt(dt.csvMonth, { month: m.month }),
      Math.round(m.activeUnits),
      Math.round(m.netRevenue),
      Math.round(m.directVariableCost + m.platformFeeCost),
      Math.round(m.marketingCost),
      Math.round(m.fixedCost + m.initialOutflow),
      Math.round(m.tax),
      Math.round(m.netProfit),
      Math.round(m.cumulativeCashFlow),
    ])
    const csv = '\uFEFF' + [header, ...rows].map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${input.name}${dt.csvFilenameSuffix}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copySummary = async () => {
    const paybackStr =
      result.paybackMonth !== null
        ? fmt(messages.format.paybackMain, { months: result.paybackMonth })
        : dt.reportNotPaidBack
    const breakevenStr =
      result.breakEvenMonthlyUnits !== null
        ? `${Math.ceil(result.breakEvenMonthlyUnits)} ${unit}${messages.common.perMonthSuffix}`
        : dt.reportUnitLoss
    const text = [
      fmt(dt.reportTitle, { name: input.name, code: cur.code }),
      fmt(dt.reportConclusion, { headline: result.verdict.headline }),
      fmt(dt.reportDetails, { summary: result.verdict.summary }),
      fmt(dt.reportInitial, {
        initial: formatCurrency(result.initialTotalOutflow, false, currencyCode, locale),
        peak: formatCurrency(result.peakCapitalRequired, false, currencyCode, locale),
      }),
      fmt(dt.reportNetProfit, {
        months: input.horizonMonths,
        profit: formatCurrency(result.totalNetProfit, false, currencyCode, locale),
        roi: formatPercent(result.roiOnPeakCapital, true),
      }),
      fmt(dt.reportPayback, { payback: paybackStr }),
      fmt(dt.reportBreakEven, { breakeven: breakevenStr }),
      fmt(dt.reportUnitMargin, {
        margin: formatCurrencyExact(result.unitContributionMargin, currencyCode, locale),
        grossMargin: formatPercent(result.grossMarginRate),
      }),
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="space-y-4">
      <GlassTabs
        aria-label={dt.tabAria}
        size="sm"
        value={tab}
        onValueChange={setTab}
        options={[
          { value: 'goal', label: dt.tabGoal },
          { value: 'scenarios', label: dt.tabScenarios },
          { value: 'ledger', label: dt.tabLedger },
        ]}
      />

      {/* TAB 1: 反向目标推演 + 利润优化杠杆 */}
      {tab === 'goal' && (
        <div className="space-y-4">
          <div className="obsidian-cell space-y-3 rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span className="text-sm font-semibold text-neutral-950 dark:text-white">
                  {dt.goalTitleBefore}
                  {dt.goalTitleBefore.endsWith('-') ? '' : ' '}
                  <span className="num-tabular text-sky-600 dark:text-sky-400">
                    {safeTarget}
                  </span>
                  {dt.goalTitleAfter
                    ? `${dt.goalTitleAfter.startsWith('.') ? '' : ' '}${dt.goalTitleAfter}`
                    : ''}
                </span>
              </div>
              <span className="text-xs text-neutral-500 dark:text-white/45">
                {dt.goalHint}
              </span>
            </div>

            <div className="px-0.5" dir="ltr">
              <RangeSlider
                min={1}
                max={input.horizonMonths}
                step={1}
                value={safeTarget}
                label=""
                showValue={false}
                size="sm"
                color="#0A84FF"
                lensScale={0.85}
                onChange={(v) => setTargetPayback(Math.round(v))}
              />
            </div>

            <p className="text-xs leading-relaxed text-neutral-600 dark:text-white/55">
              {goalResult.note}
            </p>

            {goalResult.achievable && (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {goalResult.requiredMonthlyVolume !== null && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.08] bg-white px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
                    <div>
                      <div className="text-[11px] text-neutral-500 dark:text-white/45">
                        {dt.pathALabel}
                      </div>
                      <div className="num-tabular text-base font-bold text-neutral-950 dark:text-white">
                        {formatNumber(Math.ceil(goalResult.requiredMonthlyVolume), locale)} {unit}
                        {messages.common.perMonthSuffix}
                        {input.businessModel !== 'subscription' &&
                          goalResult.requiredDailyVolume !== null && (
                            <span className="ml-1.5 text-xs font-normal text-neutral-400 dark:text-white/45">
                              (≈ {Math.ceil(goalResult.requiredDailyVolume)} {unit}
                              {messages.common.perDaySuffix})
                            </span>
                          )}
                      </div>
                    </div>
                    <GlassButton
                      size="sm"
                      material="tinted"
                      className="bg-sky-500/90 text-white"
                      onClick={() =>
                        onApplyPatch({
                          monthlyVolume: Math.ceil(goalResult.requiredMonthlyVolume!),
                        })
                      }
                    >
                      {messages.common.apply}
                    </GlassButton>
                  </div>
                )}

                {goalResult.requiredUnitPrice !== null && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.08] bg-white px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
                    <div>
                      <div className="text-[11px] text-neutral-500 dark:text-white/45">
                        {dt.pathBLabel}
                      </div>
                      <div className="num-tabular text-base font-bold text-neutral-950 dark:text-white">
                        <span dir="ltr" className="inline-block">
                          {formatCurrencyExact(goalResult.requiredUnitPrice, currencyCode, locale)}
                        </span>{' '}
                        / {unit}
                      </div>
                    </div>
                    <GlassButton
                      size="sm"
                      material="tinted"
                      className="bg-emerald-500/90 text-white"
                      onClick={() =>
                        onApplyPatch({
                          unitPrice: Number(goalResult.requiredUnitPrice!.toFixed(1)),
                        })
                      }
                    >
                      {messages.common.apply}
                    </GlassButton>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-white/55">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
              {dt.leversTitle}
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {result.levers.map((lever, idx) => (
                <div
                  key={lever.id}
                  className="obsidian-cell flex flex-col justify-between gap-2 rounded-2xl p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13.5px] font-semibold text-neutral-950 dark:text-white">
                          {lever.title}
                        </span>
                        {idx === 0 && lever.deltaProfit > 0 && (
                          <span className="rounded-full bg-emerald-500/14 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/18 dark:text-emerald-300">
                            {dt.strongestLever}
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-neutral-500 dark:text-white/50">
                        {lever.actionHint}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 dark:text-white/30" />
                  </div>

                  <div className="num-tabular flex items-baseline justify-between border-t border-black/[0.07] pt-2 dark:border-white/[0.07]">
                    <span dir="ltr" className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {lever.deltaProfit >= 0 ? '+' : ''}
                      {formatCurrency(lever.deltaProfit, true, currencyCode, locale)}
                    </span>
                    <span className="text-[11px] text-neutral-500 dark:text-white/50">
                      {lever.paybackMonthsSaved !== null && lever.paybackMonthsSaved > 0
                        ? fmt(dt.aheadMonths, { months: lever.paybackMonthsSaved.toFixed(1) })
                        : fmt(dt.newRoi, { pct: formatPercent(lever.newRoi, true) })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 三情景压力测试 & 深度财务体检 */}
      {tab === 'scenarios' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              {
                key: 'conservative',
                data: result.scenarios.conservative,
                sub: dt.scenarios.conservativeSub,
                tone: 'border-rose-500/25 dark:border-rose-400/20',
              },
              {
                key: 'base',
                data: result.scenarios.base,
                sub: dt.scenarios.baseSub,
                tone: 'border-sky-500/35 bg-sky-500/[0.05] dark:border-sky-400/35 dark:bg-sky-500/[0.06]',
              },
              {
                key: 'optimistic',
                data: result.scenarios.optimistic,
                sub: dt.scenarios.optimisticSub,
                tone: 'border-emerald-500/25 dark:border-emerald-400/25',
              },
            ].map((item) => (
              <div
                key={item.key}
                className={`obsidian-cell flex flex-col justify-between gap-2.5 rounded-2xl p-3.5 ${item.tone}`}
              >
                <div>
                  <div className="text-xs font-semibold text-neutral-950 dark:text-white">
                    {item.data.label}
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-white/40">{item.sub}</div>
                </div>
                <div className="num-tabular space-y-1">
                  <div
                    dir="ltr"
                    className={`text-lg font-bold tracking-tight ${
                      item.data.totalNetProfit >= 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {item.data.totalNetProfit > 0 ? '+' : ''}
                    {formatCurrency(item.data.totalNetProfit, true, currencyCode, locale)}
                  </div>
                  <div className="flex justify-between text-[11.5px] text-neutral-500 dark:text-white/50">
                    <span>{dt.capitalRoi}</span>
                    <span dir="ltr" className="font-semibold text-neutral-950 dark:text-white">
                      {formatPercent(item.data.roiOnPeakCapital, true)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11.5px] text-neutral-500 dark:text-white/50">
                    <span>{dt.paybackTime}</span>
                    <span className="font-semibold text-neutral-950 dark:text-white">
                      {item.data.paybackMonth !== null
                        ? fmt(messages.format.paybackMain, {
                            months: item.data.paybackMonth.toFixed(1),
                          })
                        : item.data.projectedPaybackMonth
                          ? fmt(dt.projectedMonth, {
                              months: item.data.projectedPaybackMonth.toFixed(1),
                            })
                          : dt.unrecoverable}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {[
              {
                label: fmt(dt.stats.unitMarginLabel, { unit }),
                value: formatCurrencyExact(result.unitContributionMargin, currencyCode, locale),
                sub: fmt(dt.stats.unitMarginSub, {
                  pct: formatPercent(result.unitContributionMarginRate),
                }),
              },
              {
                label: dt.stats.grossMarginLabel,
                value: formatPercent(result.grossMarginRate),
                sub: fmt(dt.stats.grossMarginSub, { pct: formatPercent(result.netMarginRate) }),
              },
              {
                label: dt.stats.steadyProfitLabel,
                value: formatCurrency(result.monthlyProfitAtSteadyState, true, currencyCode, locale),
                sub: fmt(dt.stats.steadyProfitSub, {
                  amount: formatCurrency(result.monthlyRevenueAtSteadyState, true, currencyCode, locale),
                }),
              },
              {
                label: dt.stats.npvLabel,
                value: formatCurrency(result.npv, true, currencyCode, locale),
                sub: fmt(dt.stats.npvSub, { rate: input.annualDiscountRate }),
              },
              {
                label: dt.stats.irrLabel,
                value: result.irrAnnual !== null ? formatPercent(result.irrAnnual, true) : '—',
                sub: dt.stats.irrSub,
              },
              {
                label: dt.stats.costMarginLabel,
                value: formatPercent(result.roiOnTotalCost, true),
                sub: fmt(dt.stats.costMarginSub, {
                  amount: formatCurrency(result.totalCost, true, currencyCode, locale),
                }),
              },
            ].map((stat) => (
              <div key={stat.label} className="obsidian-cell rounded-2xl p-3">
                <div className="text-[11px] text-neutral-500 dark:text-white/50">{stat.label}</div>
                <div
                  dir="ltr"
                  className="num-tabular mt-1 inline-block text-[16px] font-bold text-neutral-950 dark:text-white"
                >
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[10.5px] text-neutral-400 dark:text-white/38">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>

          {result.saasMetrics && (
            <div className="obsidian-cell rounded-2xl p-3.5">
              <div className="mb-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
                {dt.saasTitle}
              </div>
              <div className="num-tabular grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-white/50">
                    {dt.ltvLabel}
                  </div>
                  <div dir="ltr" className="inline-block text-sm font-bold text-neutral-950 dark:text-white">
                    {formatCurrency(result.saasMetrics.ltv, true, currencyCode, locale)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-white/50">
                    {dt.ltvCacLabel}
                  </div>
                  <div
                    className={`text-sm font-bold ${
                      (result.saasMetrics.ltvToCac ?? 99) >= 3
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {result.saasMetrics.ltvToCac !== null
                      ? `${result.saasMetrics.ltvToCac.toFixed(1)}x`
                      : dt.infiniteZeroCac}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-white/50">
                    {dt.cacPaybackLabel}
                  </div>
                  <div className="text-sm font-bold text-neutral-950 dark:text-white">
                    {result.saasMetrics.cacPaybackMonths !== null
                      ? fmt(messages.format.paybackMain, {
                          months: result.saasMetrics.cacPaybackMonths.toFixed(1),
                        })
                      : '—'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500 dark:text-white/50">
                    {dt.endingMrrLabel}
                  </div>
                  <div className="whitespace-nowrap text-sm font-bold text-neutral-950 dark:text-white">
                    <span dir="ltr" className="inline-block">
                      {formatCurrency(result.saasMetrics.steadyStateMrr, true, currencyCode, locale)}
                    </span>{' '}
                    · {formatNumber(result.saasMetrics.endingActiveUsers, locale)}
                    {messages.common.peopleUnit}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: 逐月明细账本 */}
      {tab === 'ledger' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-neutral-500 dark:text-white/50">
              {dt.ledgerHint}
            </span>
            <div className="flex items-center gap-2">
              <GlassButton
                size="sm"
                icon={copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                iconPosition="start"
                onClick={copySummary}
              >
                {copied ? dt.copiedSummary : dt.copySummary}
              </GlassButton>
              <GlassButton
                size="sm"
                material="tinted"
                className="bg-sky-500 text-white"
                icon={<Download className="h-3.5 w-3.5" />}
                iconPosition="start"
                onClick={exportCsv}
              >
                {dt.exportCsv}
              </GlassButton>
            </div>
          </div>

          <div className="obsidian-cell max-h-72 overflow-auto rounded-2xl">
            <table className="num-tabular w-full border-collapse text-start text-xs">
              <thead className="sticky top-0 z-10 bg-[#f4f4f6] shadow-[0_1px_0_rgba(0,0,0,0.08)] dark:bg-[#111115] dark:shadow-[0_1px_0_rgba(255,255,255,0.08)]">
                <tr className="text-[11px] text-neutral-500 dark:text-white/55">
                  <th className="px-3 py-2.5 text-start font-semibold">{dt.colMonth}</th>
                  <th className="px-3 py-2.5 text-end font-semibold">
                    {fmt(dt.colUnits, { unit })}
                  </th>
                  <th className="px-3 py-2.5 text-end font-semibold">{dt.colNetRevenue}</th>
                  <th className="px-3 py-2.5 text-end font-semibold">{dt.colTotalOut}</th>
                  <th className="px-3 py-2.5 text-end font-semibold">{dt.colNetProfit}</th>
                  <th className="px-3 py-2.5 text-end font-semibold">{dt.colCumulativeCash}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                {result.monthly.map((row, idx) => {
                  const isPaybackRow =
                    idx > 0 &&
                    result.monthly[idx - 1].cumulativeCashFlow < 0 &&
                    row.cumulativeCashFlow >= 0
                  const totalOut =
                    row.directVariableCost +
                    row.platformFeeCost +
                    row.marketingCost +
                    row.fixedCost +
                    row.initialOutflow +
                    row.tax

                  return (
                    <tr
                      key={row.month}
                      className={
                        isPaybackRow
                          ? 'bg-emerald-500/12 font-semibold dark:bg-emerald-500/14'
                          : 'hover:bg-black/[0.025] dark:hover:bg-white/[0.03]'
                      }
                    >
                      <td className="px-3 py-2 text-neutral-950 dark:text-white">
                        {row.month === 0 ? dt.rowStartup : fmt(dt.rowMonth, { month: row.month })}
                        {isPaybackRow && (
                          <span className="ms-1.5 rounded-full bg-emerald-500 px-1.5 py-0.5 text-[9.5px] font-bold text-white dark:text-black">
                            {dt.paybackBadge}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-end text-neutral-500 dark:text-white/55">
                        {row.month === 0 ? '—' : formatNumber(row.activeUnits, locale)}
                      </td>
                      <td className="px-3 py-2 text-end text-neutral-950 dark:text-white">
                        <span dir="ltr" className="inline-block">
                          {formatCurrency(row.netRevenue, true, currencyCode, locale)}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-end text-neutral-500 dark:text-white/55">
                        <span dir="ltr" className="inline-block">
                          {formatCurrency(totalOut, true, currencyCode, locale)}
                        </span>
                      </td>
                      <td
                        className={`px-3 py-2 text-end font-medium ${
                          row.netProfit >= 0
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        <span dir="ltr" className="inline-block">
                          {row.netProfit > 0 ? '+' : ''}
                          {formatCurrency(row.netProfit, true, currencyCode, locale)}
                        </span>
                      </td>
                      <td
                        className={`px-3 py-2 text-end font-semibold ${
                          row.cumulativeCashFlow >= 0
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        <span dir="ltr" className="inline-block">
                          {row.cumulativeCashFlow > 0 ? '+' : ''}
                          {formatCurrency(row.cumulativeCashFlow, true, currencyCode, locale)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
