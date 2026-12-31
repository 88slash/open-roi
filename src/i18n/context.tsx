import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  DEFAULT_LOCALE,
  STORAGE_LOCALE_KEY,
  detectInitialLocale,
  formatMessage,
  getCachedBundle,
  getLocaleMeta,
  loadLocaleBundle,
  type LocaleBundle,
  type LocaleCode,
  type LocaleMeta,
  type Messages,
  type TemplateDictionary,
} from './index'

interface I18nContextValue {
  locale: LocaleCode
  meta: LocaleMeta
  dir: 'ltr' | 'rtl'
  messages: Messages
  templates: TemplateDictionary
  isLoading: boolean
  setLocale: (next: LocaleCode) => Promise<void>
  fmt: (template: string, params: Record<string, string | number>) => string
}

const initialZhBundle = getCachedBundle(DEFAULT_LOCALE)

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  meta: getLocaleMeta(DEFAULT_LOCALE),
  dir: 'ltr',
  messages: initialZhBundle.messages,
  templates: initialZhBundle.templates,
  isLoading: false,
  setLocale: async () => {},
  fmt: formatMessage,
})

function applyDocumentMeta(meta: LocaleMeta, messages: Messages) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.lang = meta.code
  root.dir = meta.dir
  document.title = messages.meta.pageTitle
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [detected] = useState<LocaleCode>(() => detectInitialLocale())
  const [bundle, setBundle] = useState<LocaleBundle>(() => getCachedBundle(detected))
  const [isLoading, setIsLoading] = useState(false)
  const reqIdRef = useRef(0)

  const setLocale = useCallback(async (next: LocaleCode) => {
    const reqId = ++reqIdRef.current
    try {
      localStorage.setItem(STORAGE_LOCALE_KEY, JSON.stringify(next))
    } catch {
      // ignore storage errors
    }

    const cached = getCachedBundle(next)
    if (cached.code === next) {
      setBundle(cached)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    try {
      const loaded = await loadLocaleBundle(next)
      if (reqId === reqIdRef.current) {
        setBundle(loaded)
      }
    } catch (err) {
      console.error(`Failed to load locale ${next}:`, err)
    } finally {
      if (reqId === reqIdRef.current) {
        setIsLoading(false)
      }
    }
  }, [])

  const didInitRef = useRef(false)

  // Load detected non-zh-CN locale bundle once on mount
  useEffect(() => {
    if (didInitRef.current) return
    didInitRef.current = true
    if (detected === bundle.code) return
    const reqId = ++reqIdRef.current
    void loadLocaleBundle(detected)
      .then((loaded) => {
        if (reqId === reqIdRef.current) {
          setBundle(loaded)
        }
      })
      .catch((err) => {
        console.error(`Failed to load locale ${detected}:`, err)
      })
  }, [detected, bundle.code])

  const meta = useMemo(() => getLocaleMeta(bundle.code), [bundle.code])

  useEffect(() => {
    applyDocumentMeta(meta, bundle.messages)
  }, [meta, bundle.messages])

  const value = useMemo<I18nContextValue>(
    () => ({
      locale: bundle.code,
      meta,
      dir: meta.dir,
      messages: bundle.messages,
      templates: bundle.templates,
      isLoading,
      setLocale,
      fmt: formatMessage,
    }),
    [bundle, meta, isLoading, setLocale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext)
}
