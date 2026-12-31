import { DEFAULT_CURRENCY, getCurrency, type CurrencyCode } from '../data/currencies'
import { DEFAULT_LOCALE, formatMessage, getLocaleMeta, getMessagesSync, type LocaleCode } from '../i18n'

function trimTrailingZeros(str: string): string {
  return str.replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')
}

function formatCjkCompact(
  abs: number,
  sign: string,
  symbol: string,
  units: { trillion: string; hundredMillion: string; tenThousand: string },
): string {
  if (abs >= 1_000_000_000_000) {
    return `${sign}${symbol}${trimTrailingZeros((abs / 1_000_000_000_000).toFixed(2))}${units.trillion}`
  }
  if (abs >= 100_000_000) {
    return `${sign}${symbol}${trimTrailingZeros((abs / 100_000_000).toFixed(2))}${units.hundredMillion}`
  }
  if (abs >= 10_000) {
    const wan = abs / 10_000
    return `${sign}${symbol}${wan >= 100 ? wan.toFixed(1) : trimTrailingZeros(wan.toFixed(2))}${units.tenThousand}`
  }
  return ''
}

function formatEnCompact(abs: number, sign: string, symbol: string): string {
  if (abs >= 1_000_000_000) {
    return `${sign}${symbol}${trimTrailingZeros((abs / 1_000_000_000).toFixed(2))}B`
  }
  if (abs >= 1_000_000) {
    return `${sign}${symbol}${trimTrailingZeros((abs / 1_000_000).toFixed(2))}M`
  }
  if (abs >= 1_000) {
    const k = abs / 1_000
    return `${sign}${symbol}${k >= 100 ? k.toFixed(1) : trimTrailingZeros(k.toFixed(2))}K`
  }
  return ''
}

function formatIntlCompact(abs: number, sign: string, symbol: string, intlLocale: string): string {
  if (abs < 1_000) return ''
  try {
    const formatted = new Intl.NumberFormat(intlLocale, {
      notation: 'compact',
      maximumFractionDigits: abs >= 100_000_000 ? 2 : abs >= 100_000 ? 1 : 2,
    })
      .format(abs)
      .replace(/\u200f/g, '')
    return `${sign}${symbol}${formatted}`
  } catch {
    return formatEnCompact(abs, sign, symbol)
  }
}

function getNumberFormatter(intlLocale: string, maxDecimals: number): Intl.NumberFormat {
  try {
    return new Intl.NumberFormat(intlLocale, { maximumFractionDigits: maxDecimals })
  } catch {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: maxDecimals })
  }
}

export function formatCurrency(
  value: number,
  compact = false,
  currencyCode: CurrencyCode = DEFAULT_CURRENCY,
  locale?: LocaleCode,
): string {
  const cur = getCurrency(currencyCode)
  if (!Number.isFinite(value)) return `${cur.symbol}0`
  const sign = value < 0 ? '-' : ''
  const abs = Math.abs(value)

  // Preserve legacy currency-based compact behavior when caller omits explicit locale
  if (compact) {
    if (!locale) {
      if (cur.compactStyle === 'zh') {
        const res = formatCjkCompact(abs, sign, cur.symbol, {
          trillion: '万亿',
          hundredMillion: '亿',
          tenThousand: '万',
        })
        if (res) return res
      } else {
        const res = formatEnCompact(abs, sign, cur.symbol)
        if (res) return res
      }
    } else {
      const meta = getLocaleMeta(locale)
      if (meta.compactStyle === 'zh-hans') {
        const res = formatCjkCompact(abs, sign, cur.symbol, {
          trillion: '万亿',
          hundredMillion: '亿',
          tenThousand: '万',
        })
        if (res) return res
      } else if (meta.compactStyle === 'zh-hant' || meta.compactStyle === 'ja') {
        const res = formatCjkCompact(abs, sign, cur.symbol, {
          trillion: '兆',
          hundredMillion: meta.compactStyle === 'ja' ? '億' : '億',
          tenThousand: meta.compactStyle === 'ja' ? '万' : '萬',
        })
        if (res) return res
      } else if (meta.compactStyle === 'ko') {
        const res = formatCjkCompact(abs, sign, cur.symbol, {
          trillion: '조',
          hundredMillion: '억',
          tenThousand: '만',
        })
        if (res) return res
      } else if (meta.compactStyle === 'en') {
        const res = formatEnCompact(abs, sign, cur.symbol)
        if (res) return res
      } else {
        const res = formatIntlCompact(abs, sign, cur.symbol, meta.intlLocale)
        if (res) return res
      }
    }
  }

  const intlTag = locale ? getLocaleMeta(locale).intlLocale : 'en-US'
  const nf = getNumberFormatter(intlTag, cur.decimals === 0 || abs >= 100 ? 0 : cur.decimals)
  const numVal = cur.decimals === 0 || abs >= 100 ? Math.round(abs) : Number(abs.toFixed(cur.decimals))
  return `${sign}${cur.symbol}${nf.format(numVal)}`
}

export function formatCurrencyExact(
  value: number,
  currencyCode: CurrencyCode = DEFAULT_CURRENCY,
  locale?: LocaleCode,
): string {
  const cur = getCurrency(currencyCode)
  if (!Number.isFinite(value)) return `${cur.symbol}0`
  const sign = value < 0 ? '-' : ''
  const abs = Math.abs(value)
  if (abs >= 100_000_000) {
    return formatCurrency(value, true, currencyCode, locale)
  }
  const intlTag = locale ? getLocaleMeta(locale).intlLocale : 'en-US'
  if (cur.decimals === 0) {
    return `${sign}${cur.symbol}${getNumberFormatter(intlTag, 0).format(Math.round(abs))}`
  }
  if (abs < 1_000) {
    return `${sign}${cur.symbol}${getNumberFormatter(intlTag, 2).format(Number(abs.toFixed(2)))}`
  }
  return `${sign}${cur.symbol}${getNumberFormatter(intlTag, 0).format(Math.round(abs))}`
}

export function formatPercent(value: number | null, signed = false): string {
  if (value === null || !Number.isFinite(value)) return '—'
  const prefix = signed && value > 0 ? '+' : ''
  const fixed = Math.abs(value) >= 100 ? value.toFixed(0) : value.toFixed(1)
  return `${prefix}${fixed}%`
}

export function formatPayback(
  paybackMonth: number | null,
  projectedPaybackMonth: number | null,
  horizonMonths: number,
  locale: LocaleCode = DEFAULT_LOCALE,
): { main: string; sub: string } {
  const f = getMessagesSync(locale).format
  if (paybackMonth !== null) {
    if (paybackMonth <= 0.2) {
      return { main: f.firstMonthProfit, sub: f.firstMonthProfitSub }
    }
    const days = Math.max(1, Math.round(paybackMonth * 30))
    return {
      main: formatMessage(f.paybackMain, { months: paybackMonth.toFixed(1) }),
      sub: formatMessage(f.paybackSub, { days }),
    }
  }
  if (projectedPaybackMonth !== null) {
    return {
      main: formatMessage(f.paybackOverHorizon, { months: horizonMonths }),
      sub: formatMessage(f.paybackOverHorizonSub, {
        projected: projectedPaybackMonth.toFixed(1),
      }),
    }
  }
  return {
    main: f.paybackHard,
    sub: f.paybackHardSub,
  }
}

export function formatNumber(value: number, locale: LocaleCode = DEFAULT_LOCALE): string {
  if (!Number.isFinite(value)) return '0'
  const sign = value < 0 ? '-' : ''
  const abs = Math.abs(value)
  const meta = getLocaleMeta(locale)

  if (meta.compactStyle === 'zh-hans') {
    if (abs >= 1_000_000_000_000) {
      return `${sign}${(abs / 1_000_000_000_000).toFixed(1).replace(/\.0$/, '')}万亿`
    }
    if (abs >= 100_000_000) {
      return `${sign}${trimTrailingZeros((abs / 100_000_000).toFixed(2))}亿`
    }
    if (abs >= 10_000) {
      return `${sign}${(abs / 10_000).toFixed(1).replace(/\.0$/, '')}万`
    }
  } else if (meta.compactStyle === 'zh-hant' || meta.compactStyle === 'ja') {
    const tUnit = '兆'
    const hUnit = '億'
    const wUnit = meta.compactStyle === 'ja' ? '万' : '萬'
    if (abs >= 1_000_000_000_000) {
      return `${sign}${(abs / 1_000_000_000_000).toFixed(1).replace(/\.0$/, '')}${tUnit}`
    }
    if (abs >= 100_000_000) {
      return `${sign}${trimTrailingZeros((abs / 100_000_000).toFixed(2))}${hUnit}`
    }
    if (abs >= 10_000) {
      return `${sign}${(abs / 10_000).toFixed(1).replace(/\.0$/, '')}${wUnit}`
    }
  } else if (meta.compactStyle === 'ko') {
    if (abs >= 1_000_000_000_000) {
      return `${sign}${(abs / 1_000_000_000_000).toFixed(1).replace(/\.0$/, '')}조`
    }
    if (abs >= 100_000_000) {
      return `${sign}${trimTrailingZeros((abs / 100_000_000).toFixed(2))}억`
    }
    if (abs >= 10_000) {
      return `${sign}${(abs / 10_000).toFixed(1).replace(/\.0$/, '')}만`
    }
  } else if (abs >= 10_000) {
    const res = formatIntlCompact(abs, sign, '', meta.intlLocale)
    if (res) return res
  }

  if (abs < 10 && abs % 1 !== 0) {
    return `${sign}${abs.toFixed(1)}`
  }
  const intlTag = locale === DEFAULT_LOCALE ? 'en-US' : meta.intlLocale
  return `${sign}${getNumberFormatter(intlTag, 0).format(Math.round(abs))}`
}

/**
 * 为手动输入超出默认上限的值计算一个稳定、干净的滑块上限，
 * 并在拖动过程中锁定不变，彻底杜绝滑块越拖越大的正反馈爆炸。
 */
export function computeStableSliderMax(baseMax: number, committedValue: number): number {
  const safeBase = Math.max(1, baseMax)
  if (!Number.isFinite(committedValue) || committedValue <= safeBase) {
    return safeBase
  }
  const target = Math.min(100_000_000_000, committedValue * 2)
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1, target)))
  return Math.ceil(target / magnitude) * magnitude
}

export function computeAdaptiveStep(baseStep: number, sliderMax: number): number {
  const raw = sliderMax / 250
  if (raw <= baseStep) return baseStep
  const magnitude = 10 ** Math.floor(Math.log10(raw))
  const normalized = raw / magnitude
  const nice = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10
  return Math.max(baseStep, nice * magnitude)
}
