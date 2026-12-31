import { describe, expect, it } from 'vitest'
import { CURRENCIES, convertScenarioCurrency } from '../../data/currencies'
import { BUILTIN_TEMPLATES, INDUSTRY_CATEGORIES } from '../../data/templates'
import { computeAdaptiveStep, computeStableSliderMax, formatCurrency, formatNumber } from '../../utils/format'
import { solveForTargetPayback, solveVolumeForTargetProfit } from '../goalSeek'
import { calculateAnnualizedIrr, calculateRoi } from '../roiEngine'
import type { RoiScenarioInput } from '../../types/roi'

function makeBaseInput(overrides: Partial<RoiScenarioInput> = {}): RoiScenarioInput {
  return {
    id: 'test-scenario',
    name: '测试场景',
    categoryId: 'food',
    tagline: '测试',
    businessModel: 'transactional',
    initialInvestment: 100_000,
    monthlyFixedCost: 10_000,
    unitPrice: 100,
    unitVariableCost: 40,
    monthlyVolume: 500,
    horizonMonths: 12,
    rampUpMonths: 0,
    rampStartRatio: 1,
    monthlyGrowthRate: 0,
    maxMonthlyCapacity: 0,
    platformFeeRate: 0,
    refundRate: 0,
    marketingPercentOfRevenue: 0,
    cac: 0,
    monthlyChurnRate: 0,
    initialSubscribers: 0,
    effectiveTaxRate: 0,
    annualDiscountRate: 0,
    customItems: [],
    labels: {
      unitLabel: '单',
      initialLabel: '初期投入',
      initialHint: '',
      fixedLabel: '月固定支出',
      fixedHint: '',
      priceLabel: '单价',
      priceHint: '',
      variableLabel: '变动成本',
      variableHint: '',
      volumeLabel: '月销量',
      volumeHint: '',
    },
    ranges: {
      initialInvestment: { min: 0, max: 500_000, step: 1_000 },
      monthlyFixedCost: { min: 0, max: 100_000, step: 1_000 },
      unitPrice: { min: 0, max: 500, step: 5 },
      unitVariableCost: { min: 0, max: 300, step: 5 },
      monthlyVolume: { min: 0, max: 2_000, step: 10 },
    },
    ...overrides,
  }
}

describe('ROI 高精度逐月财务引擎', () => {
  it('标准交易模型：回本周期、累计净利、峰值资金 ROI、保本单量完全精确', () => {
    const res = calculateRoi(makeBaseInput())

    // 每月毛利 500*(100-40)=30000，扣固定10000 -> 月净利20000
    expect(res.monthly[1].netProfit).toBeCloseTo(20_000, 6)
    expect(res.paybackMonth).toBe(5)
    expect(res.paybackDays).toBe(150)
    expect(res.peakCapitalRequired).toBe(100_000)
    expect(res.workingCapitalBuffer).toBe(0)
    expect(res.totalNetProfit).toBeCloseTo(140_000, 6)
    expect(res.roiOnPeakCapital).toBeCloseTo(140, 6)
    expect(res.unitContributionMargin).toBeCloseTo(60, 6)
    expect(res.breakEvenMonthlyUnits).toBeCloseTo(10_000 / 60, 4)
    expect(res.breakEvenMonthlyRevenue).toBeCloseTo((10_000 / 60) * 100, 2)
  })

  it('爬坡期产生前期亏损时，精准捕获峰值资金需求与过冬周转金', () => {
    const res = calculateRoi(
      makeBaseInput({
        initialInvestment: 50_000,
        monthlyFixedCost: 25_000,
        unitPrice: 100,
        unitVariableCost: 50,
        monthlyVolume: 800, // 满产月毛利 40,000，净利 +15,000
        rampUpMonths: 3,
        rampStartRatio: 0.25, // M1 仅200单 -> 毛利10,000 -> 净亏 -15,000；M2 500单 -> 盈亏平衡
      }),
    )

    expect(res.monthly[1].netProfit).toBeCloseTo(-15_000, 2)
    expect(res.peakCapitalRequired).toBeCloseTo(65_000, 2)
    expect(res.workingCapitalBuffer).toBeCloseTo(15_000, 2)
    expect(res.verdict.warnings.some((w) => w.includes('抗过前期爬坡亏损期'))).toBe(true)
  })

  it('退货率、抽佣、投流比例、税费联算严格精准', () => {
    const res = calculateRoi(
      makeBaseInput({
        initialInvestment: 0,
        monthlyFixedCost: 5_000,
        unitPrice: 200,
        unitVariableCost: 50,
        monthlyVolume: 100,
        refundRate: 10, // 毛营收20,000 -> 退款2,000 -> 净营收18,000
        platformFeeRate: 5, // 18,000 * 5% = 900
        marketingPercentOfRevenue: 15, // 18,000 * 15% = 2,700
        effectiveTaxRate: 10, // 变动5,000 + 抽佣900 + 投流2,700 = 8,600 -> 毛利9,400 -> EBIT 4,400 -> 税440 -> 净利3,960
      }),
    )

    const m1 = res.monthly[1]
    expect(m1.grossRevenue).toBeCloseTo(20_000, 6)
    expect(m1.refundLoss).toBeCloseTo(2_000, 6)
    expect(m1.netRevenue).toBeCloseTo(18_000, 6)
    expect(m1.platformFeeCost).toBeCloseTo(900, 6)
    expect(m1.marketingCost).toBeCloseTo(2_700, 6)
    expect(m1.directVariableCost).toBeCloseTo(5_000, 6)
    expect(m1.ebit).toBeCloseTo(4_400, 6)
    expect(m1.tax).toBeCloseTo(440, 6)
    expect(m1.netProfit).toBeCloseTo(3_960, 6)
  })

  it('单笔倒贴模型（贡献毛利 <= 0）正确触发危险预警并禁止返回虚假保本量', () => {
    const res = calculateRoi(
      makeBaseInput({
        unitPrice: 100,
        unitVariableCost: 90,
        refundRate: 15,
        platformFeeRate: 10,
      }),
    )

    expect(res.unitContributionMargin).toBeLessThan(0)
    expect(res.breakEvenMonthlyUnits).toBeNull()
    expect(res.verdict.level).toBe('danger')
  })

  it('订阅制 SaaS 引擎正确累积留存活跃用户并计算 LTV / CAC', () => {
    const res = calculateRoi(
      makeBaseInput({
        businessModel: 'subscription',
        initialInvestment: 10_000,
        monthlyFixedCost: 2_000,
        unitPrice: 100,
        unitVariableCost: 10,
        monthlyVolume: 50, // 每月新增50人
        monthlyChurnRate: 10, // 每月流失10%
        initialSubscribers: 100,
        cac: 180,
      }),
    )

    // M1 活跃 = 100 * 0.9 + 50 = 140
    expect(res.monthly[1].activeUnits).toBeCloseTo(140, 6)
    // M2 活跃 = 140 * 0.9 + 50 = 176
    expect(res.monthly[2].activeUnits).toBeCloseTo(176, 6)
    expect(res.saasMetrics).not.toBeNull()
    // 单月毛利 90，月流失 10% -> LTV = 90 / 0.1 = 900 -> LTV/CAC = 900/180 = 5.0
    expect(res.saasMetrics!.ltv).toBeCloseTo(900, 4)
    expect(res.saasMetrics!.ltvToCac).toBeCloseTo(5, 4)
    expect(res.saasMetrics!.cacPaybackMonths).toBeCloseTo(2, 4)
  })

  it('自定义扩展项严格遵守开关状态与生效起始月', () => {
    const res = calculateRoi(
      makeBaseInput({
        customItems: [
          {
            id: 'extra-1',
            name: '第4个月加人',
            category: 'fixed_monthly',
            amount: 5_000,
            enabled: true,
            startMonth: 4,
          },
          {
            id: 'extra-2',
            name: '未启用的副业增收',
            category: 'extra_revenue',
            amount: 20_000,
            enabled: false,
            startMonth: 1,
          },
        ],
      }),
    )

    expect(res.monthly[3].fixedCost).toBeCloseTo(10_000, 6)
    expect(res.monthly[4].fixedCost).toBeCloseTo(15_000, 6)
    expect(res.monthly[1].extraRevenue).toBe(0)
  })

  it('IRR 求解满足现金流折现和归零', () => {
    const cfs = [-100_000, 12_000, 12_000, 12_000, 12_000, 12_000, 12_000, 12_000, 12_000, 12_000, 12_000, 12_000, 12_000]
    const irrAnnual = calculateAnnualizedIrr(cfs)
    expect(irrAnnual).not.toBeNull()
    const monthlyRate = (1 + irrAnnual! / 100) ** (1 / 12) - 1
    const checkNpv = cfs.reduce((sum, cf, t) => sum + cf / (1 + monthlyRate) ** t, 0)
    expect(Math.abs(checkNpv)).toBeLessThan(1)
  })

  it('反向目标推演 (Goal Seek) 解算结果代回模型精准达标', () => {
    const base = makeBaseInput({ monthlyVolume: 300 }) // 原本月净利8000，12个月未回本
    const seek = solveForTargetPayback(base, 6)
    expect(seek.achievable).toBe(true)
    expect(seek.requiredMonthlyVolume).not.toBeNull()

    const verified = calculateRoi({ ...base, monthlyVolume: seek.requiredMonthlyVolume! })
    expect(verified.paybackMonth).not.toBeNull()
    expect(verified.paybackMonth!).toBeLessThanOrEqual(6)

    const profitVol = solveVolumeForTargetProfit(base, 200_000)
    expect(profitVol).not.toBeNull()
    const verifiedProfit = calculateRoi({ ...base, monthlyVolume: profitVol! })
    expect(verifiedProfit.totalNetProfit).toBeGreaterThanOrEqual(200_000)
  })

  it('全量内置行业模板全部可精准计算且无 NaN / Infinity / 重复ID', () => {
    const categoryIds = new Set(INDUSTRY_CATEGORIES.map((c) => c.id))
    const seenIds = new Set<string>()
    expect(BUILTIN_TEMPLATES.length).toBeGreaterThanOrEqual(50)

    for (const tpl of BUILTIN_TEMPLATES) {
      expect(seenIds.has(tpl.id)).toBe(false)
      seenIds.add(tpl.id)
      expect(categoryIds.has(tpl.categoryId)).toBe(true)

      const res = calculateRoi(tpl)
      expect(Number.isFinite(res.totalNetProfit)).toBe(true)
      expect(Number.isFinite(res.roiOnPeakCapital)).toBe(true)
      expect(Number.isFinite(res.peakCapitalRequired)).toBe(true)
      expect(Number.isFinite(res.npv)).toBe(true)
      expect(res.monthly.length).toBe(tpl.horizonMonths + 1)
    }
  })

  it('超大手动输入滑块上限与大数格式化稳定不暴走', () => {
    const baseMax = 1_650
    // 手动输入 10,000 后锁定的稳定上限为 20,000，向左或向右在 [0, 20000] 内滑动不会改变上限
    const lockedCap = computeStableSliderMax(baseMax, 10_000)
    expect(lockedCap).toBe(20_000)
    expect(computeStableSliderMax(baseMax, 500)).toBe(baseMax)

    const step = computeAdaptiveStep(10, lockedCap)
    expect(step).toBeGreaterThanOrEqual(10)
    expect(lockedCap / step).toBeLessThanOrEqual(500)

    // 大数格式化支持亿与万亿，不出现科学计数法拼“万”
    expect(formatNumber(250_000_000)).toBe('2.5亿')
    expect(formatNumber(2_500_000_000_000)).toBe('2.5万亿')
  })

  it('多国货币换算保持 ROI 比率不变、格式化适配中/国际紧凑单位且支持保留原数字', () => {
    expect(CURRENCIES.length).toBe(12)
    const cnyInput = makeBaseInput({
      currencyCode: 'CNY',
      customItems: [
        { id: 'c1', name: '抽成', category: 'revenue_percent', amount: 5, enabled: true },
        { id: 'c2', name: '附加增收', category: 'extra_revenue', amount: 7_250, enabled: true },
      ],
    })
    const cnyRes = calculateRoi(cnyInput)

    // 换算到美元：金额按汇率缩放，百分比自定义项保持 5%，综合 ROI 应高度一致
    const usdInput = convertScenarioCurrency(cnyInput, 'USD')
    expect(usdInput.currencyCode).toBe('USD')
    expect(usdInput.initialInvestment).toBeCloseTo(13_800, -2)
    expect(usdInput.customItems[0].amount).toBe(5)
    expect(usdInput.customItems[1].amount).toBeCloseTo(1_000, -1)

    const usdRes = calculateRoi(usdInput)
    expect(Math.abs(usdRes.roiOnPeakCapital - cnyRes.roiOnPeakCapital)).toBeLessThan(3)
    expect(usdRes.verdict.headline).toContain('$')
    expect(usdRes.verdict.headline).not.toContain('¥')

    // 仅换币种符号、保留原数字模式
    const rawEur = convertScenarioCurrency(cnyInput, 'EUR', true)
    expect(rawEur.currencyCode).toBe('EUR')
    expect(rawEur.initialInvestment).toBe(cnyInput.initialInvestment)

    // 紧凑格式化：CNY 用万/亿，USD/EUR/JPY 用 K/M
    expect(formatCurrency(180_000, true, 'CNY')).toBe('¥18万')
    expect(formatCurrency(24_800, true, 'USD')).toBe('$24.8K')
    expect(formatCurrency(1_250_000, true, 'EUR')).toBe('€1.25M')
    expect(formatCurrency(3_500_000, true, 'JPY')).toBe('JP¥3.5M')
  })
})
