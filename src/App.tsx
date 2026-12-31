import { useEffect, useState } from 'react'
import { CalculatorWorkspace } from './components/CalculatorWorkspace'
import { LandingPage } from './components/LandingPage'
import { GlassSurfaceProvider } from './components/liquid-glass'
import type { CurrencyCode } from './data/currencies'

export type ThemeMode = 'dark' | 'light'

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

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [view, setView] = useState<AppView>(getInitialView)
  const [launchOptions, setLaunchOptions] = useState<LaunchOptions>({})
  const [launchKey, setLaunchKey] = useState(0)

  useEffect(() => {
    const root = document.documentElement
    const isDark = theme === 'dark'
    root.classList.toggle('dark', isDark)
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme
    try {
      localStorage.setItem(STORAGE_THEME_KEY, JSON.stringify(theme))
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    const onHashChange = () => {
      setView(window.location.hash === '#calculator' ? 'calculator' : 'landing')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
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
