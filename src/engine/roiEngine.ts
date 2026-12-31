import { DEFAULT_CURRENCY } from '../data/currencies'
import { DEFAULT_LOCALE, formatMessage, getLocaleMeta, getMessagesSync, type LocaleCode } from '../i18n'
import { formatCurrency, formatCurrencyExact } from '../utils/format'
import type {
  CustomLineItem,
  MonthlyCashflowPoint,
  RoiCalculationResult,
  RoiScenarioInput,
  RoiVerdict,
  SaasUnitMetrics,
  ScenarioSnapshot,
  SensitivityLever,
  VerdictLevel,
} from '../types/roi'

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function roundTo(value: number, decimals = 2): number {
  if (!Number.isFinite(value)) return 0
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}

function isItemActiveInMonth(item: CustomLineItem, month: number): boolean {
  if (!item.enabled) return false
  const start = item.startMonth ?? (item.category === 'initial' ? 0 : 1)
  const end = item.endMonth
  if (item.category === 'initial') {
    return month === start
  }
  if (month < start) return false
  if (end !== undefined && month > end) return false
  return true
}

/**
 * 爬坡曲线：从 rampStartRatio 平滑过渡到 1.0（缓入缓出平滑插值，避免阶跃失真）
 */
export function getRampFactor(
  month: number,
  rampUpMonths: number,
  rampStartRatio: number,
): number {
  if (rampUpMonths <= 0 || month > rampUpMonths) return 1
  if (rampUpMonths === 1) return clamp(rampStartRatio, 0.05, 1)
  const start = clamp(rampStartRatio, 0.05, 1)
  const progress = clamp((month - 1) / (rampUpMonths - 1), 0, 1)
  // smoothstep 曲线，更符合真实门店/产品口碑爬坡节奏
  const eased = progress * progress * (3 - 2 * progress)
  return start + (1 - start) * eased
}

/**
 * 计算月度 IRR（二分法稳健求解），再换算为年化 IRR（%）
 */
export function calculateAnnualizedIrr(cashFlows: number[]): number | null {
  if (cashFlows.length < 2) return null
  const hasNegative = cashFlows.some((cf) => cf < -1e-6)
  const hasPositive = cashFlows.some((cf) => cf > 1e-6)
  if (!hasNegative || !hasPositive) return null

  const npvAtRate = (r: number): number => {
    let total = 0
    for (let t = 0; t < cashFlows.length; t += 1) {
      total += cashFlows[t] / (1 + r) ** t
    }
    return total
  }

  // 在 [-0.95, 5.0]（对应月收益率 -95% ~ +500%）上扫描变号区间
  const sampleRates = [
    -0.95, -0.8, -0.6, -0.4, -0.25, -0.15, -0.08, -0.03, 0, 0.01, 0.03, 0.06,
    0.1, 0.2, 0.35, 0.6, 1.0, 2.0, 5.0,
  ]

  let low: number | null = null
  let high: number | null = null
  let prevRate = sampleRates[0]
  let prevVal = npvAtRate(prevRate)

  for (let i = 1; i < sampleRates.length; i += 1) {
    const rate = sampleRates[i]
    const val = npvAtRate(rate)
    if (Math.abs(val) < 1e-7) {
      const annual = ((1 + rate) ** 12 - 1) * 100
      return Number.isFinite(annual) ? clamp(annual, -99.9, 9999) : null
    }
    if ((prevVal > 0 && val < 0) || (prevVal < 0 && val > 0)) {
      low = prevRate
      high = rate
      break
    }
    prevRate = rate
    prevVal = val
  }

  if (low === null || high === null) return null

  let lo: number = low
  let hi: number = high
  let fLow = npvAtRate(lo)
  for (let iter = 0; iter < 64; iter += 1) {
    const mid = (lo + hi) / 2
    const fMid = npvAtRate(mid)
    if (Math.abs(fMid) < 1e-7 || Math.abs(hi - lo) < 1e-10) {
      const annual = ((1 + mid) ** 12 - 1) * 100
      return Number.isFinite(annual) ? clamp(annual, -99.9, 9999) : null
    }
    if ((fLow > 0 && fMid > 0) || (fLow < 0 && fMid < 0)) {
      lo = mid
      fLow = fMid
    } else {
      hi = mid
    }
  }

  const finalMonthly = (lo + hi) / 2
  const annual = ((1 + finalMonthly) ** 12 - 1) * 100
  return Number.isFinite(annual) ? clamp(annual, -99.9, 9999) : null
}

/**
 * 核心逐月现金流模拟（不包含情景/杠杆递归，供主算与情景分析复用）
 */
function simulateCore(input: RoiScenarioInput) {
  const horizon = Math.round(clamp(input.horizonMonths, 1, 120))
  const initialBase = Math.max(0, input.initialInvestment)
  const fixedBase = Math.max(0, input.monthlyFixedCost)
  const unitPrice = Math.max(0, input.unitPrice)
  const unitVarBase = Math.max(0, input.unitVariableCost)
  const targetMonthlyVolume = Math.max(0, input.monthlyVolume)

  const rampUpMonths = Math.round(clamp(input.rampUpMonths, 0, horizon))
  const rampStartRatio = clamp(input.rampStartRatio, 0.05, 1)
  const growthRate = clamp(input.monthlyGrowthRate, -50, 200) / 100
  const maxCap = Math.max(0, input.maxMonthlyCapacity)

  const platformFeeRate = clamp(input.platformFeeRate, 0, 95) / 100
  const refundRate = clamp(input.refundRate, 0, 95) / 100
  const marketingRevRate = clamp(input.marketingPercentOfRevenue, 0, 95) / 100
  const cac = Math.max(0, input.cac)
  const churnRate = clamp(input.monthlyChurnRate, 0, 95) / 100
  const taxRate = clamp(input.effectiveTaxRate, 0, 60) / 100
  const discountRateAnnual = clamp(input.annualDiscountRate, 0, 50) / 100
  const discountRateMonthly = (1 + discountRateAnnual) ** (1 / 12) - 1

  const customItems = input.customItems ?? []

  // Month 0: 启动投入期
  const customInitialM0 = customItems
    .filter((item) => item.category === 'initial' && isItemActiveInMonth(item, 0))
    .reduce((sum, item) => sum + Math.max(0, item.amount), 0)

  const m0Outflow = initialBase + customInitialM0
  const monthly: MonthlyCashflowPoint[] = [
    {
      month: 0,
      activeUnits: 0,
      newUnits: 0,
      grossRevenue: 0,
      refundLoss: 0,
      extraRevenue: 0,
      netRevenue: 0,
      directVariableCost: 0,
      platformFeeCost: 0,
      marketingCost: 0,
      fixedCost: 0,
      initialOutflow: m0Outflow,
      grossProfit: 0,
      grossMargin: 0,
      ebit: -m0Outflow,
      tax: 0,
      netProfit: -m0Outflow,
      cumulativeCashFlow: -m0Outflow,
      cumulativeRevenue: 0,
      cumulativeTotalCost: m0Outflow,
    },
  ]

  let cumulativeCashFlow = -m0Outflow
  let cumulativeRevenue = 0
  let cumulativeTotalCost = m0Outflow
  let activeSubscribers =
    input.businessModel === 'subscription' ? Math.max(0, input.initialSubscribers) : 0

  for (let m = 1; m <= horizon; m += 1) {
    const ramp = getRampFactor(m, rampUpMonths, rampStartRatio)
    const monthsPostRamp = Math.max(0, m - Math.max(1, rampUpMonths))
    const growthMultiplier = (1 + growthRate) ** monthsPostRamp

    const rawNewUnits = targetMonthlyVolume * ramp * growthMultiplier
    let newUnits = rawNewUnits
    let activeUnits = rawNewUnits

    if (input.businessModel === 'subscription') {
      const retained = activeSubscribers * (1 - churnRate)
      let nextActive = retained + newUnits
      if (maxCap > 0 && nextActive > maxCap) {
        nextActive = maxCap
        newUnits = Math.max(0, nextActive - retained)
      }
      activeSubscribers = nextActive
      activeUnits = nextActive
    } else if (maxCap > 0 && activeUnits > maxCap) {
      activeUnits = maxCap
      newUnits = maxCap
    }

    // 汇总当月生效的自定义项
    let customInitial = 0
    let customFixed = 0
    let customPerUnit = 0
    let customRevPct = 0
    let extraRevenue = 0

    for (const item of customItems) {
      if (!isItemActiveInMonth(item, m)) continue
      const amt = Math.max(0, item.amount)
      switch (item.category) {
        case 'initial':
          customInitial += amt
          break
        case 'fixed_monthly':
          customFixed += amt
          break
        case 'variable_per_unit':
          customPerUnit += amt
          break
        case 'revenue_percent':
          customRevPct += clamp(amt, 0, 95) / 100
          break
        case 'extra_revenue':
          extraRevenue += amt
          break
      }
    }

    const grossRevenue = activeUnits * unitPrice
    const refundLoss = grossRevenue * refundRate
    const netCoreRevenue = grossRevenue - refundLoss
    const netRevenue = netCoreRevenue + extraRevenue

    const directVariableCost = activeUnits * (unitVarBase + customPerUnit)
    const effectivePlatformPct = clamp(platformFeeRate + customRevPct, 0, 0.95)
    const platformFeeCost = netCoreRevenue * effectivePlatformPct
    const marketingCost = netCoreRevenue * marketingRevRate + newUnits * cac
    const fixedCost = fixedBase + customFixed

    const totalVariableCost = directVariableCost + platformFeeCost + marketingCost
    const grossProfit = netRevenue - totalVariableCost
    const grossMargin = netRevenue > 0 ? (grossProfit / netRevenue) * 100 : 0

    const operatingEbit = grossProfit - fixedCost
    const tax = operatingEbit > 0 ? operatingEbit * taxRate : 0
    const netProfit = operatingEbit - tax - customInitial

    const totalMonthCost = totalVariableCost + fixedCost + tax + customInitial
    cumulativeCashFlow += netProfit
    cumulativeRevenue += netRevenue
    cumulativeTotalCost += totalMonthCost

    monthly.push({
      month: m,
      activeUnits,
      newUnits,
      grossRevenue,
      refundLoss,
      extraRevenue,
      netRevenue,
      directVariableCost,
      platformFeeCost,
      marketingCost,
      fixedCost,
      initialOutflow: customInitial,
      grossProfit,
      grossMargin,
      ebit: operatingEbit,
      tax,
      netProfit,
      cumulativeCashFlow,
      cumulativeRevenue,
      cumulativeTotalCost,
    })
  }

  // 峰值资金占用：全周期累计现金流的最低谷（绝对值）
  let minCumCash = 0
  for (const pt of monthly) {
    if (pt.cumulativeCashFlow < minCumCash) {
      minCumCash = pt.cumulativeCashFlow
    }
  }
  const initialTotalOutflow = monthly.reduce((sum, pt) => sum + pt.initialOutflow, 0)
  const peakCapitalRequired = Math.max(initialTotalOutflow, Math.abs(minCumCash))
  const workingCapitalBuffer = Math.max(0, peakCapitalRequired - initialTotalOutflow)

  const lastMonth = monthly[monthly.length - 1]
  const totalRevenue = lastMonth.cumulativeRevenue
  const totalCost = lastMonth.cumulativeTotalCost
  const totalNetProfit = lastMonth.cumulativeCashFlow
  const totalGrossProfit = monthly.slice(1).reduce((s, p) => s + p.grossProfit, 0)

  const roiOnPeakCapital =
    peakCapitalRequired > 0
      ? (totalNetProfit / peakCapitalRequired) * 100
      : totalCost > 0
        ? (totalNetProfit / totalCost) * 100
        : 0

  const roiOnTotalCost = totalCost > 0 ? (totalNetProfit / totalCost) * 100 : 0

  const years = horizon / 12
  const annualizedRoi =
    peakCapitalRequired > 0 && years > 0
      ? (totalNetProfit / peakCapitalRequired / years) * 100
      : totalCost > 0 && years > 0
        ? (totalNetProfit / totalCost / years) * 100
        : 0

  // 精确回本时间（要求跨过 0 后在周期末保持盈利，或找到最后一次由负转正的稳定穿越点）
  let paybackMonth: number | null = null
  if (m0Outflow <= 0 && monthly.length > 1 && monthly[1].cumulativeCashFlow >= 0) {
    // 零初期投入且首月未亏
    paybackMonth = monthly[1].netProfit > 0 ? 0.1 : null
  } else {
    // 寻找最终站稳盈利的穿越点
    for (let i = 1; i < monthly.length; i += 1) {
      const prev = monthly[i - 1].cumulativeCashFlow
      const curr = monthly[i].cumulativeCashFlow
      if (prev < 0 && curr >= 0) {
        // 检查后续是否再次跌破 0
        const staysPositive = monthly.slice(i).every((p) => p.cumulativeCashFlow >= -1e-6)
        if (staysPositive) {
          const fraction = curr === prev ? 0 : -prev / (curr - prev)
          paybackMonth = roundTo(i - 1 + clamp(fraction, 0, 1), 1)
          break
        }
      }
    }
  }

  const paybackDays = paybackMonth !== null ? Math.max(1, Math.round(paybackMonth * 30)) : null

  const steadyPoint = lastMonth
  const monthlyProfitAtSteadyState = steadyPoint.netProfit
  const monthlyRevenueAtSteadyState = steadyPoint.netRevenue

  // 若周期内未回本，按末月稳态净利外推预计回本月数
  let projectedPaybackMonth: number | null = paybackMonth
  if (paybackMonth === null && totalNetProfit < 0 && monthlyProfitAtSteadyState > 1e-6) {
    const extraMonths = Math.abs(totalNetProfit) / monthlyProfitAtSteadyState
    if (extraMonths <= 240) {
      projectedPaybackMonth = roundTo(horizon + extraMonths, 1)
    }
  }

  // 稳态单位经济学与月保本点计算
  const activeSteadyCustomFixed = customItems
    .filter((item) => item.category === 'fixed_monthly' && isItemActiveInMonth(item, horizon))
    .reduce((sum, item) => sum + Math.max(0, item.amount), 0)

  const activeSteadyExtraRev = customItems
    .filter((item) => item.category === 'extra_revenue' && isItemActiveInMonth(item, horizon))
    .reduce((sum, item) => sum + Math.max(0, item.amount), 0)

  const activeSteadyCustomVar = customItems
    .filter((item) => item.category === 'variable_per_unit' && isItemActiveInMonth(item, horizon))
    .reduce((sum, item) => sum + Math.max(0, item.amount), 0)

  const activeSteadyCustomRevPct = customItems
    .filter((item) => item.category === 'revenue_percent' && isItemActiveInMonth(item, horizon))
    .reduce((sum, item) => sum + clamp(item.amount, 0, 95) / 100, 0)

  const totalRevPct = clamp(
    platformFeeRate + marketingRevRate + activeSteadyCustomRevPct,
    0,
    0.95,
  )
  const effectiveUnitPrice = unitPrice * (1 - refundRate)
  const unitVarTotal = unitVarBase + activeSteadyCustomVar
  const netFixedToCover = Math.max(0, fixedBase + activeSteadyCustomFixed - activeSteadyExtraRev)

  let unitContributionMargin: number
  let breakEvenMonthlyUnits: number | null = null
  let saasMetrics: SaasUnitMetrics | null = null

  if (input.businessModel === 'subscription') {
    // 订阅型：先算活跃用户月毛利，再考虑维持用户规模所需的流失补客 CAC
    const monthlyGrossPerUser = effectiveUnitPrice * (1 - totalRevPct) - unitVarTotal
    const steadyNetPerUser = monthlyGrossPerUser - churnRate * cac
    unitContributionMargin = monthlyGrossPerUser

    if (steadyNetPerUser > 1e-6) {
      breakEvenMonthlyUnits = netFixedToCover / steadyNetPerUser
    } else if (netFixedToCover <= 0 && steadyNetPerUser >= 0) {
      breakEvenMonthlyUnits = 0
    } else {
      breakEvenMonthlyUnits = null
    }

    const avgLifetimeMonths = churnRate > 0.0001 ? 1 / churnRate : horizon
    const ltv = Math.max(0, monthlyGrossPerUser * avgLifetimeMonths)
    const ltvToCac = cac > 0 ? ltv / cac : null
    const cacPaybackMonths =
      cac > 0 && monthlyGrossPerUser > 0 ? cac / monthlyGrossPerUser : cac === 0 ? 0 : null

    saasMetrics = {
      ltv,
      cac,
      ltvToCac,
      cacPaybackMonths,
      steadyStateMrr: steadyPoint.activeUnits * effectiveUnitPrice,
      endingActiveUsers: steadyPoint.activeUnits,
    }
  } else {
    // 交易型 / 流量型：单笔贡献毛利 = 有效单价*(1-抽佣-投流比) - 直接变动成本 - CAC
    unitContributionMargin = effectiveUnitPrice * (1 - totalRevPct) - unitVarTotal - cac
    if (unitContributionMargin > 1e-6) {
      breakEvenMonthlyUnits = netFixedToCover / unitContributionMargin
    } else if (netFixedToCover <= 0 && unitContributionMargin >= 0) {
      breakEvenMonthlyUnits = 0
    } else {
      breakEvenMonthlyUnits = null
    }
  }

  const unitContributionMarginRate =
    effectiveUnitPrice > 0 ? (unitContributionMargin / effectiveUnitPrice) * 100 : 0

  const breakEvenDailyUnits =
    breakEvenMonthlyUnits !== null ? breakEvenMonthlyUnits / 30 : null
  const breakEvenMonthlyRevenue =
    breakEvenMonthlyUnits !== null ? breakEvenMonthlyUnits * effectiveUnitPrice : null

  const grossMarginRate = totalRevenue > 0 ? (totalGrossProfit / totalRevenue) * 100 : 0
  const netMarginRate = totalRevenue > 0 ? (totalNetProfit / totalRevenue) * 100 : 0

  // NPV & IRR
  const cashFlows = monthly.map((p) => p.netProfit)
  let npv = 0
  for (let t = 0; t < cashFlows.length; t += 1) {
    npv += cashFlows[t] / (1 + discountRateMonthly) ** t
  }
  const irrAnnual = calculateAnnualizedIrr(cashFlows)

  return {
    monthly,
    initialTotalOutflow,
    peakCapitalRequired,
    workingCapitalBuffer,
    totalRevenue,
    totalCost,
    totalNetProfit,
    roiOnPeakCapital,
    roiOnTotalCost,
    annualizedRoi,
    paybackMonth,
    paybackDays,
    projectedPaybackMonth,
    monthlyProfitAtSteadyState,
    monthlyRevenueAtSteadyState,
    breakEvenMonthlyUnits,
    breakEvenDailyUnits,
    breakEvenMonthlyRevenue,
    unitContributionMargin,
    unitContributionMarginRate,
    grossMarginRate,
    netMarginRate,
    npv,
    irrAnnual,
    saasMetrics,
  }
}

function buildVerdict(
  input: RoiScenarioInput,
  core: ReturnType<typeof simulateCore>,
  locale: LocaleCode,
): RoiVerdict {
  const msgs = getMessagesSync(locale)
  const ev = msgs.engine
  const intlTag = getLocaleMeta(locale).intlLocale
  const currency = input.currencyCode ?? DEFAULT_CURRENCY
  const fmtMoney = (v: number) => formatCurrency(v, true, currency, locale)
  const fmtExact = (v: number) => formatCurrencyExact(v, currency, locale)
  const fmtInt = (v: number) => {
    try {
      return new Intl.NumberFormat(intlTag, { maximumFractionDigits: 0 }).format(v)
    } catch {
      return v.toLocaleString('en-US')
    }
  }
  const warnings: string[] = []
  const unitLabel = input.labels.unitLabel || msgs.common.defaultUnit

  if (core.unitContributionMargin <= 0) {
    warnings.push(
      formatMessage(ev.warnings.negativeMargin, {
        unit: unitLabel,
        loss: fmtExact(Math.abs(core.unitContributionMargin)),
      }),
    )
  }

  if (core.workingCapitalBuffer > 0) {
    warnings.push(
      formatMessage(ev.warnings.workingBuffer, {
        initial: fmtMoney(core.initialTotalOutflow),
        buffer: fmtMoney(core.workingCapitalBuffer),
        peak: fmtMoney(core.peakCapitalRequired),
      }),
    )
  }

  if (input.refundRate >= 15) {
    warnings.push(
      formatMessage(ev.warnings.highRefund, { rate: input.refundRate }),
    )
  }

  if (core.saasMetrics && core.saasMetrics.ltvToCac !== null && core.saasMetrics.ltvToCac < 3) {
    warnings.push(
      formatMessage(ev.warnings.tightLtvCac, {
        ratio: core.saasMetrics.ltvToCac.toFixed(1),
      }),
    )
  }

  if (core.paybackMonth === null && core.monthlyProfitAtSteadyState > 0 && core.projectedPaybackMonth) {
    warnings.push(
      formatMessage(ev.warnings.unrecoveredInHorizon, {
        horizon: input.horizonMonths,
        projected: core.projectedPaybackMonth,
      }),
    )
  }

  let level: VerdictLevel
  let badge: string
  let headline: string

  if (core.unitContributionMargin <= 0 || core.totalNetProfit < -core.peakCapitalRequired * 0.5) {
    level = 'danger'
    badge = ev.verdicts.dangerBadge
    headline =
      core.unitContributionMargin <= 0
        ? formatMessage(ev.verdicts.dangerHeadlineUnitLoss, {
            unit: unitLabel,
            loss: fmtExact(Math.abs(core.unitContributionMargin)),
          })
        : formatMessage(ev.verdicts.dangerHeadlineNetLoss, {
            horizon: input.horizonMonths,
            loss: fmtMoney(Math.abs(core.totalNetProfit)),
          })
  } else if (core.paybackMonth === null) {
    level = 'caution'
    badge = ev.verdicts.cautionSlowBadge
    headline = core.projectedPaybackMonth
      ? formatMessage(ev.verdicts.cautionSlowHeadlineProjected, {
          horizon: input.horizonMonths,
          projected: core.projectedPaybackMonth,
        })
      : formatMessage(ev.verdicts.cautionSlowHeadlineNever, {
          loss: fmtMoney(Math.abs(core.monthlyProfitAtSteadyState)),
        })
  } else if (core.paybackMonth <= Math.min(8, input.horizonMonths * 0.45) && core.roiOnPeakCapital >= 60) {
    level = 'excellent'
    badge = ev.verdicts.excellentBadge
    headline =
      core.paybackMonth <= 0.2
        ? formatMessage(ev.verdicts.excellentHeadlineZero, {
            horizon: input.horizonMonths,
            profit: fmtMoney(core.totalNetProfit),
          })
        : formatMessage(ev.verdicts.excellentHeadlineNormal, {
            payback: core.paybackMonth,
            horizon: input.horizonMonths,
            profit: fmtMoney(core.totalNetProfit),
          })
  } else if (core.totalNetProfit > 0) {
    level = 'healthy'
    badge = ev.verdicts.healthyBadge
    headline = formatMessage(ev.verdicts.healthyHeadline, {
      payback: core.paybackMonth,
      horizon: input.horizonMonths,
      profit: fmtMoney(core.totalNetProfit),
    })
  } else {
    level = 'caution'
    badge = ev.verdicts.cautionEdgeBadge
    headline = ev.verdicts.cautionEdgeHeadline
  }

  const prepText = formatMessage(ev.summary.prepText, {
    peak: fmtMoney(core.peakCapitalRequired),
  })
  let breakevenText: string
  if (core.breakEvenMonthlyUnits === null) {
    breakevenText = ev.summary.breakevenNegative
  } else if (input.businessModel === 'subscription') {
    breakevenText = formatMessage(ev.summary.breakevenSub, {
      units: fmtInt(Math.ceil(core.breakEvenMonthlyUnits)),
    })
  } else {
    const daily = Math.ceil(core.breakEvenDailyUnits ?? 0)
    const monthlyU = Math.ceil(core.breakEvenMonthlyUnits)
    breakevenText =
      daily >= 1
        ? formatMessage(ev.summary.breakevenDaily, {
            daily: fmtInt(daily),
            monthly: fmtInt(monthlyU),
            unit: unitLabel,
          })
        : formatMessage(ev.summary.breakevenMonthly, {
            monthly: fmtInt(monthlyU),
            unit: unitLabel,
          })
  }

  const profitText =
    core.totalNetProfit >= 0
      ? formatMessage(ev.summary.profitPositive, {
          roi: roundTo(core.roiOnPeakCapital, 1),
          monthlyProfit: fmtMoney(core.monthlyProfitAtSteadyState),
        })
      : formatMessage(ev.summary.profitNegative, {
          gap: fmtMoney(Math.abs(core.totalNetProfit)),
        })

  const summary = `${prepText}${ev.summary.joiner}${breakevenText}${ev.summary.joiner}${profitText}${ev.summary.endPunct}`

  return {
    level,
    badge,
    headline,
    summary,
    warnings,
  }
}

function toSnapshot(label: string, core: ReturnType<typeof simulateCore>): ScenarioSnapshot {
  return {
    label,
    totalNetProfit: core.totalNetProfit,
    roiOnPeakCapital: core.roiOnPeakCapital,
    paybackMonth: core.paybackMonth,
    projectedPaybackMonth: core.projectedPaybackMonth,
    peakCapitalRequired: core.peakCapitalRequired,
    monthlyProfitAtSteadyState: core.monthlyProfitAtSteadyState,
  }
}

/**
 * 完整计算入口：含逐月现金流、NPV/IRR、三情景压力测试、四大敏感度优化杠杆
 */
export function calculateRoi(
  input: RoiScenarioInput,
  locale: LocaleCode = DEFAULT_LOCALE,
): RoiCalculationResult {
  const baseCore = simulateCore(input)
  const msgs = getMessagesSync(locale)
  const ev = msgs.engine
  const unitLabel = input.labels.unitLabel || msgs.common.defaultUnit

  // 三情景：悲观（销量 -20%，成本 +10%）、基准、乐观（销量 +20%，成本 -8%）
  const conservativeCore = simulateCore({
    ...input,
    monthlyVolume: input.monthlyVolume * 0.8,
    unitVariableCost: input.unitVariableCost * 1.1,
    monthlyFixedCost: input.monthlyFixedCost * 1.05,
  })
  const optimisticCore = simulateCore({
    ...input,
    monthlyVolume: input.monthlyVolume * 1.2,
    unitVariableCost: input.unitVariableCost * 0.92,
    monthlyFixedCost: input.monthlyFixedCost * 0.95,
  })

  // 4 大杠杆灵敏度诊断（各优化 10%，找出最值钱的动作）
  const basePayback = baseCore.paybackMonth ?? baseCore.projectedPaybackMonth

  const buildLever = (
    id: SensitivityLever['id'],
    title: string,
    actionHint: string,
    modified: RoiScenarioInput,
  ): SensitivityLever => {
    const res = simulateCore(modified)
    const modPayback = res.paybackMonth ?? res.projectedPaybackMonth
    const saved =
      basePayback !== null && modPayback !== null ? roundTo(basePayback - modPayback, 1) : null
    return {
      id,
      title,
      actionHint,
      deltaProfit: res.totalNetProfit - baseCore.totalNetProfit,
      paybackMonthsSaved: saved,
      newRoi: res.roiOnPeakCapital,
      newPaybackMonth: res.paybackMonth,
    }
  }

  const currency = input.currencyCode ?? DEFAULT_CURRENCY
  const volumeHintTpl =
    input.businessModel === 'subscription' && ev.levers.volume.hintSub
      ? ev.levers.volume.hintSub
      : ev.levers.volume.hint

  const levers: SensitivityLever[] = [
    buildLever(
      'price',
      ev.levers.price.title,
      formatMessage(ev.levers.price.hint, {
        value: formatCurrencyExact(roundTo(input.unitPrice * 1.1, 2), currency, locale),
      }),
      { ...input, unitPrice: input.unitPrice * 1.1 },
    ),
    buildLever(
      'volume',
      ev.levers.volume.title,
      formatMessage(volumeHintTpl, {
        value: roundTo(input.monthlyVolume * 1.1, 1),
        unit: unitLabel,
      }),
      { ...input, monthlyVolume: input.monthlyVolume * 1.1 },
    ),
    buildLever(
      'variable',
      ev.levers.variable.title,
      formatMessage(ev.levers.variable.hint, {
        value: formatCurrencyExact(roundTo(input.unitVariableCost * 0.9, 2), currency, locale),
      }),
      { ...input, unitVariableCost: input.unitVariableCost * 0.9 },
    ),
    buildLever(
      'fixed',
      ev.levers.fixed.title,
      formatMessage(ev.levers.fixed.hint, {
        value: formatCurrency(Math.round(input.monthlyFixedCost * 0.9), false, currency, locale),
      }),
      { ...input, monthlyFixedCost: input.monthlyFixedCost * 0.9 },
    ),
  ].sort((a, b) => b.deltaProfit - a.deltaProfit)

  const verdict = buildVerdict(input, baseCore, locale)

  return {
    ...baseCore,
    verdict,
    scenarios: {
      conservative: toSnapshot(ev.scenarioLabels.conservative, conservativeCore),
      base: toSnapshot(ev.scenarioLabels.base, baseCore),
      optimistic: toSnapshot(ev.scenarioLabels.optimistic, optimisticCore),
    },
    levers,
  }
}
