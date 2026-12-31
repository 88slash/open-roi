import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { CalculatorWorkspace } from './components/CalculatorWorkspace'
import { LandingPage } from './components/LandingPage'
import { GlassSurfaceProvider } from './components/liquid-glass'
import { getGlassEngine } from './components/liquid-glass/engine'
import type { CurrencyCode } from './data/currencies'

export type ThemeMode = 'dark' | 'light'
export type ThemeToggleHandler = (event?: MouseEvent<HTMLElement>) => void

type AppView = 'landing' | 'calculator'

interface LaunchOptions {
  templateId?: string
  currencyCode?: CurrencyCode
}

const STORAGE_THEME_KEY = 'glass-roi-theme-v1'

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark'
  try {
    const raw = localStorage.getItem(STORAGE_THEME_KEY)
    const parsed = raw ? (JSON.parse(raw) as unknown) : null
    return parsed === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function getInitialView(): AppView {
  if (typeof window !== 'undefined' && window.location.hash === '#calculator') {
    return 'calculator'
  }
  return 'landing'
}

function applyThemeToDom(next: ThemeMode) {
  const root = document.documentElement
  const isDark = next === 'dark'
  if (root.classList.contains('dark') !== isDark) {
    root.classList.toggle('dark', isDark)
  }
  if (root.getAttribute('data-theme') !== next) {
    root.setAttribute('data-theme', next)
  }
  if (root.style.colorScheme !== next) {
    root.style.colorScheme = next
  }
  try {
    localStorage.setItem(STORAGE_THEME_KEY, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
}

type ViewTransitionLike = {
  ready: Promise<void>
  finished: Promise<void>
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [view, setView] = useState<AppView>(getInitialView)
  const [launchOptions, setLaunchOptions] = useState<LaunchOptions>({})
  const [launchKey, setLaunchKey] = useState(0)

  useEffect(() => {
    applyThemeToDom(theme)
  }, [theme])

  useEffect(() => {
    const onHashChange = () => {
      setView(window.location.hash === '#calculator' ? 'calculator' : 'landing')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const toggleTheme: ThemeToggleHandler = (event) => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark'
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => ViewTransitionLike
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (typeof doc.startViewTransition !== 'function' || reducedMotion) {
      applyThemeToDom(nextTheme)
      setTheme(nextTheme)
      return
    }

    // 计算点击扩散圆心（兼容鼠标点击与键盘触发）
    let x = window.innerWidth - 160
    let y = 36
    if (event) {
      const rect = event.currentTarget?.getBoundingClientRect?.()
      if (event.clientX > 0 || event.clientY > 0) {
        x = event.clientX
        y = event.clientY
      } else if (rect && rect.width > 0) {
        x = rect.left + rect.width / 2
        y = rect.top + rect.height / 2
      }
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    const root = document.documentElement

    // 同步回调：严禁在 startViewTransition 内 await rAF（Chromium 准备快照期间会暂停 rAF 导致 4s 超时）
    const transition = doc.startViewTransition(() => {
      root.classList.add('theme-switching')
      flushSync(() => {
        applyThemeToDom(nextTheme)
        setTheme(nextTheme)
      })
      void root.offsetHeight
      getGlassEngine()?.flush()
      root.classList.remove('theme-switching')
    })

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        // 连续快速点击中断旧过渡时忽略
      })
  }

  const openCalculator = (options: LaunchOptions = {}) => {
    setLaunchOptions(options)
    setLaunchKey((k) => k + 1)
    setView('calculator')
    if (window.location.hash !== '#calculator') {
      window.history.pushState(null, '', '#calculator')
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const backToLanding = () => {
    setView('landing')
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <GlassSurfaceProvider surface="hybrid">
      {view === 'landing' ? (
        <LandingPage
          theme={theme}
          onToggleTheme={toggleTheme}
          onLaunch={openCalculator}
        />
      ) : (
        <CalculatorWorkspace
          key={launchKey}
          theme={theme}
          onToggleTheme={toggleTheme}
          initialTemplateId={launchOptions.templateId}
          initialCurrency={launchOptions.currencyCode}
          onBackToLanding={backToLanding}
        />
      )}
    </GlassSurfaceProvider>
  )
}
