import { useMemo, useState } from 'react'
import { DEFAULT_CURRENCY, getCurrency, type CurrencyCode } from '../data/currencies'
import { useI18n } from '../i18n/context'
import { GlassTabs } from './liquid-glass'
import type { MonthlyCashflowPoint } from '../types/roi'
import { formatCurrency } from '../utils/format'

interface CashflowChartProps {
  monthly: MonthlyCashflowPoint[]
  paybackMonth: number | null
  horizonMonths: number
  currencyCode?: CurrencyCode
}

export function CashflowChart({
  monthly,
  paybackMonth,
  horizonMonths,
  currencyCode = DEFAULT_CURRENCY,
}: CashflowChartProps) {
  const { locale, messages, fmt } = useI18n()
  const cur = getCurrency(currencyCode)
  const [chartMode, setChartMode] = useState<'curve' | 'bars'>('curve')
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const width = 680
  const height = 246
  const pad = { top: 22, right: 20, bottom: 32, left: 64 }
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom

  const cumGeometry = useMemo(() => {
    const values = monthly.map((p) => p.cumulativeCashFlow)
    const rawMin = Math.min(0, ...values)
    const rawMax = Math.max(0, ...values)
    const span = Math.max(1_000, rawMax - rawMin)
    const minVal = rawMin - span * 0.1
    const maxVal = rawMax + span * 0.12
    const range = maxVal - minVal || 1

    const xOf = (monthIdx: number) =>
      pad.left + (monthIdx / Math.max(1, monthly.length - 1)) * innerW
    const yOf = (val: number) => pad.top + ((maxVal - val) / range) * innerH
    const zeroY = yOf(0)

    const points = monthly.map((pt, i) => ({
      x: xOf(i),
      y: yOf(pt.cumulativeCashFlow),
      data: pt,
    }))

    let linePath = ''
    if (points.length > 0) {
      linePath = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`
      for (let i = 0; i < points.length - 1; i += 1) {
        const p0 = points[Math.max(0, i - 1)]
        const p1 = points[i]
        const p2 = points[i + 1]
        const p3 = points[Math.min(points.length - 1, i + 2)]
        const cp1x = p1.x + (p2.x - p0.x) / 6
        const cp1y = p1.y + (p2.y - p0.y) / 6
        const cp2x = p2.x - (p3.x - p1.x) / 6
        const cp2y = p2.y - (p3.y - p1.y) / 6
        linePath += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
      }
    }

    const areaPath =
      points.length > 0
        ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${zeroY.toFixed(1)} L ${points[0].x.toFixed(1)} ${zeroY.toFixed(1)} Z`
        : ''

    const ticks = [0, 0.33, 0.67, 1].map((t) => {
      const val = minVal + (1 - t) * range
      return { y: pad.top + t * innerH, val }
    })

    const paybackX =
      paybackMonth !== null && paybackMonth <= horizonMonths
        ? xOf(paybackMonth)
        : null

    return { points, linePath, areaPath, zeroY, ticks, paybackX }
  }, [monthly, paybackMonth, horizonMonths, innerW, innerH, pad.left, pad.top])

  const barGeometry = useMemo(() => {
    const ops = monthly.slice(1)
    const maxVal = Math.max(
      1_000,
      ...ops.map((p) =>
        Math.max(
          p.netRevenue,
          p.directVariableCost + p.platformFeeCost + p.marketingCost + p.fixedCost + p.tax,
        ),
      ),
    )
    const paddedMax = maxVal * 1.12
    const yOf = (val: number) => pad.top + ((paddedMax - val) / paddedMax) * innerH
    const slotW = innerW / Math.max(1, ops.length)
    const barW = Math.max(3, Math.min(14, slotW * 0.34))

    const items = ops.map((p, idx) => {
      const cx = pad.left + idx * slotW + slotW / 2
      const totalExp =
        p.directVariableCost + p.platformFeeCost + p.marketingCost + p.fixedCost + p.tax
      return {
        monthIndex: p.month,
        cx,
        revH: pad.top + innerH - yOf(p.netRevenue),
        revY: yOf(p.netRevenue),
        costH: pad.top + innerH - yOf(totalExp),
        costY: yOf(totalExp),
        data: p,
      }
    })

    const ticks = [0, 0.5, 1].map((t) => ({
      y: pad.top + t * innerH,
      val: (1 - t) * paddedMax,
    }))

    return { items, barW, ticks }
  }, [monthly, innerW, innerH, pad.left, pad.top])

  const activePoint =
    hoverIndex !== null && monthly[hoverIndex]
      ? monthly[hoverIndex]
      : monthly[monthly.length - 1]

  const xTicks = useMemo(() => {
    const step = horizonMonths <= 12 ? 2 : horizonMonths <= 24 ? 4 : 6
    const result: number[] = [0]
    for (let m = step; m <= horizonMonths; m += step) {
      result.push(m)
    }
    if (result[result.length - 1] !== horizonMonths) {
      result.push(horizonMonths)
    }
    return result
  }, [horizonMonths])

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight text-neutral-950 dark:text-white">
            {chartMode === 'curve' ? messages.chart.curveTitle : messages.chart.barsTitle}
          </h3>
          <p className="text-xs text-neutral-500 dark:text-white/50">
            {chartMode === 'curve'
              ? fmt(messages.chart.curveSubtitle, { symbol: cur.symbol })
              : messages.chart.barsSubtitle}
          </p>
        </div>

        <GlassTabs
          aria-label={messages.chart.tabAria}
          size="sm"
          value={chartMode}
          onValueChange={setChartMode}
          options={[
            { value: 'curve', label: messages.chart.tabCurve },
            { value: 'bars', label: messages.chart.tabBars },
          ]}
        />
      </div>

      {/* 悬停实时信息条 */}
      <div className="obsidian-cell flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3.5 py-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-sky-500/12 px-2 py-0.5 font-semibold text-sky-700 dark:bg-sky-500/18 dark:text-sky-300">
            {activePoint.month === 0
              ? messages.chart.startupM0
              : fmt(messages.chart.monthLabel, { month: activePoint.month })}
          </span>
          <span className="text-neutral-500 dark:text-white/45">
            {hoverIndex === null ? messages.chart.endStateHint : messages.chart.hoverHint}
          </span>
        </div>

        <div className="num-tabular flex flex-wrap items-center gap-4 font-medium">
          <span className="text-neutral-500 dark:text-white/55">
            {messages.chart.netRevenue}{' '}
            <strong dir="ltr" className="inline-block text-neutral-950 dark:text-white">
              {formatCurrency(activePoint.netRevenue, true, currencyCode, locale)}
            </strong>
          </span>
          <span className="text-neutral-500 dark:text-white/55">
            {messages.chart.monthProfit}{' '}
            <strong
              dir="ltr"
              className={`inline-block ${
                activePoint.netProfit >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {activePoint.netProfit > 0 ? '+' : ''}
              {formatCurrency(activePoint.netProfit, true, currencyCode, locale)}
            </strong>
          </span>
          <span className="text-neutral-500 dark:text-white/55">
            {messages.chart.cumulativeCashflow}{' '}
            <strong
              dir="ltr"
              className={`inline-block ${
                activePoint.cumulativeCashFlow >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {activePoint.cumulativeCashFlow > 0 ? '+' : ''}
              {formatCurrency(activePoint.cumulativeCashFlow, true, currencyCode, locale)}
            </strong>
          </span>
        </div>
      </div>

      {/* 主 SVG 画布（currentColor 自动跟随亮暗主题） */}
      <div dir="ltr" className="relative w-full text-neutral-950 select-none dark:text-white">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full overflow-visible"
          onMouseLeave={() => setHoverIndex(null)}
        >
          <defs>
            <linearGradient id="roiProfitFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="roiLossFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="roiLineStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="55%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <clipPath id="clipAboveZero">
              <rect
                x={pad.left}
                y={pad.top - 10}
                width={innerW}
                height={Math.max(0, cumGeometry.zeroY - (pad.top - 10))}
              />
            </clipPath>
            <clipPath id="clipBelowZero">
              <rect
                x={pad.left}
                y={cumGeometry.zeroY}
                width={innerW}
                height={Math.max(0, pad.top + innerH - cumGeometry.zeroY + 10)}
              />
            </clipPath>
          </defs>

          {chartMode === 'curve' ? (
            <>
              {cumGeometry.ticks.map((tick, idx) => (
                <g key={idx}>
                  <line
                    x1={pad.left}
                    x2={width - pad.right}
                    y1={tick.y}
                    y2={tick.y}
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={pad.left - 10}
                    y={tick.y + 4}
                    textAnchor="end"
                    className="num-tabular fill-neutral-400 text-[10.5px] dark:fill-white/40"
                  >
                    {formatCurrency(tick.val, true, currencyCode, locale)}
                  </text>
                </g>
              ))}

              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={cumGeometry.zeroY}
                y2={cumGeometry.zeroY}
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1.2"
                strokeDasharray="5 4"
              />
              <text
                x={width - pad.right}
                y={cumGeometry.zeroY - 6}
                textAnchor="end"
                className="fill-neutral-500 text-[10px] font-medium dark:fill-white/55"
              >
                {fmt(messages.chart.breakevenLine, { symbol: cur.symbol })}
              </text>

              <path
                d={cumGeometry.areaPath}
                fill="url(#roiProfitFill)"
                clipPath="url(#clipAboveZero)"
              />
              <path
                d={cumGeometry.areaPath}
                fill="url(#roiLossFill)"
                clipPath="url(#clipBelowZero)"
              />

              <path
                d={cumGeometry.linePath}
                fill="none"
                stroke="url(#roiLineStroke)"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {cumGeometry.paybackX !== null && (
                <g>
                  <line
                    x1={cumGeometry.paybackX}
                    x2={cumGeometry.paybackX}
                    y1={pad.top}
                    y2={pad.top + innerH}
                    stroke="#10b981"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={cumGeometry.paybackX}
                    cy={cumGeometry.zeroY}
                    r="8"
                    fill="#10b981"
                    fillOpacity="0.22"
                  />
                  <circle
                    cx={cumGeometry.paybackX}
                    cy={cumGeometry.zeroY}
                    r="4"
                    fill="#10b981"
                    stroke="var(--app-panel)"
                    strokeWidth="1.8"
                  />
                  <g
                    transform={`translate(${Math.min(width - 135, Math.max(pad.left + 8, cumGeometry.paybackX - 58))}, ${Math.max(4, pad.top - 16)})`}
                  >
                    <rect x="0" y="0" width="124" height="20" rx="10" fill="#10b981" />
                    <text
                      x="62"
                      y="13.5"
                      textAnchor="middle"
                      className="num-tabular fill-white text-[10px] font-bold dark:fill-black"
                    >
                      {fmt(messages.chart.paybackMarker, {
                        months: paybackMonth?.toFixed(1) ?? '',
                      })}
                    </text>
                  </g>
                </g>
              )}

              {hoverIndex !== null && cumGeometry.points[hoverIndex] && (
                <g>
                  <line
                    x1={cumGeometry.points[hoverIndex].x}
                    x2={cumGeometry.points[hoverIndex].x}
                    y1={pad.top}
                    y2={pad.top + innerH}
                    stroke="#0ea5e9"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={cumGeometry.points[hoverIndex].x}
                    cy={cumGeometry.points[hoverIndex].y}
                    r="4.8"
                    fill="#0ea5e9"
                    stroke="var(--app-panel)"
                    strokeWidth="1.8"
                  />
                </g>
              )}

              {xTicks.map((m) => {
                const x = pad.left + (m / Math.max(1, horizonMonths)) * innerW
                return (
                  <text
                    key={m}
                    x={x}
                    y={height - 8}
                    textAnchor="middle"
                    className="num-tabular fill-neutral-400 text-[10.5px] dark:fill-white/40"
                  >
                    {m === 0 ? messages.chart.tickStartup : `${messages.common.monthShort}${m}`}
                  </text>
                )
              })}

              {cumGeometry.points.map((pt, idx) => {
                const slotW = innerW / Math.max(1, cumGeometry.points.length - 1)
                return (
                  <rect
                    key={pt.data.month}
                    x={pt.x - slotW / 2}
                    y={pad.top}
                    width={slotW}
                    height={innerH}
                    fill="transparent"
                    className="cursor-crosshair"
                    onMouseEnter={() => setHoverIndex(idx)}
                  />
                )
              })}
            </>
          ) : (
            <>
              {barGeometry.ticks.map((tick, idx) => (
                <g key={idx}>
                  <line
                    x1={pad.left}
                    x2={width - pad.right}
                    y1={tick.y}
                    y2={tick.y}
                    stroke="currentColor"
                    strokeOpacity="0.08"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={pad.left - 10}
                    y={tick.y + 4}
                    textAnchor="end"
                    className="num-tabular fill-neutral-400 text-[10.5px] dark:fill-white/40"
                  >
                    {formatCurrency(tick.val, true, currencyCode, locale)}
                  </text>
                </g>
              ))}

              {barGeometry.items.map((item) => {
                const isHovered = hoverIndex === item.monthIndex
                return (
                  <g
                    key={item.monthIndex}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverIndex(item.monthIndex)}
                  >
                    {isHovered && (
                      <rect
                        x={item.cx - barGeometry.barW - 4}
                        y={pad.top}
                        width={barGeometry.barW * 2 + 8}
                        height={innerH}
                        rx="6"
                        fill="currentColor"
                        fillOpacity="0.06"
                      />
                    )}
                    <rect
                      x={item.cx - barGeometry.barW - 1}
                      y={item.revY}
                      width={barGeometry.barW}
                      height={Math.max(1, item.revH)}
                      rx="3"
                      fill="#0ea5e9"
                      fillOpacity={isHovered ? 1 : 0.8}
                    />
                    <rect
                      x={item.cx + 1}
                      y={item.costY}
                      width={barGeometry.barW}
                      height={Math.max(1, item.costH)}
                      rx="3"
                      fill="#f59e0b"
                      fillOpacity={isHovered ? 0.96 : 0.72}
                    />
                    {(item.monthIndex === 1 ||
                      item.monthIndex === horizonMonths ||
                      item.monthIndex % (horizonMonths <= 12 ? 2 : 4) === 0) && (
                      <text
                        x={item.cx}
                        y={height - 8}
                        textAnchor="middle"
                        className="num-tabular fill-neutral-400 text-[10.5px] dark:fill-white/40"
                      >
                        M{item.monthIndex}
                      </text>
                    )}
                  </g>
                )
              })}
            </>
          )}
        </svg>
      </div>
    </div>
  )
}
