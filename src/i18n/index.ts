import { zhCN } from './locales/zh-CN'
import { DEFAULT_LOCALE, getLocaleMeta } from './meta'
import type { IndustryTemplate, RoiScenarioInput } from '../types/roi'
import type { LocaleCode, Messages, TemplateDictionary } from './types'

export * from './meta'
export * from './types'

export interface LocaleBundle {
  code: LocaleCode
  messages: Messages
  templates: TemplateDictionary
}

const localeCache = new Map<LocaleCode, LocaleBundle>([
  [
    'zh-CN',
    {
      code: 'zh-CN',
      messages: zhCN,
      templates: {},
    },
  ],
])

const pendingLoads = new Map<LocaleCode, Promise<LocaleBundle>>()

type LoaderPair = {
  messages: () => Promise<Record<string, Messages>>
  templates: () => Promise<Record<string, TemplateDictionary>>
}

const LOADERS: Record<Exclude<LocaleCode, 'zh-CN'>, LoaderPair> = {
  'zh-TW': {
    messages: () => import('./locales/zh-TW'),
    templates: () => import('./templates/zh-TW'),
  },
  en: {
    messages: () => import('./locales/en'),
    templates: () => import('./templates/en'),
  },
  ja: {
    messages: () => import('./locales/ja'),
    templates: () => import('./templates/ja'),
  },
  ko: {
    messages: () => import('./locales/ko'),
    templates: () => import('./templates/ko'),
  },
  es: {
    messages: () => import('./locales/es'),
    templates: () => import('./templates/es'),
  },
  fr: {
    messages: () => import('./locales/fr'),
    templates: () => import('./templates/fr'),
  },
  de: {
    messages: () => import('./locales/de'),
    templates: () => import('./templates/de'),
  },
  'pt-BR': {
    messages: () => import('./locales/pt-BR'),
    templates: () => import('./templates/pt-BR'),
  },
  it: {
    messages: () => import('./locales/it'),
    templates: () => import('./templates/it'),
  },
  nl: {
    messages: () => import('./locales/nl'),
    templates: () => import('./templates/nl'),
  },
  pl: {
    messages: () => import('./locales/pl'),
    templates: () => import('./templates/pl'),
  },
  sv: {
    messages: () => import('./locales/sv'),
    templates: () => import('./templates/sv'),
  },
  tr: {
    messages: () => import('./locales/tr'),
    templates: () => import('./templates/tr'),
  },
  ru: {
    messages: () => import('./locales/ru'),
    templates: () => import('./templates/ru'),
  },
  uk: {
    messages: () => import('./locales/uk'),
    templates: () => import('./templates/uk'),
  },
  ar: {
    messages: () => import('./locales/ar'),
    templates: () => import('./templates/ar'),
  },
  he: {
    messages: () => import('./locales/he'),
    templates: () => import('./templates/he'),
  },
  fa: {
    messages: () => import('./locales/fa'),
    templates: () => import('./templates/fa'),
  },
  hi: {
    messages: () => import('./locales/hi'),
    templates: () => import('./templates/hi'),
  },
  id: {
    messages: () => import('./locales/id'),
    templates: () => import('./templates/id'),
  },
  ms: {
    messages: () => import('./locales/ms'),
    templates: () => import('./templates/ms'),
  },
  vi: {
    messages: () => import('./locales/vi'),
    templates: () => import('./templates/vi'),
  },
  th: {
    messages: () => import('./locales/th'),
    templates: () => import('./templates/th'),
  },
}

function firstExport<T>(mod: Record<string, T>): T {
  if ('default' in mod && mod.default) return mod.default
  const keys = Object.keys(mod)
  if (keys.length === 0) {
    throw new Error('Empty locale module')
  }
  return mod[keys[0]]
}

export function getCachedBundle(code: LocaleCode = DEFAULT_LOCALE): LocaleBundle {
  return localeCache.get(code) ?? localeCache.get('zh-CN')!
}

export function getMessagesSync(code: LocaleCode = DEFAULT_LOCALE): Messages {
  return getCachedBundle(code).messages
}

export function registerLocaleBundle(bundle: LocaleBundle): void {
  localeCache.set(bundle.code, bundle)
}

export async function loadLocaleBundle(code: LocaleCode): Promise<LocaleBundle> {
  const existing = localeCache.get(code)
  if (existing) return existing

  const inflight = pendingLoads.get(code)
  if (inflight) return inflight

  if (code === 'zh-CN') {
    return localeCache.get('zh-CN')!
  }

  const loader = LOADERS[code]
  const promise = Promise.all([loader.messages(), loader.templates()])
    .then(([msgMod, tplMod]) => {
      const bundle: LocaleBundle = {
        code,
        messages: firstExport(msgMod),
        templates: firstExport(tplMod),
      }
      localeCache.set(code, bundle)
      pendingLoads.delete(code)
      return bundle
    })
    .catch((err) => {
      pendingLoads.delete(code)
      throw err
    })

  pendingLoads.set(code, promise)
  return promise
}

export function formatMessage(
  template: string,
  params: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match,
  )
}

export function getLocalizedCurrency(
  code: keyof Messages['currencies'],
  locale: LocaleCode = DEFAULT_LOCALE,
): { name: string; unitName: string } {
  const msgs = getMessagesSync(locale)
  return msgs.currencies[code] ?? zhCN.currencies[code]
}

export function getLocalizedCategory(
  categoryId: string,
  locale: LocaleCode = DEFAULT_LOCALE,
): { name: string; shortName: string; description: string } | undefined {
  const msgs = getMessagesSync(locale)
  return msgs.categories[categoryId] ?? zhCN.categories[categoryId]
}

export function localizeTemplate(
  tpl: IndustryTemplate,
  locale: LocaleCode,
  dict?: TemplateDictionary,
): IndustryTemplate {
  if (locale === 'zh-CN' || tpl.isUserCustom) return tpl
  const table = dict ?? getCachedBundle(locale).templates
  const tr = table[tpl.id]
  if (!tr) return tpl

  const customItems = tpl.customItems.map((item) => {
    const itemTr = tr.customItems?.[item.id]
    if (!itemTr) return item
    return {
      ...item,
      name: itemTr.name,
      note: itemTr.note ?? item.note,
    }
  })

  return {
    ...tpl,
    name: tr.name,
    tagline: tr.tagline,
    keywords: tr.keywords,
    typicalPaybackHint: tr.typicalPaybackHint,
    entrepreneurTip: tr.entrepreneurTip,
    labels: {
      ...tpl.labels,
      unitLabel: tr.unitLabel,
      initialLabel: tr.initialLabel ?? tpl.labels.initialLabel,
      initialHint: tr.initialHint,
      fixedLabel: tr.fixedLabel ?? tpl.labels.fixedLabel,
      fixedHint: tr.fixedHint,
      priceLabel: tr.priceLabel ?? tpl.labels.priceLabel,
      priceHint: tr.priceHint ?? tpl.labels.priceHint,
      variableLabel: tr.variableLabel ?? tpl.labels.variableLabel,
      variableHint: tr.variableHint ?? tpl.labels.variableHint,
      volumeLabel: tr.volumeLabel ?? tpl.labels.volumeLabel,
      volumeHint: tr.volumeHint ?? tpl.labels.volumeHint,
    },
    customItems,
  }
}

/**
 * When the user switches UI language while working inside the calculator,
 * refresh the active scenario's built-in text labels and built-in customItem
 * descriptions WITHOUT resetting any numeric values or toggles.
 */
export function relocalizeScenarioInput(
  input: RoiScenarioInput,
  baseTemplate: IndustryTemplate,
  prevLocale: LocaleCode,
  nextLocale: LocaleCode,
  prevTemplates: TemplateDictionary,
  nextTemplates: TemplateDictionary,
  nextMessages: Messages,
): RoiScenarioInput {
  const prevTpl = localizeTemplate(baseTemplate, prevLocale, prevTemplates)
  const nextTpl = localizeTemplate(baseTemplate, nextLocale, nextTemplates)

  const preserveCustomName = input.name !== prevTpl.name
  const isSub = input.businessModel === 'subscription'

  const nextUnit =
    input.labels.unitLabel === prevTpl.labels.unitLabel
      ? nextTpl.labels.unitLabel
      : input.labels.unitLabel

  const nextLabels = {
    ...nextTpl.labels,
    unitLabel: nextUnit,
    priceLabel:
      input.labels.priceLabel === prevTpl.labels.priceLabel
        ? nextTpl.labels.priceLabel
        : isSub
          ? nextMessages.advanced.subPriceLabel
          : formatMessage(nextMessages.advanced.transPriceLabel, { unit: nextUnit }),
    volumeLabel:
      input.labels.volumeLabel === prevTpl.labels.volumeLabel
        ? nextTpl.labels.volumeLabel
        : isSub
          ? formatMessage(nextMessages.advanced.subVolumeLabel, { unit: nextUnit })
          : formatMessage(nextMessages.advanced.transVolumeLabel, { unit: nextUnit }),
  }

  const nextCustomMap = new Map(nextTpl.customItems.map((i) => [i.id, i]))
  const prevCustomMap = new Map(prevTpl.customItems.map((i) => [i.id, i]))

  const nextCustomItems = input.customItems.map((item) => {
    const nextItem = nextCustomMap.get(item.id)
    const prevItem = prevCustomMap.get(item.id)
    if (!nextItem) return item
    return {
      ...item,
      name: !prevItem || item.name === prevItem.name ? nextItem.name : item.name,
      note:
        nextItem.note !== undefined && (!prevItem || item.note === prevItem.note)
          ? nextItem.note
          : item.note,
    }
  })

  return {
    ...input,
    name: preserveCustomName ? input.name : nextTpl.name,
    tagline: nextTpl.tagline,
    labels: nextLabels,
    customItems: nextCustomItems,
  }
}

export function getLocaleDir(code: LocaleCode = DEFAULT_LOCALE): 'ltr' | 'rtl' {
  return getLocaleMeta(code).dir
}
