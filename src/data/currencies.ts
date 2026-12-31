import type { RoiScenarioInput, SliderRangeConfig } from '../types/roi'

export type CurrencyCode =
  | 'CNY'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'HKD'
  | 'TWD'
  | 'SGD'
  | 'AUD'
  | 'CAD'
  | 'KRW'
  | 'AED'

export interface CurrencyInfo {
  code: CurrencyCode
  name: string
  symbol: string
  /** 用于表格/输入后缀（例如 元、USD、円） */
  unitName: string
  /** 1 单位该货币折合人民币参考汇率 */
  rateToCny: number
  /** 紧凑数字风格：zh 用 万/亿，en 用 K/M/B */
  compactStyle: 'zh' | 'en'
  /** 小额单价保留小数位（日元/韩元无小数） */
  decimals: 0 | 2
}

export const CURRENCIES: readonly CurrencyInfo[] = [
  { code: 'CNY', name: '人民币', symbol: '¥', unitName: '元', rateToCny: 1, compactStyle: 'zh', decimals: 2 },
  { code: 'USD', name: '美元', symbol: '$', unitName: 'USD', rateToCny: 7.25, compactStyle: 'en', decimals: 2 },
  { code: 'EUR', name: '欧元', symbol: '€', unitName: 'EUR', rateToCny: 7.85, compactStyle: 'en', decimals: 2 },
  { code: 'GBP', name: '英镑', symbol: '£', unitName: 'GBP', rateToCny: 9.15, compactStyle: 'en', decimals: 2 },
  { code: 'JPY', name: '日元', symbol: 'JP¥', unitName: '日元', rateToCny: 0.048, compactStyle: 'en', decimals: 0 },
  { code: 'HKD', name: '港币', symbol: 'HK$', unitName: 'HKD', rateToCny: 0.93, compactStyle: 'zh', decimals: 2 },
  { code: 'TWD', name: '新台币', symbol: 'NT$', unitName: 'TWD', rateToCny: 0.225, compactStyle: 'zh', decimals: 0 },
  { code: 'SGD', name: '新加坡元', symbol: 'S$', unitName: 'SGD', rateToCny: 5.4, compactStyle: 'en', decimals: 2 },
  { code: 'AUD', name: '澳元', symbol: 'A$', unitName: 'AUD', rateToCny: 4.7, compactStyle: 'en', decimals: 2 },
  { code: 'CAD', name: '加元', symbol: 'C$', unitName: 'CAD', rateToCny: 5.2, compactStyle: 'en', decimals: 2 },
  { code: 'KRW', name: '韩元', symbol: '₩', unitName: '韩元', rateToCny: 0.0052, compactStyle: 'en', decimals: 0 },
  { code: 'AED', name: '阿联酋迪拉姆', symbol: 'AED ', unitName: 'AED', rateToCny: 1.97, compactStyle: 'en', decimals: 2 },
] as const

const CURRENCY_MAP = new Map<CurrencyCode, CurrencyInfo>(
  CURRENCIES.map((c) => [c.code, c]),
)

export const DEFAULT_CURRENCY: CurrencyCode = 'CNY'

export function getCurrency(code?: CurrencyCode): CurrencyInfo {
  return CURRENCY_MAP.get(code ?? DEFAULT_CURRENCY) ?? CURRENCIES[0]
}

export function getConversionFactor(from: CurrencyCode, to: CurrencyCode): number {
  if (from === to) return 1
  const f = getCurrency(from)
  const t = getCurrency(to)
  return f.rateToCny / t.rateToCny
}

function roundForCurrency(value: number, target: CurrencyInfo): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  if (target.decimals === 0) {
    if (value >= 100_000) return Math.round(value / 100) * 100
    if (value >= 10_000) return Math.round(value / 10) * 10
    return Math.round(value)
  }
  if (value >= 100_000) return Math.round(value / 100) * 100
  if (value >= 10_000) return Math.round(value / 10) * 10
  if (value >= 200) return Math.round(value)
  if (value >= 20) return Math.round(value * 10) / 10
  return Math.round(value * 100) / 100
}

function niceStepForValue(max: number, decimals: 0 | 2): number {
  if (max <= 20) return decimals === 0 ? 1 : 0.5
  if (max <= 100) return 1
  if (max <= 500) return 5
  if (max <= 2_000) return 10
  if (max <= 10_000) return 50
  if (max <= 50_000) return 200
  if (max <= 200_000) return 1_000
  if (max <= 1_000_000) return 5_000
  if (max <= 10_000_000) return 50_000
  return 200_000
}

function scaleMoneyRange(
  value: number,
  floorCny: number,
  target: CurrencyInfo,
  mult = 3.2,
): SliderRangeConfig {
  const floorInTarget = floorCny / target.rateToCny
  const rawMax = Math.max(floorInTarget, value * mult)
  const step = niceStepForValue(rawMax, target.decimals)
  const roundedMax = Math.ceil(rawMax / step) * step
  return { min: 0, max: roundedMax, step }
}

export function convertAmount(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
): number {
  if (from === to) return amount
  const target = getCurrency(to)
  return roundForCurrency(amount * getConversionFactor(from, to), target)
}

/**
 * 将整个 ROI 场景方案从当前货币转换到目标货币：
 * - keepRawNumbers = false（默认）：按参考汇率等值换算全部金额字段与滑块区间（百分比与单量不变）
 * - keepRawNumbers = true：保留所有数字不变，仅切换货币标识
 */
export function convertScenarioCurrency(
  input: RoiScenarioInput,
  targetCode: CurrencyCode,
  keepRawNumbers = false,
): RoiScenarioInput {
  const fromCode = input.currencyCode ?? DEFAULT_CURRENCY
  if (fromCode === targetCode) {
    return input.currencyCode === targetCode ? input : { ...input, currencyCode: targetCode }
  }

  if (keepRawNumbers) {
    return {
      ...input,
      currencyCode: targetCode,
    }
  }

  const target = getCurrency(targetCode)
  const factor = getConversionFactor(fromCode, targetCode)

  const initialInvestment = roundForCurrency(input.initialInvestment * factor, target)
  const monthlyFixedCost = roundForCurrency(input.monthlyFixedCost * factor, target)
  const unitPrice = roundForCurrency(input.unitPrice * factor, target)
  const unitVariableCost = roundForCurrency(input.unitVariableCost * factor, target)
  const cac = roundForCurrency(input.cac * factor, target)

  const customItems = input.customItems.map((item) => {
    if (item.category === 'revenue_percent') return { ...item }
    return {
      ...item,
      amount: roundForCurrency(item.amount * factor, target),
    }
  })

  return {
    ...input,
    currencyCode: targetCode,
    initialInvestment,
    monthlyFixedCost,
    unitPrice,
    unitVariableCost,
    cac,
    customItems,
    ranges: {
      initialInvestment: scaleMoneyRange(initialInvestment, 20_000, target, 3.2),
      monthlyFixedCost: scaleMoneyRange(monthlyFixedCost, 10_000, target, 3.2),
      unitPrice: scaleMoneyRange(unitPrice, 50, target, 3.5),
      unitVariableCost: scaleMoneyRange(
        unitVariableCost,
        Math.max(20, input.unitPrice * 0.8),
        target,
        3.5,
      ),
      monthlyVolume: { ...input.ranges.monthlyVolume },
    },
  }
}
