import { useState } from 'react'
import { ArrowUp, Calculator, Sparkles } from 'lucide-react'
import type { CurrencyCode } from '../data/currencies'
import {
  BUILTIN_TEMPLATES,
  INDUSTRY_CATEGORIES,
  getTemplateById,
} from '../data/templates'
import { localizeTemplate } from '../i18n'
import { useI18n } from '../i18n/context'
import { BrandLogo } from './BrandLogo'
import { GITHUB_REPO_URL } from './GitHubStarButton'

interface SiteFooterProps {
  onLaunch: (options?: { templateId?: string; currencyCode?: CurrencyCode }) => void
  onSelectSection: (sectionId: 'stage' | 'craft' | 'industries' | 'currencies') => void
}

function GitHubIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

function FourPointStar({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C12.9 7.4 16.6 11.1 24 12C16.6 12.9 12.9 16.6 12 24C11.1 16.6 7.4 12.9 0 12C7.4 11.1 11.1 7.4 12 0Z" />
    </svg>
  )
}

const FEATURED_MODEL_IDS = [
  'community-coffee',
  'ai-wrapper-saas',
  'douyin-live-ecom',
  'nail-lash-studio',
  'crossborder-amazon',
  'weekend-market-stall',
] as const

const FEATURED_TRACK_IDS = [
  'food',
  'ecommerce',
  'saas',
  'creator',
  'local',
  'product',
] as const

export function SiteFooter({ onLaunch, onSelectSection }: SiteFooterProps) {
  const { locale, meta, messages, templates, fmt } = useI18n()
  const lp = messages.landing
  const ws = messages.workspace
  const [glowMode, setGlowMode] = useState(false)

  // 提取左栏标语末尾标点做薄荷绿点缀
  const rawLine2 = lp.heroTitleLine2
  const trailingPunct = /[。！？.!?]$/.exec(rawLine2)?.[0] ?? '.'
  const cleanLine2 = /[。！？.!?]$/.test(rawLine2)
    ? rawLine2.slice(0, -1)
    : rawLine2

  const featuredModels = FEATURED_MODEL_IDS.map((id) => {
    const localized = localizeTemplate(getTemplateById(id), locale, templates)
    return {
      id,
      label: localized.name.replace(/\s*[（(].*$/, '').replace(/\s*\/.*$/, ''),
    }
  })

  const featuredTracks = FEATURED_TRACK_IDS.map((catId) => {
    const cat = INDUSTRY_CATEGORIES.find((c) => c.id === catId)
    const firstTpl = BUILTIN_TEMPLATES.find((t) => t.categoryId === catId)
    return {
      id: catId,
      label: messages.categories[catId]?.name ?? cat?.name ?? catId,
      templateId: firstTpl?.id ?? 'community-coffee',
    }
  })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-[5] -mt-8 overflow-hidden bg-[#f4f5f6] pt-20 pb-10 text-neutral-950 dark:bg-[#060708] dark:text-white sm:-mt-11 sm:pt-24 sm:pb-12">
      {/* 顶部微弱薄荷环境光晕 + 精密微网格肌理 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(16,185,129,0.08),transparent_72%)] dark:bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(157,245,197,0.11),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="obsidian-grid pointer-events-none absolute inset-0 opacity-65 dark:opacity-55"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* ================= 上段：左品牌宣言 + 右三栏精排导航 ================= */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="text-[26px] leading-[1.28] font-medium tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-[30px] lg:text-[34px]">
              {lp.heroTitleLine1}
              <br />
              <span>{cleanLine2}</span>
              <span className="text-emerald-600 dark:text-[#9DF5C5]">
                {trailingPunct}
              </span>
            </p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-neutral-500 dark:text-white/45">
              {lp.footerTagline}
            </p>
          </div>

          <div className="md:col-span-8 md:flex md:justify-end">
            <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 sm:gap-x-10 lg:gap-x-14">
              {/* 第 1 列：核心导航 */}
              <div>
                <h2 className="font-mono text-[11px] font-bold tracking-[0.14em] text-emerald-700/80 uppercase dark:text-[#9DF5C5]/75">
                  {lp.navAria}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px] font-medium">
                  <li>
                    <button
                      type="button"
                      onClick={() => onLaunch()}
                      className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                    >
                      {lp.openCalculator}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onSelectSection('stage')}
                      className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                    >
                      {lp.navStage}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onSelectSection('craft')}
                      className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                    >
                      {lp.navCraft}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onSelectSection('industries')}
                      className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                    >
                      {fmt(lp.navIndustries, { count: BUILTIN_TEMPLATES.length })}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onSelectSection('currencies')}
                      className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                    >
                      {lp.navCurrencies}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onLaunch({ templateId: 'blank-custom' })}
                      className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                    >
                      {messages.templatesModal.blankModelBtn}
                    </button>
                  </li>
                </ul>
              </div>

              {/* 第 2 列：热门行业模型直达 */}
              <div>
                <h2 className="font-mono text-[11px] font-bold tracking-[0.14em] text-emerald-700/80 uppercase dark:text-[#9DF5C5]/75">
                  {ws.quickBarAria}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px] font-medium">
                  {featuredModels.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onLaunch({ templateId: item.id })}
                        className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 第 3 列：核心赛道分类 */}
              <div className="col-span-2 sm:col-span-1">
                <h2 className="font-mono text-[11px] font-bold tracking-[0.14em] text-emerald-700/80 uppercase dark:text-[#9DF5C5]/75">
                  {fmt(lp.navIndustries, { count: BUILTIN_TEMPLATES.length })}
                </h2>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13.5px] font-medium sm:flex sm:flex-col">
                  {featuredTracks.map((track) => (
                    <li key={track.id}>
                      <button
                        type="button"
                        onClick={() => onLaunch({ templateId: track.templateId })}
                        className="cursor-pointer text-start text-neutral-700 transition-colors hover:text-emerald-600 dark:text-white/85 dark:hover:text-[#9DF5C5]"
                      >
                        {track.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 中段：全宽巨型可交互展示字标 OpenROI ================= */}
        <div
          dir="ltr"
          className="mt-12 pt-6 pb-3 [container-type:inline-size] sm:mt-16 sm:pt-8"
        >
          <button
            type="button"
            onClick={() => setGlowMode((v) => !v)}
            aria-label="OpenROI"
            className="group relative flex w-full cursor-pointer items-baseline justify-center bg-transparent p-0 text-center outline-none select-none"
          >
            <span className="inline-flex items-baseline text-[21.5cqw] leading-[0.88] font-semibold tracking-[-0.048em]">
              <span className="text-neutral-950 transition-colors duration-300 dark:text-white">
                Open
              </span>
              <span className="relative inline-flex items-baseline">
                <span
                  className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    glowMode
                      ? 'bg-gradient-to-tr from-sky-500 via-emerald-400 to-[#9DF5C5] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(16,185,129,0.35)] dark:from-sky-400 dark:via-[#9DF5C5] dark:to-emerald-300 dark:drop-shadow-[0_0_40px_rgba(157,245,197,0.42)]'
                      : 'text-emerald-600 drop-shadow-[0_0_24px_rgba(16,185,129,0.18)] dark:text-[#9DF5C5] dark:drop-shadow-[0_0_34px_rgba(157,245,197,0.28)]'
                  }`}
                  style={{
                    transform: glowMode
                      ? 'translateY(-0.025em) rotate(-1.4deg)'
                      : 'translateY(-0.012em) rotate(-0.6deg)',
                  }}
                >
                  R
                </span>
                <span
                  className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    glowMode
                      ? 'bg-gradient-to-tr from-sky-500 via-emerald-400 to-[#9DF5C5] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(16,185,129,0.35)] dark:from-sky-400 dark:via-[#9DF5C5] dark:to-emerald-300 dark:drop-shadow-[0_0_40px_rgba(157,245,197,0.42)]'
                      : 'text-emerald-600 drop-shadow-[0_0_24px_rgba(16,185,129,0.18)] dark:text-[#9DF5C5] dark:drop-shadow-[0_0_34px_rgba(157,245,197,0.28)]'
                  }`}
                  style={{
                    transform: glowMode
                      ? 'translateY(-0.055em) rotate(-2.8deg)'
                      : 'translateY(-0.035em) rotate(-1.8deg)',
                  }}
                >
                  O
                </span>
                <span
                  className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    glowMode
                      ? 'bg-gradient-to-tr from-sky-500 via-emerald-400 to-[#9DF5C5] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(16,185,129,0.35)] dark:from-sky-400 dark:via-[#9DF5C5] dark:to-emerald-300 dark:drop-shadow-[0_0_40px_rgba(157,245,197,0.42)]'
                      : 'text-emerald-600 drop-shadow-[0_0_24px_rgba(16,185,129,0.18)] dark:text-[#9DF5C5] dark:drop-shadow-[0_0_34px_rgba(157,245,197,0.28)]'
                  }`}
                  style={{
                    transform: glowMode
                      ? 'translateY(-0.085em) rotate(-4.2deg)'
                      : 'translateY(-0.06em) rotate(-3deg)',
                  }}
                >
                  I
                </span>

                {/* 右上角光学四角星点缀 */}
                <FourPointStar
                  className={`pointer-events-none absolute -top-[0.12em] -right-[0.18em] h-[0.2em] w-[0.2em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    glowMode
                      ? 'scale-115 rotate-45 text-sky-500 drop-shadow-[0_0_14px_rgba(56,189,248,0.65)] dark:text-sky-300'
                      : 'text-emerald-500 drop-shadow-[0_0_12px_rgba(16,185,129,0.45)] group-hover:scale-110 group-hover:rotate-12 dark:text-[#9DF5C5] dark:drop-shadow-[0_0_16px_rgba(157,245,197,0.55)]'
                  }`}
                />
              </span>
            </span>
          </button>
        </div>

        {/* ================= 下段：极细底部分割线 + 品牌 / 徽章 / 圆形快捷图标 ================= */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-5 dark:border-white/[0.1] sm:mt-5">
          {/* 左侧：迷你品牌标识 + 开源/本地声明 */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px]">
            <span className="inline-flex items-center gap-2 text-[14px] font-bold tracking-tight text-neutral-950 dark:text-white">
              <BrandLogo size={20} />
              <span>
                {meta.brandName.includes('ROI') ? meta.brandName : `${meta.brandName} · OpenROI`}
              </span>
            </span>

            <nav
              aria-label={lp.navAria}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 text-neutral-500 dark:text-white/55"
            >
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-neutral-950 dark:hover:text-[#9DF5C5]"
              >
                GitHub
              </a>
              <a
                href={`${GITHUB_REPO_URL}/blob/main/LICENSE`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] transition-colors hover:text-neutral-950 dark:hover:text-[#9DF5C5]"
              >
                MIT License
              </a>
              <span className="text-neutral-400 dark:text-white/40">
                {lp.statLocalOnly}
              </span>
            </nav>
          </div>

          {/* 右侧：技术规格铭牌 + 3 枚圆形快捷入口 */}
          <div className="flex items-center gap-2">
            <span className="num-tabular hidden items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/[0.07] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] text-emerald-700 dark:border-[#9DF5C5]/25 dark:bg-black/70 dark:text-[#9DF5C5] sm:inline-flex">
              <Sparkles className="h-3 w-3" />
              <span>{BUILTIN_TEMPLATES.length} MODELS · 12 FX · LOCAL</span>
            </span>

            <button
              type="button"
              onClick={() => onLaunch()}
              aria-label={lp.openCalculator}
              title={lp.openCalculator}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/[0.1] bg-white/80 text-neutral-700 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/[0.08] hover:text-emerald-700 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white/75 dark:hover:border-[#9DF5C5]/50 dark:hover:bg-[#9DF5C5]/10 dark:hover:text-[#9DF5C5]"
            >
              <Calculator className="h-3.5 w-3.5" />
            </button>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.1] bg-white/80 text-neutral-700 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/[0.08] hover:text-emerald-700 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white/75 dark:hover:border-[#9DF5C5]/50 dark:hover:bg-[#9DF5C5]/10 dark:hover:text-[#9DF5C5]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Top"
              title="Top"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/[0.1] bg-white/80 text-neutral-700 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/[0.08] hover:text-emerald-700 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white/75 dark:hover:border-[#9DF5C5]/50 dark:hover:bg-[#9DF5C5]/10 dark:hover:text-[#9DF5C5]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
