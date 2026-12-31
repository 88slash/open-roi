import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  BookmarkPlus,
  Check,
  ChevronDown,
  ChevronUp,
  Columns3,
  Globe,
  LayoutGrid,
  Lightbulb,
  Moon,
  RotateCcw,
  Save,
  SlidersHorizontal,
  Sun,
} from 'lucide-react'
import type { ThemeMode, ThemeToggleHandler } from '../App'
import { AdvancedCustomizer } from './AdvancedCustomizer'
import { BrandLogo } from './BrandLogo'
import { CashflowChart } from './CashflowChart'
import { DecisionTabs } from './DecisionTabs'
import { DynamicIcon } from './DynamicIcon'
import { GitHubStarButton } from './GitHubStarButton'
import { LanguageSwitcher } from './LanguageSwitcher'
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassTabs,
} from './liquid-glass'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from './liquid-glass/glass-dropdown-menu'
import { MetricSliderControl } from './MetricSliderControl'
import { PlanCompareModal } from './PlanCompareModal'
import { TemplateLibraryModal } from './TemplateLibraryModal'
import {
  CURRENCIES,
  DEFAULT_CURRENCY,
  convertScenarioCurrency,
  getCurrency,
  type CurrencyCode,
} from '../data/currencies'
import {
  BUILTIN_TEMPLATES,
  DEFAULT_TEMPLATE_ID,
  getTemplateById,
} from '../data/templates'
import { calculateRoi } from '../engine/roiEngine'
import {
  getCachedBundle,
  localizeTemplate,
  relocalizeScenarioInput,
  type LocaleCode,
  type TemplateDictionary,
} from '../i18n'
import { useI18n } from '../i18n/context'
import type { IndustryTemplate, RoiScenarioInput, SavedPlan, VerdictLevel } from '../types/roi'
import { formatCurrency, formatNumber, formatPayback, formatPercent } from '../utils/format'

const STORAGE_PLANS_KEY = 'glass-roi-saved-plans-v1'
const STORAGE_USER_TEMPLATES_KEY = 'glass-roi-user-templates-v1'
const STORAGE_CURRENCY_KEY = 'glass-roi-currency-v1'

const QUICK_TEMPLATE_KEYS = [
  { id: 'community-coffee', key: 'coffee' },
  { id: 'ai-wrapper-saas', key: 'aiSaas' },
  { id: 'douyin-live-ecom', key: 'douyin' },
  { id: 'nail-lash-studio', key: 'nail' },
  { id: 'weekend-market-stall', key: 'stall' },
  { id: 'blank-custom', key: 'blank' },
] as const

const VERDICT_STYLE: Record<
  VerdictLevel,
  { badgeBg: string; accentText: string }
> = {
  excellent: {
    badgeBg:
      'bg-emerald-500/12 text-emerald-700 border border-emerald-500/25 dark:bg-emerald-500/18 dark:text-emerald-300 dark:border-emerald-400/25',
    accentText: 'text-emerald-600 dark:text-emerald-400',
  },
  healthy: {
    badgeBg:
      'bg-sky-500/12 text-sky-700 border border-sky-500/25 dark:bg-sky-500/18 dark:text-sky-300 dark:border-sky-400/25',
    accentText: 'text-sky-600 dark:text-sky-400',
  },
  caution: {
    badgeBg:
      'bg-amber-500/14 text-amber-800 border border-amber-500/30 dark:bg-amber-500/18 dark:text-amber-300 dark:border-amber-400/25',
    accentText: 'text-amber-600 dark:text-amber-400',
  },
  danger: {
    badgeBg:
      'bg-rose-500/12 text-rose-700 border border-rose-500/25 dark:bg-rose-500/18 dark:text-rose-300 dark:border-rose-400/25',
    accentText: 'text-rose-600 dark:text-rose-400',
  },
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function cloneScenario(tpl: IndustryTemplate): RoiScenarioInput {
  return {
    ...tpl,
    labels: { ...tpl.labels },
    ranges: {
      initialInvestment: { ...tpl.ranges.initialInvestment },
      monthlyFixedCost: { ...tpl.ranges.monthlyFixedCost },
      unitPrice: { ...tpl.ranges.unitPrice },
      unitVariableCost: { ...tpl.ranges.unitVariableCost },
      monthlyVolume: { ...tpl.ranges.monthlyVolume },
    },
    customItems: tpl.customItems.map((i) => ({ ...i })),
  }
}

interface CalculatorWorkspaceProps {
  theme: ThemeMode
  onToggleTheme: ThemeToggleHandler
  initialTemplateId?: string
  initialCurrency?: CurrencyCode
  onBackToLanding: () => void
}

export function CalculatorWorkspace({
  theme,
  onToggleTheme,
  initialTemplateId,
  initialCurrency,
  onBackToLanding,
}: CalculatorWorkspaceProps) {
  const { locale, meta, messages, templates: tplDict, fmt } = useI18n()
  const ws = messages.workspace

  const resolvedInitCurrency =
    initialCurrency ?? loadJson<CurrencyCode>(STORAGE_CURRENCY_KEY, DEFAULT_CURRENCY)
  const resolvedInitTemplate = initialTemplateId ?? DEFAULT_TEMPLATE_ID

  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>(resolvedInitCurrency)
  const [keepRawOnSwitch, setKeepRawOnSwitch] = useState(false)
  const [userTemplates, setUserTemplates] = useState<IndustryTemplate[]>(() =>
    loadJson<IndustryTemplate[]>(STORAGE_USER_TEMPLATES_KEY, []),
  )
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>(() =>
    loadJson<SavedPlan[]>(STORAGE_PLANS_KEY, []),
  )

  const allTemplates = useMemo(
    () => [
      ...userTemplates,
      ...BUILTIN_TEMPLATES.map((t) => localizeTemplate(t, locale, tplDict)),
    ],
    [userTemplates, locale, tplDict],
  )

  const [activeTemplateId, setActiveTemplateId] = useState(resolvedInitTemplate)
  const [input, setInput] = useState<RoiScenarioInput>(() =>
    convertScenarioCurrency(
      cloneScenario(
        localizeTemplate(getTemplateById(resolvedInitTemplate), locale, tplDict),
      ),
      resolvedInitCurrency,
    ),
  )

  // Keep built-in text labels in sync when locale switches without resetting numeric edits
  const prevLocaleRef = useRef<{ locale: LocaleCode; dict: TemplateDictionary }>({
    locale,
    dict: tplDict,
  })
  useEffect(() => {
    const prev = prevLocaleRef.current
    if (prev.locale === locale) return
    const rawTpl = getTemplateById(activeTemplateId, userTemplates)
    if (!rawTpl.isUserCustom) {
      const prevDict = prev.dict ?? getCachedBundle(prev.locale).templates
      setInput((curr) =>
        relocalizeScenarioInput(
          curr,
          rawTpl,
          prev.locale,
          locale,
          prevDict,
          tplDict,
          messages,
        ),
      )
    }
    prevLocaleRef.current = { locale, dict: tplDict }
  }, [locale, tplDict, messages, activeTemplateId, userTemplates])

  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [libraryOpen, setLibraryOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURRENCY_KEY, JSON.stringify(currencyCode))
    } catch {
      // ignore
    }
  }, [currencyCode])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLANS_KEY, JSON.stringify(savedPlans))
    } catch {
      // ignore
    }
  }, [savedPlans])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_USER_TEMPLATES_KEY, JSON.stringify(userTemplates))
    } catch {
      // ignore
    }
  }, [userTemplates])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev))
    }, 2200)
  }

  const activeTemplate = useMemo(
    () =>
      localizeTemplate(
        getTemplateById(activeTemplateId, userTemplates),
        locale,
        tplDict,
      ),
    [activeTemplateId, userTemplates, locale, tplDict],
  )

  const result = useMemo(() => calculateRoi(input, locale), [input, locale])

  const patchInput = (patch: Partial<RoiScenarioInput>) => {
    setInput((prev) => ({ ...prev, ...patch }))
  }

  const selectTemplate = (tpl: IndustryTemplate) => {
    setActiveTemplateId(tpl.id)
    setInput(convertScenarioCurrency(cloneScenario(tpl), currencyCode))
  }

  const handleCurrencyChange = (nextCode: CurrencyCode) => {
    if (nextCode === currencyCode) return
    const nextInfo = getCurrency(nextCode)
    const localizedName = messages.currencies[nextCode]?.name ?? nextInfo.name
    setCurrencyCode(nextCode)
    setInput((prev) => convertScenarioCurrency(prev, nextCode, keepRawOnSwitch))
    showToast(
      fmt(
        keepRawOnSwitch ? ws.toastCurrencyKeepRaw : ws.toastCurrencyConverted,
        { name: localizedName, code: nextInfo.code },
      ),
    )
  }

  const handleReset = () => {
    setInput(convertScenarioCurrency(cloneScenario(activeTemplate), currencyCode))
    showToast(fmt(ws.toastReset, { name: activeTemplate.name }))
  }

  const handleAddToCompare = () => {
    const plan: SavedPlan = {
      id: `plan-${Date.now()}`,
      savedAt: Date.now(),
      title: `${input.name} #${savedPlans.length + 1}`,
      input: cloneScenario({ ...activeTemplate, ...input }),
    }
    setSavedPlans((prev) => [plan, ...prev].slice(0, 12))
    showToast(ws.toastAddedCompare)
  }

  const handleSaveAsTemplate = () => {
    const customId = `user-tpl-${Date.now()}`
    const newTpl: IndustryTemplate = {
      ...activeTemplate,
      ...input,
      id: customId,
      name: `${input.name}${ws.customSavedSuffix}`,
      isUserCustom: true,
      typicalPaybackHint:
        result.paybackMonth !== null
          ? fmt(ws.customTemplatePayback, { months: result.paybackMonth.toFixed(1) })
          : ws.customTemplateHint,
    }
    setUserTemplates((prev) => [newTpl, ...prev])
    setActiveTemplateId(customId)
    showToast(ws.toastSavedTemplate)
  }

  const paybackDisplay = formatPayback(
    result.paybackMonth,
    result.projectedPaybackMonth,
    input.horizonMonths,
    locale,
  )

  const activeCurrency = getCurrency(input.currencyCode ?? currencyCode)
  const activeCurrencyCode = activeCurrency.code
  const verdictStyle = VERDICT_STYLE[result.verdict.level]
  const unit = input.labels.unitLabel || messages.common.defaultUnit

  const volumeSubText =
    input.businessModel === 'subscription'
      ? fmt(ws.sliderRetention, { pct: Math.round(100 - input.monthlyChurnRate) })
      : fmt(ws.sliderDailyApprox, {
          value: formatNumber(input.monthlyVolume / 30, locale),
          unit,
        })

  const horizonOptions = useMemo(
    () => [
      { value: '6', label: ws.horizonOptions.m6 },
      { value: '12', label: ws.horizonOptions.m12 },
      { value: '24', label: ws.horizonOptions.m24 },
      { value: '36', label: ws.horizonOptions.m36 },
    ],
    [ws.horizonOptions],
  )

  const quickTemplates = useMemo(
    () =>
      QUICK_TEMPLATE_KEYS.map((item) => ({
        template: localizeTemplate(
          getTemplateById(item.id, userTemplates),
          locale,
          tplDict,
        ),
        shortLabel: ws.quickLabels[item.key],
      })),
    [userTemplates, locale, tplDict, ws.quickLabels],
  )

  const enabledCustomCount = input.customItems.filter((i) => i.enabled).length

  return (
    <div className="obsidian-grid relative min-h-screen bg-white pb-16 text-neutral-950 dark:bg-black dark:text-white">
      {/* 顶部悬浮反馈 Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <GlassCard surface="frosted" className="rounded-full px-4 py-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-950 dark:text-white">
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{toast}</span>
            </div>
          </GlassCard>
        </div>
      )}

      <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
        {/* ================= 顶部极简导航栏 ================= */}
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToLanding}
              title={ws.backToLandingTitle}
              className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-black/[0.09] bg-black/[0.025] px-3.5 py-2 transition-colors hover:border-black/25 hover:bg-black/[0.05] dark:border-white/[0.1] dark:bg-white/[0.04] dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-neutral-950 dark:text-white/50 dark:group-hover:text-white" />
              <BrandLogo size={24} />
              <div className="text-start leading-tight">
                <div className="text-[13.5px] font-bold tracking-tight text-neutral-950 dark:text-white">
                  {meta.brandName.includes('ROI')
                    ? meta.brandName
                    : `${meta.brandName} · OpenROI`}
                </div>
                <div className="text-[10px] text-neutral-500 dark:text-white/45">
                  {ws.brandSub}
                </div>
              </div>
            </button>

            <GlassButton
              size="md"
              material="tinted"
              className="bg-[#0A84FF] text-white"
              icon={<LayoutGrid className="h-4 w-4" />}
              iconPosition="start"
              onClick={() => setLibraryOpen(true)}
            >
              {fmt(ws.templateLibraryBtn, { count: allTemplates.length })}
            </GlassButton>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 多语言切换器 */}
            <LanguageSwitcher compact />

            {/* 多国货币 WebGL2 液态下拉菜单 */}
            <GlassDropdownMenu tempo="quick">
              <GlassDropdownMenuTrigger
                aria-label={ws.currencyAria}
                className="!h-8 !gap-1.5 !px-3.5 !text-[13px]"
              >
                <Globe className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span dir="ltr" className="num-tabular font-semibold">
                  {activeCurrency.symbol.trim()} {activeCurrency.code}
                </span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="end" className="!w-[340px] !p-2">
                <div className="px-2.5 pt-1 pb-2 text-[11px] font-medium text-neutral-500 dark:text-white/45">
                  {ws.currencyMenuTitle}
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {CURRENCIES.map((c) => {
                    const selected = c.code === activeCurrencyCode
                    const curName = messages.currencies[c.code]?.name ?? c.name
                    return (
                      <GlassDropdownMenuItem
                        key={c.code}
                        onSelect={() => handleCurrencyChange(c.code)}
                        className={`!h-9 !rounded-xl !px-2.5 flex items-center justify-between gap-1.5 text-[12.5px] ${
                          selected ? 'bg-black/[0.08] dark:bg-white/[0.12]' : ''
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-1.5">
                          <span dir="ltr" className="num-tabular inline-flex w-8 shrink-0 font-bold text-neutral-950 dark:text-white">
                            {c.symbol.trim()}
                          </span>
                          <span className="truncate text-neutral-800 dark:text-white/90">
                            {curName}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1">
                          <span className="text-[10.5px] text-neutral-400 dark:text-white/45">
                            {c.code}
                          </span>
                          {selected && (
                            <Check className="h-3 w-3 text-sky-600 dark:text-sky-400" />
                          )}
                        </span>
                      </GlassDropdownMenuItem>
                    )
                  })}
                </div>
                <GlassDropdownMenuSeparator />
                <GlassDropdownMenuItem
                  onSelect={() => {
                    setKeepRawOnSwitch((v) => !v)
                    showToast(
                      !keepRawOnSwitch ? ws.toastAutoConvertOff : ws.toastAutoConvertOn,
                    )
                  }}
                  className="!h-9 !rounded-xl !px-2.5 flex items-center justify-between gap-2 text-[12px] text-neutral-600 dark:text-white/75"
                >
                  <span>{ws.autoConvertToggle}</span>
                  <span
                    className={
                      keepRawOnSwitch
                        ? 'text-neutral-400 dark:text-white/40'
                        : 'font-semibold text-emerald-600 dark:text-emerald-400'
                    }
                  >
                    {keepRawOnSwitch ? messages.common.off : messages.common.on}
                  </span>
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>

            <GlassButton
              size="sm"
              icon={<BookmarkPlus className="h-3.5 w-3.5" />}
              iconPosition="start"
              onClick={handleAddToCompare}
            >
              {ws.addToCompare}
            </GlassButton>
            <GlassButton
              size="sm"
              icon={<Columns3 className="h-3.5 w-3.5" />}
              iconPosition="start"
              onClick={() => setCompareOpen(true)}
            >
              {ws.compare}
              {savedPlans.length > 0 ? ` (${savedPlans.length})` : ''}
            </GlassButton>
            <GlassButtonGroup size="sm" aria-label={ws.modelActionsAria}>
              <GlassButtonGroupItem
                aria-label={ws.saveAsTemplateAria}
                title={ws.saveAsTemplateTitle}
                onClick={handleSaveAsTemplate}
              >
                <Save className="h-3.5 w-3.5" />
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem
                aria-label={ws.resetDefaultsAria}
                title={ws.resetDefaultsTitle}
                onClick={handleReset}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem
                aria-label={theme === 'dark' ? ws.themeToLight : ws.themeToDark}
                title={theme === 'dark' ? ws.themeToLight : ws.themeToDark}
                onClick={onToggleTheme}
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <GitHubStarButton />
          </div>
        </header>

        {/* ================= 高频场景 1 秒切换胶囊条 ================= */}
        <section
          aria-label={ws.quickBarAria}
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          {quickTemplates.map(({ template: tpl, shortLabel }) => {
            const isActive = tpl.id === activeTemplateId
            return (
              <GlassButton
                key={tpl.id}
                size="sm"
                material={isActive ? 'tinted' : 'clear'}
                className={isActive ? 'bg-[#0A84FF] text-white' : ''}
                icon={<DynamicIcon name={tpl.icon} className="h-3.5 w-3.5" />}
                iconPosition="start"
                onClick={() => selectTemplate(tpl)}
              >
                {shortLabel}
              </GlassButton>
            )
          })}
          <GlassButton size="sm" onClick={() => setLibraryOpen(true)}>
            {fmt(ws.moreIndustries, { count: allTemplates.length - quickTemplates.length })}
          </GlassButton>
        </section>

        {/* ================= 主工作区：左 5 极简调参 · 右 7 一眼看懂 ================= */}
        <main className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* 左栏：极简面板 + 5 个真 WebGL2 物理液态滑块 */}
          <div className="lg:col-span-5">
            <div className="obsidian-frame rounded-[30px] p-5 sm:p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-black/[0.04] text-sky-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-400">
                        <DynamicIcon name={activeTemplate.icon} className="h-4 w-4" />
                      </span>
                      <input
                        type="text"
                        value={input.name}
                        onChange={(e) => patchInput({ name: e.target.value })}
                        aria-label={ws.projectNameAria}
                        title={ws.projectNameTitle}
                        className="w-full truncate bg-transparent text-lg font-bold tracking-tight text-neutral-950 outline-none focus:underline dark:text-white"
                      />
                    </div>
                    <p className="mt-1 text-xs text-neutral-500 dark:text-white/50">
                      {activeTemplate.tagline}
                    </p>
                  </div>
                </div>

                {/* 测算周期 */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="shrink-0 text-xs font-medium text-neutral-500 dark:text-white/55">
                    {ws.horizonLabel}
                  </span>
                  <GlassTabs
                    aria-label={ws.horizonAria}
                    size="sm"
                    value={String(input.horizonMonths)}
                    onValueChange={(v) => patchInput({ horizonMonths: Number(v) })}
                    options={horizonOptions}
                  />
                </div>

                <div className="h-px bg-black/[0.08] dark:bg-white/[0.08]" />

                {/* 极简 5 滑块区 */}
                <div className="space-y-1">
                  <MetricSliderControl
                    label={input.labels.initialLabel}
                    hint={input.labels.initialHint}
                    value={input.initialInvestment}
                    min={input.ranges.initialInvestment.min}
                    max={input.ranges.initialInvestment.max}
                    step={input.ranges.initialInvestment.step}
                    prefix={activeCurrency.symbol}
                    tint="#0A84FF"
                    onChange={(v) => patchInput({ initialInvestment: v })}
                  />

                  <MetricSliderControl
                    label={input.labels.fixedLabel}
                    hint={input.labels.fixedHint}
                    value={input.monthlyFixedCost}
                    min={input.ranges.monthlyFixedCost.min}
                    max={input.ranges.monthlyFixedCost.max}
                    step={input.ranges.monthlyFixedCost.step}
                    prefix={activeCurrency.symbol}
                    suffix={messages.common.perMonthSuffix}
                    tint="#6366F1"
                    onChange={(v) => patchInput({ monthlyFixedCost: v })}
                  />

                  <MetricSliderControl
                    label={input.labels.priceLabel}
                    hint={input.labels.priceHint}
                    value={input.unitPrice}
                    min={input.ranges.unitPrice.min}
                    max={input.ranges.unitPrice.max}
                    step={input.ranges.unitPrice.step}
                    prefix={activeCurrency.symbol}
                    suffix={`/${unit}`}
                    tint="#10B981"
                    onChange={(v) => patchInput({ unitPrice: v })}
                  />

                  <MetricSliderControl
                    label={input.labels.variableLabel}
                    hint={input.labels.variableHint}
                    value={input.unitVariableCost}
                    min={input.ranges.unitVariableCost.min}
                    max={input.ranges.unitVariableCost.max}
                    step={input.ranges.unitVariableCost.step}
                    prefix={activeCurrency.symbol}
                    suffix={`/${unit}`}
                    subValueText={
                      input.unitPrice > 0
                        ? fmt(ws.sliderDirectMargin, {
                            pct: Math.round(
                              ((input.unitPrice - input.unitVariableCost) / input.unitPrice) * 100,
                            ),
                          })
                        : undefined
                    }
                    tint="#F59E0B"
                    onChange={(v) => patchInput({ unitVariableCost: v })}
                  />

                  <MetricSliderControl
                    label={input.labels.volumeLabel}
                    hint={input.labels.volumeHint}
                    value={input.monthlyVolume}
                    min={input.ranges.monthlyVolume.min}
                    max={input.ranges.monthlyVolume.max}
                    step={input.ranges.monthlyVolume.step}
                    suffix={` ${unit}${messages.common.perMonthSuffix}`}
                    subValueText={volumeSubText}
                    tint="#0EA5E9"
                    onChange={(v) => patchInput({ monthlyVolume: v })}
                  />
                </div>

                {/* 折叠式专业微调与自由自定义项 */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setAdvancedOpen((v) => !v)}
                    className="obsidian-cell flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-start transition-colors hover:border-black/20 hover:bg-black/[0.04] dark:hover:border-white/20 dark:hover:bg-white/[0.05]"
                  >
                    <div className="flex items-center gap-2.5">
                      <SlidersHorizontal className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      <div>
                        <div className="text-[13px] font-semibold text-neutral-950 dark:text-white">
                          {ws.customSectionTitle}
                        </div>
                        <div className="text-[11px] text-neutral-500 dark:text-white/45">
                          {fmt(ws.customSectionSummary, {
                            ramp: input.rampUpMonths,
                            fee: input.platformFeeRate,
                            refund: input.refundRate,
                            mkt: input.marketingPercentOfRevenue,
                          })}
                          {enabledCustomCount > 0
                            ? fmt(ws.customSectionExtraCount, { count: enabledCustomCount })
                            : ''}
                        </div>
                      </div>
                    </div>
                    {advancedOpen ? (
                      <ChevronUp className="h-4 w-4 text-neutral-500 dark:text-white/50" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-neutral-500 dark:text-white/50" />
                    )}
                  </button>

                  {advancedOpen && (
                    <div className="mt-3">
                      <AdvancedCustomizer input={input} onChange={patchInput} />
                    </div>
                  )}
                </div>

                {/* 行业实战避坑贴士 */}
                <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/25 bg-amber-500/[0.08] px-3.5 py-3 text-xs leading-relaxed text-neutral-700 dark:border-amber-400/20 dark:bg-amber-500/[0.07] dark:text-white/70">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <strong className="font-semibold text-neutral-950 dark:text-white">
                      {ws.tipTitle}
                    </strong>
                    {activeTemplate.entrepreneurTip}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右栏：WebGL2 液态玻璃判决主卡 + 图表 + 决策标签 */}
          <div className="space-y-5 lg:col-span-7">
            <GlassCard
              surface="frosted"
              tintAmount="clear"
              className="relative w-full rounded-[30px] p-5 sm:p-6"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${verdictStyle.badgeBg}`}
                    >
                      {result.verdict.badge}
                    </span>
                    <span className="num-tabular text-xs font-medium text-neutral-500 dark:text-white/55">
                      {fmt(ws.verdictTotalRevenue, { months: input.horizonMonths })}{' '}
                      <strong dir="ltr" className="inline-block text-neutral-950 dark:text-white">
                        {formatCurrency(result.totalRevenue, true, activeCurrencyCode, locale)}
                      </strong>
                    </span>
                  </div>

                  <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-[26px]">
                    {result.verdict.headline}
                  </h1>
                  <p className="text-[13.5px] leading-relaxed text-neutral-600 dark:text-white/65">
                    {result.verdict.summary}
                  </p>
                </div>

                {/* 4 个灵魂答案 */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-black/[0.08] bg-white/75 p-3.5 dark:border-white/[0.1] dark:bg-black/35">
                    <div className="text-[11.5px] font-medium text-neutral-500 dark:text-white/55">
                      {ws.kpiPayback}
                    </div>
                    <div className="num-tabular mt-1.5 whitespace-nowrap text-xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-[21px]">
                      {paybackDisplay.main}
                    </div>
                    <div className="mt-1 line-clamp-2 text-[11px] leading-snug text-neutral-400 dark:text-white/40">
                      {paybackDisplay.sub}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-black/[0.08] bg-white/75 p-3.5 dark:border-white/[0.1] dark:bg-black/35">
                    <div className="text-[11.5px] font-medium text-neutral-500 dark:text-white/55">
                      {ws.kpiRoi}
                    </div>
                    <div
                      dir="ltr"
                      className={`num-tabular mt-1.5 inline-block whitespace-nowrap text-xl font-extrabold tracking-tight sm:text-[21px] ${
                        result.roiOnPeakCapital >= 0
                          ? verdictStyle.accentText
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {formatPercent(result.roiOnPeakCapital, true)}
                    </div>
                    <div className="num-tabular mt-1 text-[11px] text-neutral-400 dark:text-white/40">
                      {fmt(ws.kpiAnnualized, { pct: formatPercent(result.annualizedRoi, true) })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-black/[0.08] bg-white/75 p-3.5 dark:border-white/[0.1] dark:bg-black/35">
                    <div className="text-[11.5px] font-medium text-neutral-500 dark:text-white/55">
                      {ws.kpiPeakCapital}
                    </div>
                    <div
                      dir="ltr"
                      className="num-tabular mt-1.5 inline-block whitespace-nowrap text-xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-[21px]"
                    >
                      {formatCurrency(result.peakCapitalRequired, true, activeCurrencyCode, locale)}
                    </div>
                    <div className="num-tabular mt-1 text-[11px] text-neutral-400 dark:text-white/40">
                      {result.workingCapitalBuffer > 0
                        ? fmt(ws.kpiWorkingBuffer, {
                            amount: formatCurrency(
                              result.workingCapitalBuffer,
                              true,
                              activeCurrencyCode,
                              locale,
                            ),
                          })
                        : ws.kpiNoBuffer}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-black/[0.08] bg-white/75 p-3.5 dark:border-white/[0.1] dark:bg-black/35">
                    <div className="text-[11.5px] font-medium text-neutral-500 dark:text-white/55">
                      {input.businessModel === 'subscription'
                        ? ws.kpiBreakEvenSub
                        : ws.kpiBreakEvenOther}
                    </div>
                    <div className="num-tabular mt-1.5 whitespace-nowrap text-xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-[21px]">
                      {result.breakEvenMonthlyUnits === null
                        ? ws.kpiUnitLoss
                        : input.businessModel === 'subscription'
                          ? `${formatNumber(Math.ceil(result.breakEvenMonthlyUnits), locale)} ${unit}`
                          : (result.breakEvenDailyUnits ?? 0) >= 1
                            ? `${formatNumber(Math.ceil(result.breakEvenDailyUnits!), locale)} ${unit}${messages.common.perDaySuffix}`
                            : `${formatNumber(Math.ceil(result.breakEvenMonthlyUnits), locale)} ${unit}${messages.common.perMonthSuffix}`}
                    </div>
                    <div className="num-tabular mt-1 text-[11px] text-neutral-400 dark:text-white/40">
                      {result.breakEvenMonthlyRevenue !== null
                        ? fmt(ws.kpiBreakEvenRevenue, {
                            amount: formatCurrency(
                              result.breakEvenMonthlyRevenue,
                              true,
                              activeCurrencyCode,
                              locale,
                            ),
                          })
                        : ws.kpiFixPriceOrCost}
                    </div>
                  </div>
                </div>

                {result.verdict.warnings.length > 0 && (
                  <div className="space-y-1.5 rounded-2xl border border-rose-500/25 bg-rose-500/[0.08] px-3.5 py-2.5 dark:border-rose-400/25 dark:bg-rose-500/[0.12]">
                    {result.verdict.warnings.map((w, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-rose-700 dark:text-rose-200"
                      >
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </GlassCard>

            <div className="obsidian-frame rounded-[30px] p-5 sm:p-6">
              <CashflowChart
                monthly={result.monthly}
                paybackMonth={result.paybackMonth}
                horizonMonths={input.horizonMonths}
                currencyCode={activeCurrencyCode}
              />
            </div>

            <div className="obsidian-frame rounded-[30px] p-5 sm:p-6">
              <DecisionTabs
                input={input}
                result={result}
                onApplyPatch={patchInput}
              />
            </div>
          </div>
        </main>
      </div>

      <TemplateLibraryModal
        open={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        templates={allTemplates}
        activeTemplateId={activeTemplateId}
        currencyCode={activeCurrencyCode}
        onSelect={selectTemplate}
        onDeleteUserTemplate={(id) => {
          setUserTemplates((prev) => prev.filter((t) => t.id !== id))
          showToast(ws.toastDeletedTemplate)
        }}
      />

      <PlanCompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        plans={savedPlans}
        onLoadPlan={(plan) => {
          const loadedCur = plan.input.currencyCode ?? DEFAULT_CURRENCY
          setCurrencyCode(loadedCur)
          setInput(cloneScenario({ ...activeTemplate, ...plan.input, currencyCode: loadedCur }))
          showToast(fmt(ws.toastLoadedPlan, { title: plan.title }))
        }}
        onDeletePlan={(id) => {
          setSavedPlans((prev) => prev.filter((p) => p.id !== id))
        }}
      />
    </div>
  )
}
