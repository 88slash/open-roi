import type {
  BusinessModelType,
  CapitalTier,
  CustomLineItem,
  IndustryTemplate,
  RoiInputLabels,
  SliderRangeConfig,
} from '../types/roi'

interface TemplateSeed {
  id: string
  name: string
  categoryId: string
  tagline: string
  icon: string
  keywords: string[]
  businessModel: BusinessModelType
  initialInvestment: number
  monthlyFixedCost: number
  unitPrice: number
  unitVariableCost: number
  monthlyVolume: number
  horizonMonths?: number
  rampUpMonths?: number
  rampStartRatio?: number
  monthlyGrowthRate?: number
  maxMonthlyCapacity?: number
  platformFeeRate?: number
  refundRate?: number
  marketingPercentOfRevenue?: number
  cac?: number
  monthlyChurnRate?: number
  initialSubscribers?: number
  effectiveTaxRate?: number
  annualDiscountRate?: number
  customItems?: CustomLineItem[]
  unitLabel: string
  initialLabel?: string
  initialHint: string
  fixedLabel?: string
  fixedHint: string
  priceLabel?: string
  priceHint?: string
  variableLabel?: string
  variableHint?: string
  volumeLabel?: string
  volumeHint?: string
  typicalPaybackHint: string
  entrepreneurTip: string
}

function niceStep(max: number): number {
  if (max <= 50) return 1
  if (max <= 200) return 5
  if (max <= 1_000) return 10
  if (max <= 5_000) return 50
  if (max <= 20_000) return 200
  if (max <= 100_000) return 1_000
  if (max <= 500_000) return 5_000
  if (max <= 2_000_000) return 10_000
  return 50_000
}

function makeRange(value: number, floorMax: number, mult = 3.5): SliderRangeConfig {
  const rawMax = Math.max(floorMax, value * mult)
  const step = niceStep(rawMax)
  const roundedMax = Math.ceil(rawMax / step) * step
  return { min: 0, max: roundedMax, step }
}

function inferTier(initial: number): CapitalTier {
  if (initial <= 10_000) return 'micro'
  if (initial <= 100_000) return 'starter'
  if (initial <= 500_000) return 'standard'
  return 'scale'
}

export function defineTemplate(seed: TemplateSeed): IndustryTemplate {
  const isSub = seed.businessModel === 'subscription'
  const isTraffic = seed.businessModel === 'traffic'

  const labels: RoiInputLabels = {
    unitLabel: seed.unitLabel,
    initialLabel: seed.initialLabel ?? '启动一次花多少',
    initialHint: seed.initialHint,
    fixedLabel: seed.fixedLabel ?? '每月固定开销',
    fixedHint: seed.fixedHint,
    priceLabel:
      seed.priceLabel ??
      (isSub ? '月订阅定价' : isTraffic ? '单次变现收入' : `每${seed.unitLabel}卖多少钱`),
    priceHint:
      seed.priceHint ??
      (isSub ? '单个付费用户每月支付的费用' : `客户每买一${seed.unitLabel}实际支付的平均价格`),
    variableLabel:
      seed.variableLabel ??
      (isSub ? '单用户月成本' : `每${seed.unitLabel}直接成本`),
    variableHint:
      seed.variableHint ??
      (isSub ? 'API算力/服务器/人工服务等随用户增长的成本' : `原料/采购/包装/发货等每卖出一${seed.unitLabel}就产生的成本`),
    volumeLabel:
      seed.volumeLabel ??
      (isSub
        ? `每月新增付费${seed.unitLabel}`
        : `预计每月卖多少${seed.unitLabel}`),
    volumeHint:
      seed.volumeHint ??
      (isSub
        ? '爬坡完成后每个月新转化的付费用户数（老用户自动按留存续费）'
        : `度过初期爬坡后，稳定期平均每个月的${seed.unitLabel}量`),
  }

  return {
    id: seed.id,
    name: seed.name,
    categoryId: seed.categoryId,
    tagline: seed.tagline,
    icon: seed.icon,
    keywords: seed.keywords,
    capitalTier: inferTier(seed.initialInvestment),
    businessModel: seed.businessModel,
    initialInvestment: seed.initialInvestment,
    monthlyFixedCost: seed.monthlyFixedCost,
    unitPrice: seed.unitPrice,
    unitVariableCost: seed.unitVariableCost,
    monthlyVolume: seed.monthlyVolume,
    horizonMonths: seed.horizonMonths ?? (seed.initialInvestment >= 150_000 ? 24 : 12),
    rampUpMonths: seed.rampUpMonths ?? 3,
    rampStartRatio: seed.rampStartRatio ?? 0.45,
    monthlyGrowthRate: seed.monthlyGrowthRate ?? 2,
    maxMonthlyCapacity: seed.maxMonthlyCapacity ?? 0,
    platformFeeRate: seed.platformFeeRate ?? 0.6,
    refundRate: seed.refundRate ?? 1.5,
    marketingPercentOfRevenue: seed.marketingPercentOfRevenue ?? 3,
    cac: seed.cac ?? 0,
    monthlyChurnRate: seed.monthlyChurnRate ?? (isSub ? 7 : 0),
    initialSubscribers: seed.initialSubscribers ?? 0,
    effectiveTaxRate: seed.effectiveTaxRate ?? 3,
    annualDiscountRate: seed.annualDiscountRate ?? 4,
    customItems: seed.customItems ?? [],
    labels,
    ranges: {
      initialInvestment: makeRange(seed.initialInvestment, 20_000, 3.2),
      monthlyFixedCost: makeRange(seed.monthlyFixedCost, 10_000, 3.2),
      unitPrice: makeRange(seed.unitPrice, 50, 3.5),
      unitVariableCost: makeRange(seed.unitVariableCost, Math.max(20, seed.unitPrice * 0.8), 3.5),
      monthlyVolume: makeRange(seed.monthlyVolume, 50, 3.5),
    },
    typicalPaybackHint: seed.typicalPaybackHint,
    entrepreneurTip: seed.entrepreneurTip,
  }
}
