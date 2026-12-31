import { DEFAULT_CURRENCY } from '../data/currencies'
import { DEFAULT_LOCALE, formatMessage, getLocaleMeta, getMessagesSync, type LocaleCode } from '../i18n'
import { formatCurrencyExact } from '../utils/format'
import { calculateRoi } from './roiEngine'
import type { RoiScenarioInput } from '../types/roi'

export interface GoalSeekResult {
  achievable: boolean
  requiredMonthlyVolume: number | null
  requiredDailyVolume: number | null
  requiredUnitPrice: number | null
  note: string
}

/**
 * 反向求解：在给定目标回本月数下，需要达到的月销量（或月新增付费用户数）和所需定价
 */
export function solveForTargetPayback(
  input: RoiScenarioInput,
  targetMonths: number,
  locale: LocaleCode = DEFAULT_LOCALE,
): GoalSeekResult {
  const msgs = getMessagesSync(locale)
  const intlTag = getLocaleMeta(locale).intlLocale
  const safeTarget = Math.max(1, Math.min(input.horizonMonths, targetMonths))

  // 1) 二分求解所需月销量
  let requiredVolume: number | null = null
  const maxVolumeSearch =
    input.maxMonthlyCapacity > 0
      ? input.maxMonthlyCapacity
      : Math.max(input.monthlyVolume * 25, 50_000)

  const checkVolume = (vol: number): boolean => {
    const res = calculateRoi({ ...input, monthlyVolume: vol }, locale)
    return res.paybackMonth !== null && res.paybackMonth <= safeTarget
  }

  if (checkVolume(0.01)) {
    requiredVolume = 0
  } else if (checkVolume(maxVolumeSearch)) {
    let lo = 0
    let hi = maxVolumeSearch
    for (let i = 0; i < 36; i += 1) {
      const mid = (lo + hi) / 2
      if (checkVolume(mid)) {
        hi = mid
      } else {
        lo = mid
      }
    }
    requiredVolume = Math.ceil(hi * 10) / 10
  }

  // 2) 二分求解在当前销量下，所需客单价
  let requiredPrice: number | null = null
  if (input.monthlyVolume > 0) {
    const maxPriceSearch = Math.max(input.unitPrice * 15, 200_000)
    const checkPrice = (price: number): boolean => {
      const res = calculateRoi({ ...input, unitPrice: price }, locale)
      return res.paybackMonth !== null && res.paybackMonth <= safeTarget
    }

    if (checkPrice(0)) {
      requiredPrice = 0
    } else if (checkPrice(maxPriceSearch)) {
      let lo = 0
      let hi = maxPriceSearch
      for (let i = 0; i < 36; i += 1) {
        const mid = (lo + hi) / 2
        if (checkPrice(mid)) {
          hi = mid
        } else {
          lo = mid
        }
      }
      requiredPrice = Math.ceil(hi * 10) / 10
    }
  }

  const achievable = requiredVolume !== null || requiredPrice !== null
  const unit = input.labels.unitLabel || msgs.common.defaultUnit
  const currency = input.currencyCode ?? DEFAULT_CURRENCY
  const fmtInt = (v: number) => {
    try {
      return new Intl.NumberFormat(intlTag, { maximumFractionDigits: 0 }).format(v)
    } catch {
      return v.toLocaleString('en-US')
    }
  }

  let note: string
  if (!achievable) {
    note = formatMessage(msgs.goalSeek.unachievable, { target: safeTarget })
  } else if (requiredVolume !== null && requiredPrice !== null) {
    note = formatMessage(msgs.goalSeek.bothPaths, {
      target: safeTarget,
      volume: fmtInt(Math.ceil(requiredVolume)),
      unit,
      price: formatCurrencyExact(requiredPrice, currency, locale),
    })
  } else if (requiredVolume !== null) {
    note = formatMessage(msgs.goalSeek.volumeOnly, {
      target: safeTarget,
      volume: fmtInt(Math.ceil(requiredVolume)),
      unit,
    })
  } else {
    note = formatMessage(msgs.goalSeek.priceOnly, {
      target: safeTarget,
      price: formatCurrencyExact(requiredPrice ?? 0, currency, locale),
    })
  }

  return {
    achievable,
    requiredMonthlyVolume: requiredVolume,
    requiredDailyVolume: requiredVolume !== null ? requiredVolume / 30 : null,
    requiredUnitPrice: requiredPrice,
    note,
  }
}

/**
 * 反向求解：为了在测算周期内净赚 targetNetProfit 元，需要达到的月销量
 */
export function solveVolumeForTargetProfit(
  input: RoiScenarioInput,
  targetNetProfit: number,
): number | null {
  const maxVolumeSearch =
    input.maxMonthlyCapacity > 0
      ? input.maxMonthlyCapacity
      : Math.max(input.monthlyVolume * 25, 100_000)

  const check = (vol: number): boolean => {
    const res = calculateRoi({ ...input, monthlyVolume: vol })
    return res.totalNetProfit >= targetNetProfit
  }

  if (check(0)) return 0
  if (!check(maxVolumeSearch)) return null

  let lo = 0
  let hi = maxVolumeSearch
  for (let i = 0; i < 36; i += 1) {
    const mid = (lo + hi) / 2
    if (check(mid)) hi = mid
    else lo = mid
  }
  return Math.ceil(hi)
}
