import type { CurrencyCode } from '../data/currencies'

export type BusinessModelType = 'transactional' | 'subscription' | 'traffic'

export type CustomItemCategory =
  | 'initial'
  | 'fixed_monthly'
  | 'variable_per_unit'
  | 'revenue_percent'
  | 'extra_revenue'

export type CapitalTier = 'micro' | 'starter' | 'standard' | 'scale'

export interface CustomLineItem {
  id: string
  name: string
  category: CustomItemCategory
  /** 元（initial / fixed_monthly / variable_per_unit / extra_revenue）或百分比 0~100（revenue_percent） */
  amount: number
  enabled: boolean
  /** 生效起始月（1-indexed，默认 1；对 initial 可选，0 代表启动期） */
  startMonth?: number
  /** 生效结束月（可选，留空表示持续到测算期末） */
  endMonth?: number
  note?: string
}

export interface SliderRangeConfig {
  min: number
  max: number
  step: number
}

export interface RoiInputLabels {
  unitLabel: string
  initialLabel: string
  initialHint: string
  fixedLabel: string
  fixedHint: string
  priceLabel: string
  priceHint: string
  variableLabel: string
  variableHint: string
  volumeLabel: string
  volumeHint: string
}

export interface RoiScenarioInput {
  id: string
  name: string
  categoryId: string
  tagline: string
  businessModel: BusinessModelType
  /** 计价货币，默认 CNY（人民币） */
  currencyCode?: CurrencyCode
  /** 一次性启动投入 */
  initialInvestment: number
  /** 每月固定硬支出（元/月） */
  monthlyFixedCost: number
  /** 客单价 / 月订阅价 / 单次变现价（元） */
  unitPrice: number
  /** 每单直接变动成本（元/单，或每活跃用户月成本） */
  unitVariableCost: number
  /** 稳定期月销量 / 月新增付费用户数 / 月接单或千次曝光数 */
  monthlyVolume: number

  /** 测算周期（月），常见 6 / 12 / 24 / 36 */
  horizonMonths: number
  /** 爬坡期月数（0~12），前 N 个月产能/客流渐进达标 */
  rampUpMonths: number
  /** 首月爬坡起步系数（0.1 ~ 1.0，例如 0.45 代表第 1 个月达到目标量的 45%） */
  rampStartRatio: number
  /** 稳定后月自然复合增长率（%，例如 3 代表每月 +3%） */
  monthlyGrowthRate: number
  /** 月产能/流量上限（0 代表不限制） */
  maxMonthlyCapacity: number

  /** 平台抽佣 / 支付手续费率（%，0~80） */
  platformFeeRate: number
  /** 退货 / 退款 / 坏账率（%，0~80） */
  refundRate: number
  /** 广告投流 / 营销费用占营收比（%，0~80） */
  marketingPercentOfRevenue: number
  /** 单客获客成本 CAC（元/新客，订阅/电商拉新场景） */
  cac: number
  /** 月用户流失率 Churn（%，仅 subscription 模式生效） */
  monthlyChurnRate: number
  /** 初始已有付费用户数（仅 subscription 模式生效） */
  initialSubscribers: number

  /** 综合税负率（%，按盈利税前利润计提） */
  effectiveTaxRate: number
  /** 资金机会成本 / 年化折现率（%，用于计算 NPV） */
  annualDiscountRate: number

  /** 自由扩展收支明细（可随时增删启停） */
  customItems: CustomLineItem[]

  /** 前台人性化文案 */
  labels: RoiInputLabels

  /** 滑块推荐区间 */
  ranges: {
    initialInvestment: SliderRangeConfig
    monthlyFixedCost: SliderRangeConfig
    unitPrice: SliderRangeConfig
    unitVariableCost: SliderRangeConfig
    monthlyVolume: SliderRangeConfig
  }
}

export interface IndustryTemplate extends RoiScenarioInput {
  icon: string
  keywords: string[]
  capitalTier: CapitalTier
  typicalPaybackHint: string
  entrepreneurTip: string
  /** 是否为用户自行保存的模板 */
  isUserCustom?: boolean
}

export interface IndustryCategory {
  id: string
  name: string
  shortName: string
  description: string
  accent: string
  icon: string
}

export interface MonthlyCashflowPoint {
  month: number
  activeUnits: number
  newUnits: number
  grossRevenue: number
  refundLoss: number
  extraRevenue: number
  netRevenue: number
  directVariableCost: number
  platformFeeCost: number
  marketingCost: number
  fixedCost: number
  initialOutflow: number
  grossProfit: number
  grossMargin: number
  ebit: number
  tax: number
  netProfit: number
  cumulativeCashFlow: number
  cumulativeRevenue: number
  cumulativeTotalCost: number
}

export interface SaasUnitMetrics {
  ltv: number
  cac: number
  ltvToCac: number | null
  cacPaybackMonths: number | null
  steadyStateMrr: number
  endingActiveUsers: number
}

export interface ScenarioSnapshot {
  label: string
  totalNetProfit: number
  roiOnPeakCapital: number
  paybackMonth: number | null
  projectedPaybackMonth: number | null
  peakCapitalRequired: number
  monthlyProfitAtSteadyState: number
}

export interface SensitivityLever {
  id: 'price' | 'volume' | 'variable' | 'fixed'
  title: string
  actionHint: string
  deltaProfit: number
  paybackMonthsSaved: number | null
  newRoi: number
  newPaybackMonth: number | null
}

export type VerdictLevel = 'excellent' | 'healthy' | 'caution' | 'danger'

export interface RoiVerdict {
  level: VerdictLevel
  badge: string
  headline: string
  summary: string
  warnings: string[]
}

export interface RoiCalculationResult {
  monthly: MonthlyCashflowPoint[]
  initialTotalOutflow: number
  peakCapitalRequired: number
  workingCapitalBuffer: number
  totalRevenue: number
  totalCost: number
  totalNetProfit: number
  /** 以峰值最大资金占用为分母的真实资金 ROI（%） */
  roiOnPeakCapital: number
  /** 以周期总投入成本为分母的成本利润率（%） */
  roiOnTotalCost: number
  /** 年化 ROI（%） */
  annualizedRoi: number
  /** 测算周期内精确回本月份（小数月），未回本为 null */
  paybackMonth: number | null
  /** 精确回本天数，未回本为 null */
  paybackDays: number | null
  /** 若测算期内未回本，按末月稳态净利推算的预计回本月数 */
  projectedPaybackMonth: number | null
  /** 稳态月净利润 */
  monthlyProfitAtSteadyState: number
  /** 稳态月净营收 */
  monthlyRevenueAtSteadyState: number
  /** 月保本单量（或保本活跃用户数），若单笔亏钱则为 null */
  breakEvenMonthlyUnits: number | null
  /** 日保本单量 */
  breakEvenDailyUnits: number | null
  /** 月保本营收 */
  breakEvenMonthlyRevenue: number | null
  /** 单笔真实贡献毛利 */
  unitContributionMargin: number
  /** 单笔贡献毛利率（%） */
  unitContributionMarginRate: number
  /** 全周期综合毛利率（%） */
  grossMarginRate: number
  /** 全周期综合净利率（%） */
  netMarginRate: number
  /** 净现值 NPV（元） */
  npv: number
  /** 年化内部收益率 IRR（%） */
  irrAnnual: number | null
  /** 订阅型商业模式专属指标 */
  saasMetrics: SaasUnitMetrics | null
  /** 人话结论与体检预警 */
  verdict: RoiVerdict
  /** 悲观 / 基准 / 乐观三情景压力测试 */
  scenarios: {
    conservative: ScenarioSnapshot
    base: ScenarioSnapshot
    optimistic: ScenarioSnapshot
  }
  /** 4 大核心优化杠杆，按额外净利降序排列 */
  levers: SensitivityLever[]
}

export interface SavedPlan {
  id: string
  savedAt: number
  title: string
  input: RoiScenarioInput
}
