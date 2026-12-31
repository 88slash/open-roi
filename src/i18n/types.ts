import type { CurrencyCode } from '../data/currencies'
import type {
  BusinessModelType,
  CapitalTier,
  CustomItemCategory,
  SensitivityLever,
} from '../types/roi'

export type LocaleCode =
  | 'zh-CN'
  | 'zh-TW'
  | 'en'
  | 'ja'
  | 'ko'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt-BR'
  | 'it'
  | 'nl'
  | 'pl'
  | 'sv'
  | 'tr'
  | 'ru'
  | 'uk'
  | 'ar'
  | 'he'
  | 'fa'
  | 'hi'
  | 'id'
  | 'ms'
  | 'vi'
  | 'th'

export interface LocaleMeta {
  code: LocaleCode
  /** Native display name shown in the language selector */
  nativeName: string
  /** English name for search and secondary label */
  englishName: string
  /** Short badge code displayed in the header button */
  shortLabel: string
  /** Text direction */
  dir: 'ltr' | 'rtl'
  /** BCP 47 tag passed to Intl.NumberFormat */
  intlLocale: string
  /** Compact numbering style */
  compactStyle: 'zh-hans' | 'zh-hant' | 'ja' | 'ko' | 'en' | 'intl'
  /** Localized brand name */
  brandName: string
  /** Single glyph/letter inside the circular brand mark */
  brandBadge: string
}

export interface Messages {
  meta: {
    pageTitle: string
  }
  language: {
    switchAria: string
    menuTitle: string
    searchPlaceholder: string
    noResults: string
    loading: string
    rtlBadge: string
  }
  common: {
    close: string
    delete: string
    apply: string
    all: string
    on: string
    off: string
    monthShort: string
    perMonthSuffix: string
    perDaySuffix: string
    monthsUnit: string
    daysUnit: string
    peopleUnit: string
    defaultUnit: string
  }
  landing: {
    navAria: string
    navStage: string
    navCraft: string
    navIndustries: string
    navCurrencies: string
    openCalculator: string
    heroEyebrow: string
    heroTitleLine1: string
    heroTitleLine2: string
    heroSubtitle: string
    slideLabel: string
    slideSuccess: string
    directOpenLink: string
    statTemplates: string
    statCurrencies: string
    statModels: string
    statLocalOnly: string
    stageEyebrow: string
    stageTitle: string
    stageTabsAria: string
    stageScenarios: {
      coffee: string
      aiSaas: string
      crossborder: string
      sidehustle: string
    }
    stageMonthsLabel: string
    stageKpiPayback: string
    stageKpiPaybackMonth: string
    stageKpiNeedsTuning: string
    stageKpiRoi: string
    stageKpiPeakCapital: string
    stageKpiBreakEven: string
    stageLoadModel: string
    craftEyebrow: string
    craftTitleLine1: string
    craftTitleLine2: string
    craftCols: [
      { en: string; title: string; body: string },
      { en: string; title: string; body: string },
      { en: string; title: string; body: string },
    ]
    industriesEyebrow: string
    industriesTitle: string
    industriesBlankLink: string
    currenciesEyebrow: string
    currenciesTitle: string
    ctaTitleLine1: string
    ctaTitleLine2: string
    ctaSubtitle: string
    ctaButton: string
    footerTagline: string
  }
  workspace: {
    brandSub: string
    backToLandingTitle: string
    templateLibraryBtn: string
    currencyAria: string
    currencyMenuTitle: string
    autoConvertToggle: string
    toastCurrencyConverted: string
    toastCurrencyKeepRaw: string
    toastReset: string
    toastAddedCompare: string
    toastSavedTemplate: string
    toastDeletedTemplate: string
    toastLoadedPlan: string
    toastAutoConvertOn: string
    toastAutoConvertOff: string
    addToCompare: string
    compare: string
    modelActionsAria: string
    saveAsTemplateAria: string
    saveAsTemplateTitle: string
    resetDefaultsAria: string
    resetDefaultsTitle: string
    quickBarAria: string
    moreIndustries: string
    quickLabels: {
      coffee: string
      aiSaas: string
      douyin: string
      nail: string
      stall: string
      blank: string
    }
    projectNameAria: string
    projectNameTitle: string
    horizonLabel: string
    horizonAria: string
    horizonOptions: {
      m6: string
      m12: string
      m24: string
      m36: string
    }
    sliderDirectMargin: string
    sliderRetention: string
    sliderDailyApprox: string
    customSectionTitle: string
    customSectionSummary: string
    customSectionExtraCount: string
    tipTitle: string
    verdictTotalRevenue: string
    kpiPayback: string
    kpiRoi: string
    kpiAnnualized: string
    kpiPeakCapital: string
    kpiWorkingBuffer: string
    kpiNoBuffer: string
    kpiBreakEvenSub: string
    kpiBreakEvenOther: string
    kpiUnitLoss: string
    kpiBreakEvenRevenue: string
    kpiFixPriceOrCost: string
    customSavedSuffix: string
    customTemplateHint: string
    customTemplatePayback: string
    toastNoticeSaved: string
    themeToLight: string
    themeToDark: string
  }
  metricSlider: {
    clickToEditTitle: string
  }
  advanced: {
    sectionEngine: string
    unitLabelTitle: string
    engineTabsAria: string
    models: Record<BusinessModelType, string>
    subPriceLabel: string
    subVolumeLabel: string
    transPriceLabel: string
    transVolumeLabel: string
    sectionFinance: string
    fields: {
      platformFeeRate: { label: string }
      refundRate: { label: string }
      marketingPercentOfRevenue: { label: string; hint: string }
      rampUpMonths: { label: string; hint: string; suffix: string }
      rampStartRatio: { label: string }
      monthlyGrowthRate: { label: string }
      maxMonthlyCapacity: { label: string; hint: string }
      cac: { label: string }
      effectiveTaxRate: { label: string; hint: string }
      monthlyChurnRate: { label: string; hint: string }
      initialSubscribers: { label: string }
      annualDiscountRate: { label: string; suffix: string }
    }
    sectionCustom: string
    addedCount: string
    startsAtMonth: string
    deleteItemAria: string
    newItemPlaceholder: string
    amountPlaceholder: string
    startMonthPlaceholder: string
    startMonthTitle: string
    startMonthHint: string
    addItemBtn: string
    customCategories: Record<
      CustomItemCategory,
      { label: string; unitTemplate: string }
    >
  }
  chart: {
    curveTitle: string
    barsTitle: string
    curveSubtitle: string
    barsSubtitle: string
    tabAria: string
    tabCurve: string
    tabBars: string
    startupM0: string
    monthLabel: string
    endStateHint: string
    hoverHint: string
    netRevenue: string
    monthProfit: string
    cumulativeCashflow: string
    breakevenLine: string
    paybackMarker: string
    tickStartup: string
  }
  decision: {
    tabAria: string
    tabGoal: string
    tabScenarios: string
    tabLedger: string
    goalTitleBefore: string
    goalTitleAfter: string
    goalHint: string
    pathALabel: string
    pathBLabel: string
    leversTitle: string
    strongestLever: string
    aheadMonths: string
    newRoi: string
    scenarios: {
      conservativeSub: string
      baseSub: string
      optimisticSub: string
    }
    capitalRoi: string
    paybackTime: string
    unrecoverable: string
    projectedMonth: string
    stats: {
      unitMarginLabel: string
      unitMarginSub: string
      grossMarginLabel: string
      grossMarginSub: string
      steadyProfitLabel: string
      steadyProfitSub: string
      npvLabel: string
      npvSub: string
      irrLabel: string
      irrSub: string
      costMarginLabel: string
      costMarginSub: string
    }
    saasTitle: string
    ltvLabel: string
    ltvCacLabel: string
    infiniteZeroCac: string
    cacPaybackLabel: string
    endingMrrLabel: string
    ledgerHint: string
    copySummary: string
    copiedSummary: string
    exportCsv: string
    csvHeaders: [
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
    ]
    csvStartup: string
    csvMonth: string
    csvFilenameSuffix: string
    reportTitle: string
    reportConclusion: string
    reportDetails: string
    reportInitial: string
    reportNetProfit: string
    reportPayback: string
    reportNotPaidBack: string
    reportBreakEven: string
    reportUnitLoss: string
    reportUnitMargin: string
    colMonth: string
    colUnits: string
    colNetRevenue: string
    colTotalOut: string
    colNetProfit: string
    colCumulativeCash: string
    rowStartup: string
    rowMonth: string
    paybackBadge: string
  }
  templatesModal: {
    title: string
    desc: string
    blankModelBtn: string
    closeAria: string
    searchPlaceholder: string
    clearSearchAria: string
    capitalTiers: Record<CapitalTier | 'all', string>
    allIndustries: string
    modelTags: Record<BusinessModelType, string>
    myBadge: string
    deleteAria: string
    initLabel: string
    priceLabel: string
    emptyHint: string
  }
  compareModal: {
    title: string
    desc: string
    closeAria: string
    emptyTitle: string
    emptyDesc: string
    metaLine: string
    deleteAria: string
    roiChamp: string
    paybackChamp: string
    peakCapital: string
    exactPayback: string
    notPaidBack: string
    roi: string
    totalNetProfit: string
    monthlyBreakEven: string
    unitLoss: string
    loadBtn: string
  }
  format: {
    firstMonthProfit: string
    firstMonthProfitSub: string
    paybackMain: string
    paybackSub: string
    paybackOverHorizon: string
    paybackOverHorizonSub: string
    paybackHard: string
    paybackHardSub: string
  }
  engine: {
    warnings: {
      negativeMargin: string
      workingBuffer: string
      highRefund: string
      tightLtvCac: string
      unrecoveredInHorizon: string
    }
    verdicts: {
      dangerBadge: string
      dangerHeadlineUnitLoss: string
      dangerHeadlineNetLoss: string
      cautionSlowBadge: string
      cautionSlowHeadlineProjected: string
      cautionSlowHeadlineNever: string
      excellentBadge: string
      excellentHeadlineZero: string
      excellentHeadlineNormal: string
      healthyBadge: string
      healthyHeadline: string
      cautionEdgeBadge: string
      cautionEdgeHeadline: string
    }
    summary: {
      prepText: string
      breakevenNegative: string
      breakevenSub: string
      breakevenDaily: string
      breakevenMonthly: string
      profitPositive: string
      profitNegative: string
      joiner: string
      endPunct: string
    }
    levers: Record<SensitivityLever['id'], { title: string; hint: string; hintSub?: string }>
    scenarioLabels: {
      conservative: string
      base: string
      optimistic: string
    }
  }
  goalSeek: {
    unachievable: string
    bothPaths: string
    volumeOnly: string
    priceOnly: string
  }
  categories: Record<
    string,
    {
      name: string
      shortName: string
      description: string
    }
  >
  currencies: Record<
    CurrencyCode,
    {
      name: string
      unitName: string
    }
  >
}

export interface TemplateTranslation {
  name: string
  tagline: string
  unitLabel: string
  keywords: string[]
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
  customItems?: Record<string, { name: string; note?: string }>
}

export type TemplateDictionary = Record<string, TemplateTranslation>
