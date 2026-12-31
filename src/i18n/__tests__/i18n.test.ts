import { describe, expect, it } from 'vitest'
import { CURRENCIES } from '../../data/currencies'
import { BUILTIN_TEMPLATES, INDUSTRY_CATEGORIES } from '../../data/templates'
import { solveForTargetPayback } from '../../engine/goalSeek'
import { calculateRoi } from '../../engine/roiEngine'
import { formatCurrency, formatNumber, formatPayback } from '../../utils/format'
import {
  SUPPORTED_LOCALES,
  loadLocaleBundle,
  localizeTemplate,
  matchBrowserLocale,
  relocalizeScenarioInput,
  type LocaleCode,
} from '../index'
import { zhCN } from '../locales/zh-CN'

function collectLeaves(obj: unknown, prefix = ''): Map<string, string> {
  const out = new Map<string, string>()
  if (typeof obj === 'string') {
    out.set(prefix, obj)
    return out
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      for (const [k, v] of collectLeaves(item, `${prefix}[${idx}]`)) {
        out.set(k, v)
      }
    })
    return out
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      const next = prefix ? `${prefix}.${k}` : k
      for (const [lk, lv] of collectLeaves(v, next)) {
        out.set(lk, lv)
      }
    }
  }
  return out
}

function extractPlaceholders(str: string): string[] {
  return [...new Set([...str.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort()
}

const HAN_CHAR_RE = /[\u4e00-\u9fff]/
const NON_HAN_LOCALES = new Set<LocaleCode>(
  SUPPORTED_LOCALES.filter((l) => !['zh-CN', 'zh-TW', 'ja'].includes(l.code)).map((l) => l.code),
)

describe('Global i18n completeness and localization integrity', () => {
  it('supports 24 locales with unique codes and valid browser matching', () => {
    expect(SUPPORTED_LOCALES.length).toBe(24)
    const codes = new Set(SUPPORTED_LOCALES.map((l) => l.code))
    expect(codes.size).toBe(24)

    expect(matchBrowserLocale('zh-CN')).toBe('zh-CN')
    expect(matchBrowserLocale('zh-TW')).toBe('zh-TW')
    expect(matchBrowserLocale('zh-HK')).toBe('zh-TW')
    expect(matchBrowserLocale('zh-Hant')).toBe('zh-TW')
    expect(matchBrowserLocale('en-GB')).toBe('en')
    expect(matchBrowserLocale('pt-PT')).toBe('pt-BR')
    expect(matchBrowserLocale('iw-IL')).toBe('he')
    expect(matchBrowserLocale('in-ID')).toBe('id')
    expect(matchBrowserLocale('ar-AE')).toBe('ar')
    expect(matchBrowserLocale('fa-IR')).toBe('fa')
  })

  it('every locale covers 100% of message keys, placeholders, categories, currencies, and all 54 templates', async () => {
    const sourceLeaves = collectLeaves(zhCN)
    const expectedTemplateIds = BUILTIN_TEMPLATES.map((t) => t.id)
    const expectedCategoryIds = INDUSTRY_CATEGORIES.map((c) => c.id)
    const expectedCurrencyCodes = CURRENCIES.map((c) => c.code)

    for (const meta of SUPPORTED_LOCALES) {
      const bundle = await loadLocaleBundle(meta.code)
      const leaves = collectLeaves(bundle.messages)

      // 1. All message keys present (allow intentionally empty grammar affixes)
      const OPTIONAL_EMPTY_KEYS = new Set(['decision.goalTitleAfter', 'engine.summary.endPunct'])
      for (const [key, srcVal] of sourceLeaves) {
        const val = leaves.get(key)
        expect(val, `${meta.code} missing key: ${key}`).toBeDefined()
        if (!OPTIONAL_EMPTY_KEYS.has(key)) {
          expect(val!.trim().length, `${meta.code} empty key: ${key}`).toBeGreaterThan(0)
        }

        // Placeholder parity
        const srcPh = extractPlaceholders(srcVal)
        const valPh = extractPlaceholders(val!)
        expect(valPh, `${meta.code} placeholder mismatch at ${key}`).toEqual(srcPh)

        // Non-Han locales must not contain leftover Chinese characters
        if (NON_HAN_LOCALES.has(meta.code)) {
          expect(
            HAN_CHAR_RE.test(val!),
            `${meta.code} contains Han char at ${key}: ${val}`,
          ).toBe(false)
        }
      }

      // 2. All 10 categories & 12 currencies present
      for (const cid of expectedCategoryIds) {
        expect(bundle.messages.categories[cid], `${meta.code} missing category ${cid}`).toBeDefined()
      }
      for (const curCode of expectedCurrencyCodes) {
        expect(
          bundle.messages.currencies[curCode],
          `${meta.code} missing currency ${curCode}`,
        ).toBeDefined()
      }

      // 3. All 54 templates & customItems present for non-source locales
      if (meta.code !== 'zh-CN') {
        for (const tpl of BUILTIN_TEMPLATES) {
          const tr = bundle.templates[tpl.id]
          expect(tr, `${meta.code} missing template ${tpl.id}`).toBeDefined()
          expect(tr.name.trim().length, `${meta.code} empty name for ${tpl.id}`).toBeGreaterThan(0)
          expect(tr.tagline.trim().length, `${meta.code} empty tagline for ${tpl.id}`).toBeGreaterThan(0)
          expect(tr.unitLabel.trim().length, `${meta.code} empty unitLabel for ${tpl.id}`).toBeGreaterThan(0)
          expect(tr.keywords.length, `${meta.code} empty keywords for ${tpl.id}`).toBeGreaterThan(0)
          expect(tr.initialHint.trim().length, `${meta.code} empty initialHint for ${tpl.id}`).toBeGreaterThan(0)
          expect(tr.fixedHint.trim().length, `${meta.code} empty fixedHint for ${tpl.id}`).toBeGreaterThan(0)
          expect(tr.typicalPaybackHint.trim().length, `${meta.code} empty payback hint for ${tpl.id}`).toBeGreaterThan(0)
          expect(tr.entrepreneurTip.trim().length, `${meta.code} empty tip for ${tpl.id}`).toBeGreaterThan(0)

          if (NON_HAN_LOCALES.has(meta.code)) {
            const tplBlob = [
              tr.name,
              tr.tagline,
              tr.unitLabel,
              ...tr.keywords,
              tr.initialLabel ?? '',
              tr.initialHint,
              tr.fixedLabel ?? '',
              tr.fixedHint,
              tr.priceLabel ?? '',
              tr.priceHint ?? '',
              tr.variableLabel ?? '',
              tr.variableHint ?? '',
              tr.volumeLabel ?? '',
              tr.volumeHint ?? '',
              tr.typicalPaybackHint,
              tr.entrepreneurTip,
            ].join(' ')
            expect(
              HAN_CHAR_RE.test(tplBlob),
              `${meta.code} template ${tpl.id} contains leftover Han chars`,
            ).toBe(false)
          }

          for (const item of tpl.customItems) {
            const itemTr = tr.customItems?.[item.id]
            expect(
              itemTr,
              `${meta.code} missing customItem ${tpl.id}.${item.id}`,
            ).toBeDefined()
            expect(itemTr!.name.trim().length).toBeGreaterThan(0)
            if (NON_HAN_LOCALES.has(meta.code)) {
              expect(
                HAN_CHAR_RE.test(`${itemTr!.name} ${itemTr!.note ?? ''}`),
                `${meta.code} customItem ${tpl.id}.${item.id} contains Han chars`,
              ).toBe(false)
            }
          }
        }
        expect(Object.keys(bundle.templates).length).toBeGreaterThanOrEqual(
          expectedTemplateIds.length,
        )
      }

      // 4. Smoke-test engine, goal seek, and formatters in every locale
      const coffeeBase = BUILTIN_TEMPLATES[0]
      const localizedCoffee = localizeTemplate(coffeeBase, meta.code, bundle.templates)
      const res = calculateRoi(localizedCoffee, meta.code)
      expect(res.verdict.headline.length).toBeGreaterThan(0)
      expect(res.verdict.summary.length).toBeGreaterThan(0)
      expect(res.levers.length).toBe(4)

      const gs = solveForTargetPayback(localizedCoffee, 6, meta.code)
      expect(gs.note.length).toBeGreaterThan(0)

      expect(formatCurrency(180_000, true, 'USD', meta.code).length).toBeGreaterThan(0)
      expect(formatNumber(125_000, meta.code).length).toBeGreaterThan(0)
      expect(formatPayback(4.5, 4.5, 12, meta.code).main.length).toBeGreaterThan(0)
    }
  }, 30_000)

  it('relocalizeScenarioInput preserves numeric edits and custom project names across language switches', async () => {
    const coffee = BUILTIN_TEMPLATES[0]
    const enBundle = await loadLocaleBundle('en')
    const edited = {
      ...coffee,
      unitPrice: 42,
      monthlyVolume: 5_000,
    }
    const switched = relocalizeScenarioInput(
      edited,
      coffee,
      'zh-CN',
      'en',
      {},
      enBundle.templates,
      enBundle.messages,
    )
    expect(switched.unitPrice).toBe(42)
    expect(switched.monthlyVolume).toBe(5_000)
    expect(switched.name).toBe(enBundle.templates[coffee.id].name)
    expect(switched.labels.unitLabel).toBe(enBundle.templates[coffee.id].unitLabel)

    // Custom renamed project stays preserved
    const renamed = { ...edited, name: 'My Dream Cafe' }
    const switchedRenamed = relocalizeScenarioInput(
      renamed,
      coffee,
      'zh-CN',
      'en',
      {},
      enBundle.templates,
      enBundle.messages,
    )
    expect(switchedRenamed.name).toBe('My Dream Cafe')
  })
})
