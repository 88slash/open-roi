import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Layers,
  LayoutGrid,
  Moon,
  Sun,
} from 'lucide-react'
import type { ThemeMode, ThemeToggleHandler } from '../App'
import { CURRENCIES, type CurrencyCode } from '../data/currencies'
import {
  BUILTIN_TEMPLATES,
  INDUSTRY_CATEGORIES,
  getTemplateById,
} from '../data/templates'
import { calculateRoi } from '../engine/roiEngine'
import { localizeTemplate } from '../i18n'
import { useI18n } from '../i18n/context'
import { formatCurrency, formatNumber, formatPercent } from '../utils/format'
import { BrandLogo } from './BrandLogo'
import { GitHubStarButton } from './GitHubStarButton'
import { LanguageSwitcher } from './LanguageSwitcher'
import {
  GlassButton,
  GlassCard,
  GlassSlideToConfirm,
  GlassTabBar,
  GlassTabs,
} from './liquid-glass'

type LandingSectionId = 'stage' | 'craft' | 'industries' | 'currencies'
const LANDING_SECTIONS: readonly LandingSectionId[] = [
  'stage',
  'craft',
  'industries',
  'currencies',
]

interface LandingPageProps {
  theme: ThemeMode
  onToggleTheme: ThemeToggleHandler
  onLaunch: (options?: { templateId?: string; currencyCode?: CurrencyCode }) => void
}

/** 建筑十字准星角标（对标 liquidglass.onemorethink.dev 工艺外框） */
function CornerCross({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute flex h-3 w-3 items-center justify-center text-black/25 dark:text-white/30 ${className}`}
    >
      <span className="absolute h-px w-full bg-current" />
      <span className="absolute h-full w-px bg-current" />
    </span>
  )
}

export function LandingPage({
  theme,
  onToggleTheme,
  onLaunch,
}: LandingPageProps) {
  const { locale, meta, messages, templates, fmt } = useI18n()
  const lp = messages.landing
  const [stageId, setStageId] = useState<string>('community-coffee')
  const [activeSection, setActiveSection] = useState<LandingSectionId>('stage')
  const manualScrollUntilRef = useRef<number>(0)

  const navTabItems = useMemo(
    () => [
      {
        value: 'stage' as const,
        label: lp.navStage,
        icon: (
          <span className="flex items-center justify-center">
            <Activity className="h-[19px] w-[19px]" strokeWidth={1.85} />
          </span>
        ),
      },
      {
        value: 'craft' as const,
        label: lp.navCraft,
        icon: (
          <span className="flex items-center justify-center">
            <Layers className="h-[19px] w-[19px]" strokeWidth={1.85} />
          </span>
        ),
      },
      {
        value: 'industries' as const,
        label: fmt(lp.navIndustries, { count: BUILTIN_TEMPLATES.length }),
        icon: (
          <span className="flex items-center justify-center">
            <LayoutGrid className="h-[19px] w-[19px]" strokeWidth={1.85} />
          </span>
        ),
      },
      {
        value: 'currencies' as const,
        label: lp.navCurrencies,
        icon: (
          <span className="flex items-center justify-center">
            <Globe className="h-[19px] w-[19px]" strokeWidth={1.85} />
          </span>
        ),
      },
    ],
    [lp.navStage, lp.navCraft, lp.navIndustries, lp.navCurrencies, fmt],
  )

  const handleSelectSection = (next: LandingSectionId) => {
    setActiveSection(next)
    manualScrollUntilRef.current = performance.now() + 800
    const el = document.getElementById(next)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    let raf = 0
    const syncSection = () => {
      raf = 0
      if (performance.now() < manualScrollUntilRef.current) return
      const doc = document.documentElement
      const nearBottom =
        window.innerHeight + window.scrollY >= doc.scrollHeight - 80
      if (nearBottom) {
        setActiveSection('currencies')
        return
      }
      const probeY = Math.min(window.innerHeight * 0.36, 300)
      let current: LandingSectionId = 'stage'
      for (const id of LANDING_SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= probeY) {
          current = id
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(syncSection)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  const stageScenarios = useMemo(
    () => [
      { value: 'community-coffee', label: lp.stageScenarios.coffee },
      { value: 'ai-wrapper-saas', label: lp.stageScenarios.aiSaas },
      { value: 'crossborder-amazon', label: lp.stageScenarios.crossborder },
      { value: 'weekend-market-stall', label: lp.stageScenarios.sidehustle },
    ],
    [lp.stageScenarios],
  )

  const stageTemplate = useMemo(
    () => localizeTemplate(getTemplateById(stageId), locale, templates),
    [stageId, locale, templates],
  )
  const stageResult = useMemo(
    () => calculateRoi(stageTemplate, locale),
    [stageTemplate, locale],
  )

  const curve = useMemo(() => {
    const pts = stageResult.monthly
    const vals = pts.map((p) => p.cumulativeCashFlow)
    const minV = Math.min(0, ...vals)
    const maxV = Math.max(1, ...vals)
    const span = maxV - minV || 1
    const w = 560
    const h = 116
    const padX = 8
    const padY = 14
    const innerW = w - padX * 2
    const innerH = h - padY * 2

    const xOf = (i: number) => padX + (i / Math.max(1, pts.length - 1)) * innerW
    const yOf = (v: number) => padY + ((maxV - v) / span) * innerH
    const zeroY = yOf(0)

    let d = ''
    if (pts.length > 0) {
      d = `M ${xOf(0).toFixed(1)} ${yOf(pts[0].cumulativeCashFlow).toFixed(1)}`
      for (let i = 0; i < pts.length - 1; i += 1) {
        const p0x = xOf(Math.max(0, i - 1))
        const p0y = yOf(pts[Math.max(0, i - 1)].cumulativeCashFlow)
        const p1x = xOf(i)
        const p1y = yOf(pts[i].cumulativeCashFlow)
        const p2x = xOf(i + 1)
        const p2y = yOf(pts[i + 1].cumulativeCashFlow)
        const p3x = xOf(Math.min(pts.length - 1, i + 2))
        const p3y = yOf(pts[Math.min(pts.length - 1, i + 2)].cumulativeCashFlow)
        const cp1x = p1x + (p2x - p0x) / 6
        const cp1y = p1y + (p2y - p0y) / 6
        const cp2x = p2x - (p3x - p1x) / 6
        const cp2y = p2y - (p3y - p1y) / 6
        d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2x.toFixed(1)} ${p2y.toFixed(1)}`
      }
    }

    const area = `${d} L ${xOf(pts.length - 1).toFixed(1)} ${zeroY.toFixed(1)} L ${xOf(0).toFixed(1)} ${zeroY.toFixed(1)} Z`
    const paybackX =
      stageResult.paybackMonth !== null &&
      stageResult.paybackMonth <= stageTemplate.horizonMonths
        ? xOf(stageResult.paybackMonth)
        : null

    return { w, h, d, area, zeroY, paybackX }
  }, [stageResult, stageTemplate.horizonMonths])

  const unit = stageTemplate.labels.unitLabel || messages.common.defaultUnit

  const industryRows = useMemo(
    () =>
      INDUSTRY_CATEGORIES.map((cat, idx) => {
        const items = BUILTIN_TEMPLATES.filter((t) => t.categoryId === cat.id).map((t) =>
          localizeTemplate(t, locale, templates),
        )
        const minInit = Math.min(...items.map((i) => i.initialInvestment))
        const maxInit = Math.max(...items.map((i) => i.initialInvestment))
        const localizedCat = messages.categories[cat.id]
        return {
          index: String(idx + 1).padStart(2, '0'),
          cat,
          catName: localizedCat?.name ?? cat.name,
          count: items.length,
          firstTemplateId: items[0]?.id ?? 'community-coffee',
          samples: items
            .slice(0, 3)
            .map((i) => i.name.replace(/ \/ .*/, ''))
            .join(' · '),
          range: `${formatCurrency(minInit, true, 'CNY', locale)} — ${formatCurrency(maxInit, true, 'CNY', locale)}`,
        }
      }),
    [locale, templates, messages.categories],
  )

  return (
    <div className="relative min-h-screen bg-white text-neutral-950 selection:bg-neutral-950 selection:text-white dark:bg-black dark:text-white dark:selection:bg-white dark:selection:text-black">
      {/* 极克制的双主题顶栏（大屏内置 WebGL2 悬浮 GlassTabBar） */}
      <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-white/82 backdrop-blur-xl dark:border-white/[0.07] dark:bg-black/82">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-3 px-5 sm:px-8 lg:h-[82px]">
          <a href="#top" className="flex shrink-0 items-center gap-2.5 no-underline">
            <BrandLogo size={26} />
            <span className="text-[14px] font-semibold tracking-tight text-neutral-950 dark:text-white">
              {meta.brandName}
            </span>
            {!meta.brandName.includes('ROI') && (
              <span className="hidden font-mono text-[10px] tracking-widest text-neutral-400 dark:text-white/35 sm:inline">
                OpenROI
              </span>
            )}
          </a>

          <nav aria-label={lp.navAria} className="hidden lg:block">
            <GlassTabBar
              aria-label={lp.navAria}
              value={activeSection}
              onValueChange={handleSelectSection}
              items={navTabItems}
              style={{ width: 392 }}
            />
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher compact />
            <GlassButton
              size="sm"
              aria-label={
                theme === 'dark' ? messages.workspace.themeToLight : messages.workspace.themeToDark
              }
              title={
                theme === 'dark' ? messages.workspace.themeToLight : messages.workspace.themeToDark
              }
              onClick={onToggleTheme}
              className="!px-2.5"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </GlassButton>
            <GitHubStarButton />
            <span className="hidden sm:inline-flex">
              <GlassButton
                size="sm"
                onClick={() => onLaunch()}
                icon={<ArrowRight className="h-3.5 w-3.5" />}
                iconPosition="end"
              >
                {lp.openCalculator}
              </GlassButton>
            </span>
          </div>
        </div>
      </header>

      {/* 贯穿全页的精密建筑外框线骨架 */}
      <div className="mx-auto max-w-[1160px] border-x border-black/[0.07] dark:border-white/[0.07]">
        {/* ================= 第一幕：电影级极简留白首屏 ================= */}
        <section
          id="top"
          className="obsidian-grid relative flex min-h-[calc(100svh-64px)] flex-col items-center justify-center px-6 py-24 text-center sm:px-12 lg:min-h-[calc(100svh-82px)]"
        >
          <CornerCross className="-top-1.5 -left-1.5" />
          <CornerCross className="-top-1.5 -right-1.5" />
          <CornerCross className="-bottom-1.5 -left-1.5" />
          <CornerCross className="-bottom-1.5 -right-1.5" />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-[640px] -translate-x-1/2 rounded-full bg-black/[0.03] blur-[110px] dark:bg-white/[0.045]"
          />

          <p className="relative font-mono text-[11px] uppercase tracking-[0.26em] text-neutral-500 dark:text-white/45">
            {lp.heroEyebrow}
          </p>

          <h1 className="relative mt-6 max-w-4xl text-balance text-[42px] leading-[1.08] font-semibold tracking-[-0.04em] text-neutral-950 dark:text-white sm:text-[64px] lg:text-[76px]">
            {lp.heroTitleLine1}
            <br />
            <span className="bg-gradient-to-b from-neutral-900 via-neutral-700 to-neutral-400 bg-clip-text text-transparent dark:from-white/95 dark:via-white/75 dark:to-white/35">
              {lp.heroTitleLine2}
            </span>
          </h1>

          <p className="relative mt-7 max-w-xl text-balance text-[15px] leading-[1.75] font-normal text-neutral-500 dark:text-white/48 sm:text-[17px]">
            {lp.heroSubtitle}
          </p>

          {/* 孤傲居中的 WebGL2 液态滑动主角 */}
          <div className="relative mt-12 flex flex-col items-center gap-5">
            <div dir="ltr" className="w-[310px] sm:w-[340px]">
              <GlassSlideToConfirm
                size="lg"
                hint
                shimmer
                fillClassName="bg-neutral-950 text-white dark:bg-white dark:text-black"
                successLabel={lp.slideSuccess}
                onConfirm={() => {
                  setTimeout(() => onLaunch(), 240)
                }}
              >
                {lp.slideLabel}
              </GlassSlideToConfirm>
            </div>

            <button
              type="button"
              onClick={() => onLaunch()}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-neutral-500 transition-colors hover:text-neutral-950 dark:text-white/45 dark:hover:text-white"
            >
              <span>{lp.directOpenLink}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* 极简底部一行参数索引 */}
          <div className="num-tabular relative mt-20 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[12px] text-neutral-500 dark:text-white/42">
            <span>{fmt(lp.statTemplates, { count: BUILTIN_TEMPLATES.length })}</span>
            <span className="text-black/15 dark:text-white/15">·</span>
            <span>{lp.statCurrencies}</span>
            <span className="text-black/15 dark:text-white/15">·</span>
            <span>{lp.statModels}</span>
            <span className="text-black/15 dark:text-white/15">·</span>
            <span>{lp.statLocalOnly}</span>
          </div>
        </section>

        {/* ================= 第二幕：WebGL2 光学液态玻璃实时演练舞台 ================= */}
        <section
          id="stage"
          className="relative scroll-mt-24 border-t border-black/[0.07] px-6 py-24 dark:border-white/[0.07] sm:px-12 sm:py-28"
        >
          <CornerCross className="-bottom-1.5 -left-1.5" />
          <CornerCross className="-bottom-1.5 -right-1.5" />

          <div className="mx-auto max-w-[960px]">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400 dark:text-white/35">
                  {lp.stageEyebrow}
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-4xl">
                  {lp.stageTitle}
                </h2>
              </div>

              <GlassTabs
                aria-label={lp.stageTabsAria}
                size="sm"
                value={stageId}
                onValueChange={setStageId}
                options={stageScenarios}
              />
            </div>

            {/* 精密微网格光学舞台 + 悬浮 WebGL2 GlassCard */}
            <div className="obsidian-grid relative mt-10 overflow-hidden rounded-[32px] border border-black/[0.08] bg-neutral-50/70 px-5 py-10 dark:border-white/[0.08] dark:bg-black sm:px-12 sm:py-14">
              <GlassCard
                surface="frosted"
                tintAmount="clear"
                className="relative mx-auto max-w-[820px] rounded-[28px] p-6 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] pb-5 dark:border-white/[0.1]">
                  <div>
                    <div className="text-[15px] font-semibold text-neutral-950 dark:text-white">
                      {stageTemplate.name}
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500 dark:text-white/50">
                      {stageTemplate.tagline}
                    </div>
                  </div>
                  <span className="num-tabular font-mono text-[11px] tracking-wider text-neutral-400 dark:text-white/45">
                    {fmt(lp.stageMonthsLabel, { months: stageTemplate.horizonMonths })}
                  </span>
                </div>

                {/* 4 组大号苹果级无框等宽数字 */}
                <div className="num-tabular grid grid-cols-2 gap-x-6 gap-y-6 py-7 sm:grid-cols-4">
                  <div>
                    <div className="text-[11.5px] text-neutral-500 dark:text-white/48">
                      {lp.stageKpiPayback}
                    </div>
                    <div className="mt-1.5 whitespace-nowrap text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-[28px]">
                      {stageResult.paybackMonth !== null
                        ? fmt(lp.stageKpiPaybackMonth, {
                            months: stageResult.paybackMonth.toFixed(1),
                          })
                        : lp.stageKpiNeedsTuning}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11.5px] text-neutral-500 dark:text-white/48">
                      {lp.stageKpiRoi}
                    </div>
                    <div
                      dir="ltr"
                      className="mt-1.5 inline-block whitespace-nowrap text-2xl font-semibold tracking-tight text-emerald-600 dark:text-emerald-400 sm:text-[28px]"
                    >
                      {formatPercent(stageResult.roiOnPeakCapital, true)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11.5px] text-neutral-500 dark:text-white/48">
                      {lp.stageKpiPeakCapital}
                    </div>
                    <div
                      dir="ltr"
                      className="mt-1.5 inline-block whitespace-nowrap text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-[28px]"
                    >
                      {formatCurrency(stageResult.peakCapitalRequired, true, 'CNY', locale)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11.5px] text-neutral-500 dark:text-white/48">
                      {lp.stageKpiBreakEven}
                    </div>
                    <div className="mt-1.5 whitespace-nowrap text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-[28px]">
                      {stageResult.breakEvenDailyUnits !== null &&
                      stageTemplate.businessModel !== 'subscription'
                        ? `${formatNumber(Math.ceil(stageResult.breakEvenDailyUnits), locale)} ${unit}${messages.common.perDaySuffix}`
                        : stageResult.breakEvenMonthlyUnits !== null
                          ? `${formatNumber(Math.ceil(stageResult.breakEvenMonthlyUnits), locale)} ${unit}`
                          : '—'}
                    </div>
                  </div>
                </div>

                {/* 极细发光累计回本曲线 */}
                <div dir="ltr" className="border-t border-black/[0.08] pt-5 text-neutral-950 dark:border-white/[0.09] dark:text-white">
                  <svg
                    viewBox={`0 0 ${curve.w} ${curve.h}`}
                    className="h-24 w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id="editorialCurve" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <line
                      x1="8"
                      x2={curve.w - 8}
                      y1={curve.zeroY}
                      y2={curve.zeroY}
                      stroke="currentColor"
                      strokeOpacity="0.22"
                      strokeDasharray="3 5"
                    />
                    <path d={curve.area} fill="url(#editorialCurve)" />
                    <path
                      d={curve.d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    {curve.paybackX !== null && (
                      <g>
                        <circle
                          cx={curve.paybackX}
                          cy={curve.zeroY}
                          r="7"
                          fill="#10b981"
                          fillOpacity="0.26"
                        />
                        <circle
                          cx={curve.paybackX}
                          cy={curve.zeroY}
                          r="3.2"
                          fill="#10b981"
                        />
                      </g>
                    )}
                  </svg>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-neutral-500 dark:text-white/55">
                      {stageResult.verdict.headline}
                    </p>
                    <GlassButton
                      size="sm"
                      onClick={() => onLaunch({ templateId: stageTemplate.id })}
                      icon={<ArrowRight className="h-3.5 w-3.5" />}
                      iconPosition="end"
                    >
                      {lp.stageLoadModel}
                    </GlassButton>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* ================= 第三幕：建筑感三栏分割线 ================= */}
        <section
          id="craft"
          className="relative scroll-mt-24 border-t border-black/[0.07] dark:border-white/[0.07]"
        >
          <CornerCross className="-bottom-1.5 -left-1.5" />
          <CornerCross className="-bottom-1.5 -right-1.5" />

          <div className="px-6 pt-24 pb-12 sm:px-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400 dark:text-white/35">
              {lp.craftEyebrow}
            </p>
            <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-4xl">
              {lp.craftTitleLine1}
              <br className="hidden sm:inline" />
              {lp.craftTitleLine2}
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-black/[0.07] border-t border-black/[0.07] dark:divide-white/[0.07] dark:border-white/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">
            {lp.craftCols.map((col, idx) => {
              const num = String(idx + 1).padStart(2, '0')
              return (
                <div key={num} className="px-6 py-12 sm:px-10 sm:py-14">
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-neutral-400 dark:text-white/35">
                    <span>{num}</span>
                    <span>{col.en}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                    {col.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.8] text-neutral-500 dark:text-white/48">
                    {col.body}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* ================= 第四幕：杂志级目录式 10 大行业模板直达 ================= */}
        <section
          id="industries"
          className="relative scroll-mt-24 border-t border-black/[0.07] px-6 py-24 dark:border-white/[0.07] sm:px-12 sm:py-28"
        >
          <CornerCross className="-bottom-1.5 -left-1.5" />
          <CornerCross className="-bottom-1.5 -right-1.5" />

          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400 dark:text-white/35">
                {lp.industriesEyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-4xl">
                {fmt(lp.industriesTitle, { count: BUILTIN_TEMPLATES.length })}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onLaunch({ templateId: 'blank-custom' })}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-neutral-500 transition-colors hover:text-neutral-950 dark:text-white/55 dark:hover:text-white"
            >
              <span>{lp.industriesBlankLink}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 border-t border-black/[0.08] dark:border-white/[0.08] lg:grid-cols-2 lg:gap-x-12">
            {industryRows.map((row) => (
              <button
                key={row.cat.id}
                type="button"
                onClick={() => onLaunch({ templateId: row.firstTemplateId })}
                className="group flex cursor-pointer items-center justify-between gap-4 border-b border-black/[0.08] py-5 text-start transition-colors hover:bg-black/[0.02] dark:border-white/[0.08] dark:hover:bg-white/[0.025]"
              >
                <div className="flex min-w-0 items-baseline gap-4">
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-white/30">
                    {row.index}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[15px] font-medium text-neutral-900 transition-colors group-hover:text-black dark:text-white/90 dark:group-hover:text-white">
                        {row.catName}
                      </span>
                      <span className="font-mono text-[10.5px] text-neutral-400 dark:text-white/30">
                        {row.count}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-neutral-500 dark:text-white/40">
                      {row.samples}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span dir="ltr" className="num-tabular hidden text-xs text-neutral-400 dark:text-white/38 sm:inline">
                    {row.range}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-neutral-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950 dark:text-white/25 dark:group-hover:text-white" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ================= 第五幕：12 国全球货币静谧带 + 极简终章收尾 ================= */}
        <section
          id="currencies"
          className="relative scroll-mt-24 border-t border-black/[0.07] px-6 py-24 dark:border-white/[0.07] sm:px-12"
        >
          <div className="mx-auto max-w-[880px] text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400 dark:text-white/35">
              {lp.currenciesEyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-3xl">
              {lp.currenciesTitle}
            </h2>

            {/* 对称 6+6 两行呼吸感胶囊带 */}
            <div className="mx-auto mt-10 flex max-w-[660px] flex-wrap items-center justify-center gap-x-2.5 gap-y-2.5">
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => onLaunch({ currencyCode: c.code })}
                  className="num-tabular inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/[0.09] bg-black/[0.02] px-4 py-2 text-[13px] text-neutral-600 transition-all hover:border-black/30 hover:bg-black/[0.06] hover:text-neutral-950 dark:border-white/[0.09] dark:bg-white/[0.02] dark:text-white/60 dark:hover:border-white/30 dark:hover:bg-white/[0.07] dark:hover:text-white"
                >
                  <span className="font-semibold text-neutral-900 dark:text-white/90">
                    {c.symbol.trim()}
                  </span>
                  <span>{c.code}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hairline-divider my-24" />

          {/* 终章收尾 */}
          <div className="relative mx-auto flex max-w-2xl flex-col items-center py-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/[0.03] blur-[90px] dark:bg-white/[0.05]"
            />

            <h2 className="relative text-balance text-3xl font-semibold tracking-[-0.035em] text-neutral-950 dark:text-white sm:text-5xl">
              {lp.ctaTitleLine1}
              <br />
              {lp.ctaTitleLine2}
            </h2>
            <p className="relative mt-5 text-sm text-neutral-500 dark:text-white/45 sm:text-[15px]">
              {lp.ctaSubtitle}
            </p>

            <div className="relative mt-10">
              <GlassButton
                size="lg"
                onClick={() => onLaunch()}
                icon={<ArrowRight className="h-4 w-4" />}
                iconPosition="end"
              >
                {lp.ctaButton}
              </GlassButton>
            </div>
          </div>
        </section>
      </div>

      {/* 极细单行页脚 */}
      <footer className="border-t border-black/[0.07] py-8 dark:border-white/[0.07]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-5 text-[12px] text-neutral-400 dark:text-white/35 sm:px-8">
          <span className="inline-flex items-center gap-2 font-medium text-neutral-700 dark:text-white/60">
            <BrandLogo size={18} />
            <span>
              {meta.brandName.includes('ROI') ? meta.brandName : `${meta.brandName} · OpenROI`}
            </span>
          </span>
          <span>{lp.footerTagline}</span>
        </div>
      </footer>
    </div>
  )
}
