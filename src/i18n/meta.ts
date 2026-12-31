import type { LocaleCode, LocaleMeta } from './types'

export const STORAGE_LOCALE_KEY = 'glass-roi-locale-v1'
export const DEFAULT_LOCALE: LocaleCode = 'zh-CN'

export const SUPPORTED_LOCALES: readonly LocaleMeta[] = [
  {
    code: 'zh-CN',
    nativeName: '简体中文',
    englishName: 'Simplified Chinese',
    shortLabel: '简中',
    dir: 'ltr',
    intlLocale: 'zh-CN',
    compactStyle: 'zh-hans',
    brandName: '算清',
    brandBadge: '算',
  },
  {
    code: 'zh-TW',
    nativeName: '繁體中文',
    englishName: 'Traditional Chinese',
    shortLabel: '繁中',
    dir: 'ltr',
    intlLocale: 'zh-TW',
    compactStyle: 'zh-hant',
    brandName: '算清',
    brandBadge: '算',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
    dir: 'ltr',
    intlLocale: 'en-US',
    compactStyle: 'en',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    shortLabel: '日本語',
    dir: 'ltr',
    intlLocale: 'ja-JP',
    compactStyle: 'ja',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'ko',
    nativeName: '한국어',
    englishName: 'Korean',
    shortLabel: '한국어',
    dir: 'ltr',
    intlLocale: 'ko-KR',
    compactStyle: 'ko',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortLabel: 'ES',
    dir: 'ltr',
    intlLocale: 'es-ES',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    shortLabel: 'FR',
    dir: 'ltr',
    intlLocale: 'fr-FR',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    shortLabel: 'DE',
    dir: 'ltr',
    intlLocale: 'de-DE',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'pt-BR',
    nativeName: 'Português (Brasil)',
    englishName: 'Portuguese (Brazil)',
    shortLabel: 'PT-BR',
    dir: 'ltr',
    intlLocale: 'pt-BR',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    shortLabel: 'IT',
    dir: 'ltr',
    intlLocale: 'it-IT',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'nl',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    shortLabel: 'NL',
    dir: 'ltr',
    intlLocale: 'nl-NL',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'pl',
    nativeName: 'Polski',
    englishName: 'Polish',
    shortLabel: 'PL',
    dir: 'ltr',
    intlLocale: 'pl-PL',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'sv',
    nativeName: 'Svenska',
    englishName: 'Swedish',
    shortLabel: 'SV',
    dir: 'ltr',
    intlLocale: 'sv-SE',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    shortLabel: 'TR',
    dir: 'ltr',
    intlLocale: 'tr-TR',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    shortLabel: 'RU',
    dir: 'ltr',
    intlLocale: 'ru-RU',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'uk',
    nativeName: 'Українська',
    englishName: 'Ukrainian',
    shortLabel: 'UK',
    dir: 'ltr',
    intlLocale: 'uk-UA',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortLabel: 'AR',
    dir: 'rtl',
    intlLocale: 'ar-SA-u-nu-latn',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'he',
    nativeName: 'עברית',
    englishName: 'Hebrew',
    shortLabel: 'HE',
    dir: 'rtl',
    intlLocale: 'he-IL',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'fa',
    nativeName: 'فارسی',
    englishName: 'Persian',
    shortLabel: 'FA',
    dir: 'rtl',
    intlLocale: 'fa-IR-u-nu-latn',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    shortLabel: 'HI',
    dir: 'ltr',
    intlLocale: 'hi-IN',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    shortLabel: 'ID',
    dir: 'ltr',
    intlLocale: 'id-ID',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'ms',
    nativeName: 'Bahasa Melayu',
    englishName: 'Malay',
    shortLabel: 'MS',
    dir: 'ltr',
    intlLocale: 'ms-MY',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'vi',
    nativeName: 'Tiếng Việt',
    englishName: 'Vietnamese',
    shortLabel: 'VI',
    dir: 'ltr',
    intlLocale: 'vi-VN',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
  {
    code: 'th',
    nativeName: 'ไทย',
    englishName: 'Thai',
    shortLabel: 'TH',
    dir: 'ltr',
    intlLocale: 'th-TH',
    compactStyle: 'intl',
    brandName: 'OpenROI',
    brandBadge: 'O',
  },
] as const

const LOCALE_MAP = new Map<LocaleCode, LocaleMeta>(
  SUPPORTED_LOCALES.map((m) => [m.code, m]),
)

export function isLocaleCode(value: unknown): value is LocaleCode {
  return typeof value === 'string' && LOCALE_MAP.has(value as LocaleCode)
}

export function getLocaleMeta(code: LocaleCode = DEFAULT_LOCALE): LocaleMeta {
  return LOCALE_MAP.get(code) ?? SUPPORTED_LOCALES[0]
}

export function matchBrowserLocale(tag: string): LocaleCode | null {
  const lower = tag.trim().toLowerCase()
  if (!lower) return null

  if (lower.startsWith('zh')) {
    if (
      lower.includes('hant') ||
      lower.includes('-tw') ||
      lower.includes('-hk') ||
      lower.includes('-mo')
    ) {
      return 'zh-TW'
    }
    return 'zh-CN'
  }
  if (lower.startsWith('pt')) return 'pt-BR'
  if (lower.startsWith('iw') || lower.startsWith('he')) return 'he'
  if (lower.startsWith('in') || lower.startsWith('id')) return 'id'

  const base = lower.split('-')[0]
  const exact = SUPPORTED_LOCALES.find(
    (m) => m.code.toLowerCase() === lower || m.code.toLowerCase() === base,
  )
  return exact ? exact.code : null
}

export function detectInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return DEFAULT_LOCALE
  try {
    const saved = localStorage.getItem(STORAGE_LOCALE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (isLocaleCode(parsed)) return parsed
    }
  } catch {
    // ignore storage errors
  }

  const navLangs =
    typeof navigator !== 'undefined'
      ? [...(navigator.languages ?? []), navigator.language].filter(Boolean)
      : []

  for (const tag of navLangs) {
    const matched = matchBrowserLocale(tag)
    if (matched) return matched
  }

  return 'en'
}
