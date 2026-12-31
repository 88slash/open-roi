import { useState } from 'react'
import { useI18n } from '../i18n/context'
import { computeAdaptiveStep, computeStableSliderMax, formatNumber } from '../utils/format'
import { RangeSlider } from './liquid-glass/controls/RangeSlider'

const MAX_MANUAL_INPUT = 50_000_000_000

interface MetricSliderControlProps {
  label: string
  hint: string
  value: number
  min: number
  max: number
  step: number
  prefix?: string
  suffix?: string
  subValueText?: string
  tint?: string
  onChange: (value: number) => void
}

export function MetricSliderControl({
  label,
  hint,
  value,
  min,
  max,
  step,
  prefix = '',
  suffix = '',
  subValueText,
  tint = '#0A84FF',
  onChange,
}: MetricSliderControlProps) {
  const { locale, meta, messages } = useI18n()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(String(value))

  // 记录仅在“手动提交大数”或“切换模板”时更新的稳定滑块上限，拖动过程绝不动态拉高
  const [customCap, setCustomCap] = useState<{ baseMax: number; cap: number } | null>(null)

  const committedCap =
    customCap && customCap.baseMax === max
      ? customCap.cap
      : value > max
        ? computeStableSliderMax(max, value)
        : max

  const effectiveMax = Math.max(max, committedCap)
  const effectiveMin = Math.min(min, value)
  const effectiveStep = computeAdaptiveStep(step, effectiveMax)

  const commitDraft = () => {
    setEditing(false)
    const parsed = Number(draft.replace(/,/g, '').trim())
    if (Number.isFinite(parsed) && parsed >= 0) {
      const clamped = Math.min(MAX_MANUAL_INPUT, parsed)
      if (clamped > max) {
        setCustomCap({ baseMax: max, cap: computeStableSliderMax(max, clamped) })
      } else {
        setCustomCap(null)
      }
      onChange(clamped)
    } else {
      setDraft(String(value))
    }
  }

  const displayNumber =
    value >= 100_000_000
      ? formatNumber(value, locale)
      : value >= 1000
        ? Math.round(value).toLocaleString(meta.intlLocale)
        : Number.isInteger(value)
          ? String(value)
          : Number(value.toFixed(1)).toString()

  return (
    <div className="group rounded-2xl px-3.5 py-3 transition-colors duration-150 hover:bg-black/[0.025] dark:hover:bg-white/[0.025]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5">
        <div className="shrink-0 whitespace-nowrap">
          <div className="text-[14px] font-medium tracking-tight text-neutral-900 dark:text-white/92">
            {label}
          </div>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {subValueText && !editing && (
            <span className="hidden max-w-[150px] truncate text-[11px] font-medium text-neutral-400 dark:text-white/40 sm:inline">
              {subValueText}
            </span>
          )}
          {editing ? (
            <div className="flex items-center rounded-xl border border-sky-500/60 bg-white px-2.5 py-1 shadow-xs dark:border-sky-400/60 dark:bg-white/[0.09]">
              {prefix && (
                <span className="mr-0.5 text-xs font-medium text-neutral-500 dark:text-white/55">
                  {prefix}
                </span>
              )}
              <input
                type="number"
                autoFocus
                min={0}
                max={MAX_MANUAL_INPUT}
                step="any"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={commitDraft}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitDraft()
                  if (e.key === 'Escape') {
                    setDraft(String(value))
                    setEditing(false)
                  }
                }}
                aria-label={label}
                className="num-tabular w-28 bg-transparent text-right text-[15px] font-semibold text-neutral-950 outline-none dark:text-white"
              />
              {suffix && (
                <span className="ml-1 text-xs font-medium text-neutral-500 dark:text-white/55">
                  {suffix}
                </span>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraft(String(value))
                setEditing(true)
              }}
              title={messages.metricSlider.clickToEditTitle}
              dir="ltr"
              className="num-tabular max-w-[200px] cursor-text truncate rounded-xl border border-black/[0.09] bg-white px-2.5 py-1 text-[15px] font-semibold tracking-tight text-neutral-950 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-black/25 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-white dark:shadow-none dark:hover:border-white/25 dark:hover:bg-white/[0.09]"
            >
              {prefix}
              {displayNumber}
              {suffix && (
                <span className="ml-0.5 text-xs font-normal text-neutral-400 dark:text-white/50">
                  {suffix}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      <div className="mt-2 px-0.5" dir="ltr">
        <RangeSlider
          value={value}
          min={effectiveMin}
          max={effectiveMax}
          step={effectiveStep}
          label=""
          showValue={false}
          color={tint}
          size="sm"
          lensScale={0.85}
          onChange={(next) => {
            if (effectiveMax > max && (!customCap || customCap.baseMax !== max)) {
              setCustomCap({ baseMax: max, cap: effectiveMax })
            }
            const clamped = Math.min(effectiveMax, Math.max(effectiveMin, next))
            const snapped =
              effectiveStep >= 1
                ? Math.round(clamped / effectiveStep) * effectiveStep
                : Number(clamped.toFixed(1))
            onChange(Math.max(0, snapped))
          }}
        />
      </div>

      <div className="mt-1 flex items-center justify-between gap-2 text-[11.5px] leading-relaxed text-neutral-500 dark:text-white/45">
        <span className="truncate" title={hint}>
          {hint}
        </span>
        {subValueText && (
          <span className="shrink-0 text-[11px] font-medium text-neutral-400 dark:text-white/40 sm:hidden">
            {subValueText}
          </span>
        )}
      </div>
    </div>
  )
}
