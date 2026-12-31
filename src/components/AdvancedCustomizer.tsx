import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { DEFAULT_CURRENCY, getCurrency } from '../data/currencies'
import { useI18n } from '../i18n/context'
import { GlassButton, GlassTabs } from './liquid-glass'
import { Switch } from './liquid-glass/controls/Switch'
import type {
  BusinessModelType,
  CustomItemCategory,
  CustomLineItem,
  RoiScenarioInput,
} from '../types/roi'

interface AdvancedCustomizerProps {
  input: RoiScenarioInput
  onChange: (patch: Partial<RoiScenarioInput>) => void
}

const CUSTOM_CATEGORY_STYLE: Record<CustomItemCategory, { sign: string; colorClass: string }> = {
  initial: { sign: '-', colorClass: 'text-rose-600 dark:text-rose-400' },
  fixed_monthly: { sign: '-', colorClass: 'text-amber-600 dark:text-amber-400' },
  variable_per_unit: { sign: '-', colorClass: 'text-orange-600 dark:text-orange-400' },
  revenue_percent: { sign: '-', colorClass: 'text-purple-600 dark:text-purple-400' },
  extra_revenue: { sign: '+', colorClass: 'text-emerald-600 dark:text-emerald-400' },
}

interface NumberCellProps {
  label: string
  value: number
  suffix?: string
  prefix?: string
  min?: number
  max?: number
  step?: number
  hint?: string
  onChange: (val: number) => void
}

function NumberCell({
  label,
  value,
  suffix,
  prefix,
  min = 0,
  max,
  step = 1,
  hint,
  onChange,
}: NumberCellProps) {
  return (
    <label className="obsidian-cell flex flex-col justify-between gap-1.5 rounded-2xl p-3 transition-colors hover:border-black/20 dark:hover:border-white/20">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-neutral-600 dark:text-white/60">{label}</span>
        {hint && (
          <span className="text-[10.5px] text-neutral-400 dark:text-white/35">{hint}</span>
        )}
      </div>
      <div className="flex items-center gap-1">
        {prefix && (
          <span className="text-xs font-medium text-neutral-500 dark:text-white/50">{prefix}</span>
        )}
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => {
            const parsed = Number(e.target.value)
            if (Number.isFinite(parsed)) {
              onChange(
                max !== undefined
                  ? Math.min(max, Math.max(min, parsed))
                  : Math.max(min, parsed),
              )
            }
          }}
          className="num-tabular w-full bg-transparent text-[15px] font-semibold text-neutral-950 outline-none dark:text-white"
        />
        {suffix && (
          <span className="shrink-0 text-xs font-medium text-neutral-500 dark:text-white/50">
            {suffix}
          </span>
        )}
      </div>
    </label>
  )
}

export function AdvancedCustomizer({ input, onChange }: AdvancedCustomizerProps) {
  const { messages, fmt } = useI18n()
  const adv = messages.advanced
  const cur = getCurrency(input.currencyCode ?? DEFAULT_CURRENCY)
  const localizedCurUnit = messages.currencies[cur.code]?.unitName ?? cur.unitName
  const unitLabel = input.labels.unitLabel || messages.common.defaultUnit

  const modelOptions: Array<{ value: BusinessModelType; label: string }> = [
    { value: 'transactional', label: adv.models.transactional },
    { value: 'subscription', label: adv.models.subscription },
    { value: 'traffic', label: adv.models.traffic },
  ]

  const customCategoryMeta = (cat: CustomItemCategory) => ({
    label: adv.customCategories[cat].label,
    unit: fmt(adv.customCategories[cat].unitTemplate, {
      currency: localizedCurUnit,
      unit: unitLabel,
    }),
    ...CUSTOM_CATEGORY_STYLE[cat],
  })

  const [newName, setNewName] = useState('')
  const [newCategory, setNewCategory] = useState<CustomItemCategory>('fixed_monthly')
  const [newAmount, setNewAmount] = useState('2000')
  const [newStartMonth, setNewStartMonth] = useState('1')

  const handleModelSwitch = (nextModel: BusinessModelType) => {
    const isSub = nextModel === 'subscription'
    onChange({
      businessModel: nextModel,
      monthlyChurnRate:
        isSub && input.monthlyChurnRate === 0
          ? 7
          : isSub
            ? input.monthlyChurnRate
            : 0,
      labels: {
        ...input.labels,
        priceLabel: isSub
          ? adv.subPriceLabel
          : fmt(adv.transPriceLabel, { unit: unitLabel }),
        volumeLabel: isSub
          ? fmt(adv.subVolumeLabel, { unit: unitLabel })
          : fmt(adv.transVolumeLabel, { unit: unitLabel }),
      },
    })
  }

  const updateCustomItem = (id: string, patch: Partial<CustomLineItem>) => {
    onChange({
      customItems: input.customItems.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      ),
    })
  }

  const removeCustomItem = (id: string) => {
    onChange({
      customItems: input.customItems.filter((item) => item.id !== id),
    })
  }

  const addCustomItem = () => {
    const trimmed = newName.trim()
    const amount = Number(newAmount)
    if (!trimmed || !Number.isFinite(amount) || amount < 0) return
    const startM =
      newCategory === 'initial'
        ? Math.max(0, Math.round(Number(newStartMonth) || 0))
        : Math.max(1, Math.round(Number(newStartMonth) || 1))

    const item: CustomLineItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      category: newCategory,
      amount,
      enabled: true,
      startMonth: startM,
    }
    onChange({ customItems: [...input.customItems, item] })
    setNewName('')
  }

  return (
    <div className="space-y-5 pt-2">
      {/* 1. 底层商业模式与自定义单位 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-white/55">
            {adv.sectionEngine}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-500 dark:text-white/50">
              {adv.unitLabelTitle}
            </span>
            <input
              type="text"
              value={input.labels.unitLabel}
              onChange={(e) =>
                onChange({
                  labels: {
                    ...input.labels,
                    unitLabel: e.target.value || messages.common.defaultUnit,
                  },
                })
              }
              maxLength={12}
              className="obsidian-cell w-24 rounded-xl px-2.5 py-1 text-center text-xs font-semibold text-neutral-950 outline-none focus:border-sky-400 dark:text-white"
            />
          </div>
        </div>
        <GlassTabs
          aria-label={adv.engineTabsAria}
          size="sm"
          value={input.businessModel}
          onValueChange={handleModelSwitch}
          options={modelOptions}
        />
      </div>

      {/* 2. 行业真实损耗与增长参数 */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-white/55">
          {adv.sectionFinance}
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          <NumberCell
            label={adv.fields.platformFeeRate.label}
            value={input.platformFeeRate}
            suffix="%"
            max={80}
            step={0.5}
            onChange={(v) => onChange({ platformFeeRate: v })}
          />
          <NumberCell
            label={adv.fields.refundRate.label}
            value={input.refundRate}
            suffix="%"
            max={80}
            step={0.5}
            onChange={(v) => onChange({ refundRate: v })}
          />
          <NumberCell
            label={adv.fields.marketingPercentOfRevenue.label}
            value={input.marketingPercentOfRevenue}
            suffix="%"
            max={80}
            step={1}
            hint={adv.fields.marketingPercentOfRevenue.hint}
            onChange={(v) => onChange({ marketingPercentOfRevenue: v })}
          />
          <NumberCell
            label={adv.fields.rampUpMonths.label}
            value={input.rampUpMonths}
            suffix={adv.fields.rampUpMonths.suffix}
            max={12}
            step={1}
            hint={adv.fields.rampUpMonths.hint}
            onChange={(v) => onChange({ rampUpMonths: Math.round(v) })}
          />
          <NumberCell
            label={adv.fields.rampStartRatio.label}
            value={Math.round(input.rampStartRatio * 100)}
            suffix="%"
            min={10}
            max={100}
            step={5}
            onChange={(v) => onChange({ rampStartRatio: v / 100 })}
          />
          <NumberCell
            label={adv.fields.monthlyGrowthRate.label}
            value={input.monthlyGrowthRate}
            suffix="%"
            min={-30}
            max={100}
            step={0.5}
            onChange={(v) => onChange({ monthlyGrowthRate: v })}
          />
          <NumberCell
            label={adv.fields.maxMonthlyCapacity.label}
            value={input.maxMonthlyCapacity}
            suffix={input.labels.unitLabel}
            step={50}
            hint={adv.fields.maxMonthlyCapacity.hint}
            onChange={(v) => onChange({ maxMonthlyCapacity: v })}
          />
          <NumberCell
            label={adv.fields.cac.label}
            value={input.cac}
            prefix={cur.symbol}
            step={5}
            onChange={(v) => onChange({ cac: v })}
          />
          <NumberCell
            label={adv.fields.effectiveTaxRate.label}
            value={input.effectiveTaxRate}
            suffix="%"
            max={45}
            step={0.5}
            hint={adv.fields.effectiveTaxRate.hint}
            onChange={(v) => onChange({ effectiveTaxRate: v })}
          />
          {input.businessModel === 'subscription' && (
            <>
              <NumberCell
                label={adv.fields.monthlyChurnRate.label}
                value={input.monthlyChurnRate}
                suffix="%"
                max={80}
                step={0.5}
                hint={adv.fields.monthlyChurnRate.hint}
                onChange={(v) => onChange({ monthlyChurnRate: v })}
              />
              <NumberCell
                label={adv.fields.initialSubscribers.label}
                value={input.initialSubscribers}
                suffix={input.labels.unitLabel}
                step={5}
                onChange={(v) => onChange({ initialSubscribers: v })}
              />
            </>
          )}
          <NumberCell
            label={adv.fields.annualDiscountRate.label}
            value={input.annualDiscountRate}
            suffix={adv.fields.annualDiscountRate.suffix}
            max={30}
            step={0.5}
            onChange={(v) => onChange({ annualDiscountRate: v })}
          />
        </div>
      </div>

      {/* 3. 高度自定义加减收支项 */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-white/55">
            {adv.sectionCustom}
          </span>
          <span className="text-[11px] text-neutral-400 dark:text-white/40">
            {fmt(adv.addedCount, { count: input.customItems.length })}
          </span>
        </div>

        {input.customItems.length > 0 && (
          <div className="space-y-2">
            {input.customItems.map((item) => {
              const meta = customCategoryMeta(item.category)
              return (
                <div
                  key={item.id}
                  className="obsidian-cell flex flex-wrap items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <Switch
                      checked={item.enabled}
                      label=""
                      size="sm"
                      color="#30D158"
                      onChange={(checked) => updateCustomItem(item.id, { enabled: checked })}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`truncate text-sm font-medium ${
                            item.enabled
                              ? 'text-neutral-950 dark:text-white'
                              : 'text-neutral-400 line-through dark:text-white/35'
                          }`}
                        >
                          {item.name}
                        </span>
                        <span className="shrink-0 rounded-full bg-black/[0.06] px-2 py-0.5 text-[10.5px] text-neutral-600 dark:bg-white/[0.08] dark:text-white/60">
                          {meta.label}
                          {item.startMonth && item.startMonth > 1
                            ? fmt(adv.startsAtMonth, { month: item.startMonth })
                            : ''}
                        </span>
                      </div>
                      {item.note && (
                        <p className="truncate text-[11px] text-neutral-400 dark:text-white/40">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-xl border border-black/[0.1] bg-white px-2 py-1 dark:border-white/[0.1] dark:bg-black/50">
                      <span className={`mr-1 text-xs font-semibold ${meta.colorClass}`}>
                        {meta.sign}
                      </span>
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.amount}
                        onChange={(e) => {
                          const v = Number(e.target.value)
                          if (Number.isFinite(v) && v >= 0) {
                            updateCustomItem(item.id, { amount: v })
                          }
                        }}
                        className="num-tabular w-18 bg-transparent text-right text-sm font-semibold text-neutral-950 outline-none dark:text-white"
                      />
                      <span className="ml-1 text-[11px] text-neutral-500 dark:text-white/50">
                        {meta.unit}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCustomItem(item.id)}
                      aria-label={adv.deleteItemAria}
                      className="rounded-lg p-1.5 text-neutral-400 transition-colors hover:bg-rose-500/15 hover:text-rose-500 dark:text-white/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* 新增条目表单 */}
        <div className="obsidian-cell space-y-2.5 rounded-2xl p-3.5">
          <input
            type="text"
            placeholder={adv.newItemPlaceholder}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="w-full rounded-xl border border-black/[0.1] bg-white px-3 py-2 text-xs text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-sky-500 dark:border-white/[0.1] dark:bg-black/60 dark:text-white dark:placeholder:text-white/35 dark:focus:border-sky-400"
          />
          <div className="grid grid-cols-12 gap-2">
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as CustomItemCategory)}
              className="col-span-5 rounded-xl border border-black/[0.1] bg-white px-2.5 py-2 text-xs text-neutral-950 outline-none focus:border-sky-500 dark:border-white/[0.1] dark:bg-[#0e0e12] dark:text-white dark:focus:border-sky-400"
            >
              {(Object.keys(CUSTOM_CATEGORY_STYLE) as CustomItemCategory[]).map((k) => (
                <option key={k} value={k}>
                  {adv.customCategories[k].label}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={0}
              placeholder={adv.amountPlaceholder}
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              className="num-tabular col-span-4 rounded-xl border border-black/[0.1] bg-white px-3 py-2 text-xs font-medium text-neutral-950 outline-none focus:border-sky-500 dark:border-white/[0.1] dark:bg-black/60 dark:text-white dark:focus:border-sky-400"
            />
            <input
              type="number"
              min={0}
              max={input.horizonMonths}
              placeholder={adv.startMonthPlaceholder}
              title={adv.startMonthTitle}
              value={newStartMonth}
              onChange={(e) => setNewStartMonth(e.target.value)}
              className="num-tabular col-span-3 rounded-xl border border-black/[0.1] bg-white px-2.5 py-2 text-center text-xs text-neutral-950 outline-none focus:border-sky-500 dark:border-white/[0.1] dark:bg-black/60 dark:text-white dark:focus:border-sky-400"
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-neutral-400 dark:text-white/40">
              {adv.startMonthHint}
            </span>
            <GlassButton
              size="sm"
              material="tinted"
              icon={<Plus className="h-3.5 w-3.5" />}
              iconPosition="start"
              disabled={!newName.trim()}
              onClick={addCustomItem}
              className="bg-sky-500 text-white"
            >
              {adv.addItemBtn}
            </GlassButton>
          </div>
        </div>
      </div>
    </div>
  )
}
