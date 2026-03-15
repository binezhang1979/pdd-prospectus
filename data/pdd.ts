// PDD Holdings 招股书核心数据
// 数据来源：SEC EDGAR F-1 Filing (拼多多招股说明书-英文.pdf)

export const ipoDetails = {
  ticker: 'PDD',
  exchange: 'NASDAQ Global Select Market',
  ipoDate: '2018-07-26',
  prospectusDate: '2018-07-25',
  pricePerADS: 19.0,
  adsOffered: 85_600_000,
  overAllotment: 12_840_000,
  adsToShares: 4, // 1 ADS = 4 Class A ordinary shares
  totalProceeds: 1_626_400_000,
  netProceeds: 1_577_608_000,
  underwritingDiscount: 48_792_000,
  underwriters: [
    { name: 'Credit Suisse', role: 'Joint Lead' },
    { name: 'Goldman Sachs (Asia) L.L.C.', role: 'Joint Lead' },
    { name: 'CICC', role: 'Joint Lead' },
    { name: 'CLSA', role: 'Co-Manager' },
    { name: 'China Renaissance', role: 'Co-Manager' },
  ],
  useOfProceeds: [
    '增强和扩展业务运营',
    '研发投入',
    '一般企业用途和营运资金（含潜在战略投资和收购）',
  ],
  lockUpPeriod: 180, // days
  totalSharesAfterIPO: 4_431_145_380,
  ipoSharesIssued: 342_400_000, // 85.6M ADS × 4
}

// 收入数据（百万人民币，兼容首页图表引用）
export const revenueData = [
  { period: '2016', marketplace: 48.3, merchandise: 456.6, total: 504.9 },
  { period: '2017', marketplace: 1740.7, merchandise: 3.4, total: 1744.1 },
  { period: 'Q1 2018', marketplace: 1384.6, merchandise: 0, total: 1384.6 },
]

// 利润表详细数据（千人民币，来自 F-1 招股书 F-7, F-55）
// 2016、2017 为全年，Q1 2018 为季度（未审计）
export const incomeStatementDetailed = {
  periods: ['2016', '2017', 'Q1 2018'],
  // ── 收入 ──
  onlineMarketplace:          [48_276,    1_740_691,  1_384_604],
  merchandiseSales:           [456_588,   3_385,      0],
  totalRevenue:               [504_864,   1_744_076,  1_384_604],
  // ── 成本 ──
  costOfMarketplace:          [-93_551,   -719_778,   -318_700],
  costOfMerchandise:          [-484_319,  -3_052,     0],
  totalCostOfRevenue:         [-577_870,  -722_830,   -318_700],
  grossProfit:                [-73_006,   1_021_246,  1_065_904],
  // ── 营业费用 ──
  salesMarketing:             [-168_990,  -1_344_582, -1_217_458],
  gna:                        [-14_793,   -133_207,   -28_761],
  rnd:                        [-29_421,   -129_181,   -72_818],
  impairmentLongTermInvest:   [0,         -10_000,    0],
  totalOperatingExpenses:     [-213_204,  -1_616_970, -1_319_037],
  operatingLoss:              [-286_210,  -595_724,   -253_133],
  // ── 营业外收支 ──
  interestIncome:             [4_460,     80_783,     50_163],
  foreignExchange:            [475,       -11_547,    -2_136],
  warrantFairValueChange:     [-8_668,    0,          0],
  otherIncomeNet:             [-2_034,    1_373,      4_085],
  lossBeforeIncomeTax:        [-291_977,  -525_115,   -201_021],
  incomeTaxExpenses:          [0,         0,          0],
  netLoss:                    [-291_977,  -525_115,   -201_021],
  // ── 归属于普通股东 ──
  deemedDistribution:         [-30_430,   0,          0],
  contributionFromHolder:     [0,         26_413,     0],
  netLossToOrdinary:          [-322_407,  -498_702,   -201_021],
}

// 兼容旧引用（百万人民币）
export const incomeStatement = incomeStatementDetailed.periods.map((period, i) => ({
  period,
  revenue: incomeStatementDetailed.totalRevenue[i] / 1000,
  costOfRevenue: incomeStatementDetailed.totalCostOfRevenue[i] / 1000,
  grossProfit: incomeStatementDetailed.grossProfit[i] / 1000,
  salesMarketing: incomeStatementDetailed.salesMarketing[i] / 1000,
  gna: incomeStatementDetailed.gna[i] / 1000,
  rnd: incomeStatementDetailed.rnd[i] / 1000,
  operatingLoss: incomeStatementDetailed.operatingLoss[i] / 1000,
  netLoss: incomeStatementDetailed.netLoss[i] / 1000,
}))

// 资产负债表详细数据（千人民币，来自 F-1 招股书 F-3~F-6, F-50~F-54）
export const balanceSheetDetailed = {
  periods: ['2016.12', '2017.12', '2018.03'],
  // ── 流动资产 ──
  cashAndEquivalents:       [1_319_843, 3_058_152,  8_634_289],
  restrictedCash:           [0,         9_370_849,  8_058_398],
  receivablesFromPayment:   [10_282,    88_173,     113_525],
  shortTermInvestments:     [290_000,   50_000,     850_000],
  amountsDueFromRelated:    [92_647,    442_912,    515_497],
  prepaymentsAndOther:      [40_731,    127_742,    210_850],
  totalCurrentAssets:       [1_753_503, 13_137_828, 18_382_559],
  // ── 非流动资产 ──
  longTermInvestment:       [15_000,    5_000,      0],
  propertyAndEquipment:     [2_248,     9_279,      9_897],
  intangibleAsset:          [0,         0,          2_789_354],
  loanToRelatedParty:       [0,         162_363,    164_199],
  totalNonCurrentAssets:    [17_248,    176_642,    2_963_450],
  totalAssets:              [1_770_751, 13_314_470, 21_346_009],
  // ── 流动负债 ──
  amountsDueToRelated:      [24_976,    76_057,     142_003],
  customerAdvances:         [2_154,     56_453,     85_657],
  payableToMerchants:       [1_116_798, 9_838_519,  8_594_240],
  accruedExpensesAndOther:  [41_832,    360_393,    516_896],
  merchantDeposits:         [219_472,   1_778_085,  2_414_648],
  warrantLiability:         [9_064,     0,          0],
  totalCurrentLiabilities:  [1_414_296, 12_109_507, 11_753_444],
  totalLiabilities:         [1_414_296, 12_109_507, 11_753_444],
  // ── 夹层权益 ──
  totalMezzanineEquity:     [782_733,   2_196_921,  10_950_505],
  // ── 股东权益（赤字）──
  additionalPaidInCapital:  [21_531,    61_326,     74_936],
  accumulatedOCI:           [24_580,    -23_101,    -121_176],
  accumulatedDeficits:      [-472_445,  -1_030_237, -1_311_754],
  totalShareholdersDeficits:[-426_278,  -991_958,   -1_357_940],
}

// 兼容旧引用
export const balanceSheet = balanceSheetDetailed.periods.map((period, i) => ({
  period,
  cash: balanceSheetDetailed.cashAndEquivalents[i] / 1000,
  restrictedCash: balanceSheetDetailed.restrictedCash[i] / 1000,
  totalAssets: balanceSheetDetailed.totalAssets[i] / 1000,
  payableToMerchants: balanceSheetDetailed.payableToMerchants[i] / 1000,
  merchantDeposits: balanceSheetDetailed.merchantDeposits[i] / 1000,
  totalCurrentLiabilities: balanceSheetDetailed.totalCurrentLiabilities[i] / 1000,
  mezzanineEquity: balanceSheetDetailed.totalMezzanineEquity[i] / 1000,
  shareholdersDeficits: balanceSheetDetailed.totalShareholdersDeficits[i] / 1000,
}))

// 现金流详细数据（千人民币，来自 F-1 招股书 F-9, F-57）
// 2016/2017 为全年，Q1 2018 为季度（未审计）
export const cashFlowDetailed = {
  periods: ['2016', '2017', 'Q1 2018'],
  operating: [
    { label: '净亏损',                       values: [-291_977,  -525_115,  -201_021] },
    { label: '调整项目：',                   values: [null, null, null], header: true },
    { label: '折旧及摊销',                   values: [756,       2_265,     41_702], indent: true },
    { label: '长期投资减值',                 values: [0,         10_000,    0], indent: true },
    { label: '认股权证公允价值变动',          values: [8_668,     0,         0], indent: true },
    { label: '利息收入',                     values: [0,         -2_573,    -1_836], indent: true },
    { label: '处置固定资产损失',              values: [0,         64,        0], indent: true },
    { label: '股权激励费用',                 values: [4_064,     13_380,    13_610], indent: true },
    { label: '经营性资产负债变动：',          values: [null, null, null], header: true },
    { label: '受限现金',                     values: [0,         -9_370_849, 1_312_451], indent: true },
    { label: '应收在线支付平台款项',          values: [-8_316,    -77_891,   -25_352], indent: true },
    { label: '应收关联方款项',               values: [-2_748,    -350_265,  -72_585], indent: true },
    { label: '预付款项及其他流动资产',        values: [98_715,    -87_614,   -78_132], indent: true },
    { label: '应付关联方款项',               values: [-42_319,   51_081,    65_946], indent: true },
    { label: '客户预收款',                   values: [-102_731,  54_299,    29_204], indent: true },
    { label: '应付商家款项',                 values: [1_091_603, 8_721_721, -1_244_279], indent: true },
    { label: '应计费用及其他负债',            values: [-95_410,   318_363,   152_653], indent: true },
    { label: '商家保证金',                   values: [219_472,   1_558_613, 636_563], indent: true },
    { label: '经营活动现金流净额',            values: [879_777,   315_479,   628_924], bold: true },
  ],
  investing: [
    { label: '购买短期投资',                 values: [-320_000,  -1_393_000, -800_000], indent: true },
    { label: '出售短期投资所得',              values: [30_000,    1_633_000,  0], indent: true },
    { label: '购买长期投资',                 values: [-15_000,   0,          0], indent: true },
    { label: '购买固定资产',                 values: [-2_301,    -8_921,     -1_556], indent: true },
    { label: '处置固定资产所得',              values: [0,         362,        0], indent: true },
    { label: '向关联方贷款',                 values: [0,         -159_790,   0], indent: true },
    { label: '投资活动现金流净额',            values: [-307_301,  71_651,     -801_556], bold: true },
  ],
  financing: [
    { label: '视同分配',                     values: [-18_326,   0,          0], indent: true },
    { label: '发行可转换优先股所得',          values: [511_911,   1_446_906,  5_824_568], indent: true },
    { label: '发行费用',                     values: [-7_047,    -15_369,    0], indent: true },
    { label: '回购 B 类普通股',              values: [0,         -32_677,    0], indent: true },
    { label: '筹资活动现金流净额',            values: [486_538,   1_398_860,  5_824_568], bold: true },
  ],
  supplement: [
    { label: '汇率变动对现金的影响',          values: [20_397,    -47_681,    -75_799] },
    { label: '现金及等价物净增加额',          values: [1_079_411, 1_738_309,  5_576_137], bold: true },
    { label: '期初现金及等价物余额',          values: [240_432,   1_319_843,  3_058_152] },
    { label: '期末现金及等价物余额',          values: [1_319_843, 3_058_152,  8_634_289], bold: true },
  ],
}

// 兼容旧引用（百万人民币，用于图表）
export const cashFlowData = cashFlowDetailed.periods.map((period, i) => ({
  period,
  operating: +(cashFlowDetailed.operating.find(r => r.bold)!.values[i]! / 1000).toFixed(1),
  investing: +(cashFlowDetailed.investing.find(r => r.bold)!.values[i]! / 1000).toFixed(1),
  financing: +(cashFlowDetailed.financing.find(r => r.bold)!.values[i]! / 1000).toFixed(1),
}))

// 用户增长数据（滚动12个月）
export const userGrowth = [
  { period: 'Q1 2017', activeBuyers: 67.7, annualSpending: 308.7, mau: 15.0 },
  { period: 'Q2 2017', activeBuyers: 99.7, annualSpending: 385.0, mau: 32.8 },
  { period: 'Q3 2017', activeBuyers: 157.7, annualSpending: 449.2, mau: 71.1 },
  { period: 'Q4 2017', activeBuyers: 244.8, annualSpending: 576.9, mau: 141.0 },
  { period: 'Q1 2018', activeBuyers: 294.9, annualSpending: 673.9, mau: 166.2 },
  { period: 'Q2 2018', activeBuyers: 343.6, annualSpending: 762.8, mau: 195.0 },
]

// GMV 数据（十亿人民币，滚动12个月）
export const gmvData = [
  { period: 'Q1 2017', gmv: 20.9 },
  { period: 'Q2 2017', gmv: 38.4 },
  { period: 'Q3 2017', gmv: 70.9 },
  { period: 'Q4 2017', gmv: 141.2 },
  { period: 'Q1 2018', gmv: 198.7 },
  { period: 'Q2 2018', gmv: 262.1 },
]

// 订单量（十亿，滚动12个月）
export const orderData = [
  { period: '2017', orders: 4.3 },
  { period: 'TTM Jun 2018', orders: 7.5 },
]

// IPO 后股权结构
export const shareholderStructure = [
  { name: '黄峥 (Zheng Huang)', shares: '46.8%', votingPower: '89.8%', shareClass: 'Class B' },
  { name: '腾讯 (Tencent)', shares: '17.8%', votingPower: '3.4%', shareClass: 'Class A' },
  { name: '高榕资本 (Banyan Partners)', shares: '9.3%', votingPower: '1.8%', shareClass: 'Class A' },
  { name: '红杉资本 (Sequoia)', shares: '7.5%', votingPower: '1.5%', shareClass: 'Class A' },
  { name: '其他股东', shares: '18.6%', votingPower: '3.5%', shareClass: 'Class A' },
]

// 股本结构
export const shareCapital = {
  classA: 2_356_697_680,
  classB: 2_074_447_700,
  totalOrdinary: 4_431_145_380,
  optionsOutstanding: 581_972_860,
  fullyDiluted: 5_013_118_240,
  classAVotePerShare: 1,
  classBVotePerShare: 10,
}

// 融资历程（招股书 p.66 Capitalization）
export const fundingRounds = [
  { round: 'Series A1', shares: 71_849_380, amountRMB: 28_817, page: 66 },
  { round: 'Series A2', shares: 238_419_800, amountRMB: 104_718, page: 66 },
  { round: 'Series B1', shares: 211_588_720, amountRMB: 219_448, page: 66 },
  { round: 'Series B2', shares: 27_781_280, amountRMB: 29_451, page: 66 },
  { round: 'Series B3', shares: 145_978_540, amountRMB: 153_009, page: 66 },
  { round: 'Series B4', shares: 292_414_780, amountRMB: 327_786, page: 66 },
  { round: 'Series C1', shares: 56_430_180, amountRMB: 96_052, page: 66 },
  { round: 'Series C2', shares: 238_260_780, amountRMB: 638_863, page: 66 },
  { round: 'Series C3', shares: 241_604_260, amountRMB: 679_273, page: 66 },
  { round: 'Series D', shares: 551_174_340, amountRMB: 8_673_088, page: 66 },
]

// IPO 稀释分析（招股书 p.69）
export const dilutionAnalysis = {
  existingShareholders: { shares: 4_088_745_380, pct: 92.3, totalConsideration: 1_261_278_000, considerationPct: 43.7, avgPricePerShare: 0.31, avgPricePerADS: 1.23 },
  newInvestors: { shares: 342_400_000, pct: 7.7, totalConsideration: 1_626_400_000, considerationPct: 56.3, avgPricePerShare: 4.75, avgPricePerADS: 19.00 },
  totalShares: 4_431_145_380,
  ntbvBeforeIPO: 1_084_600_000, // US$ net tangible book value
  ntbvPerShareBefore: 0.62,
  ntbvPerADSBefore: 2.48,
  ntbvAfterIPO: 2_657_300_000,
  ntbvPerShareAfter: 0.60,
  ntbvPerADSAfter: 2.40,
  dilutionPerShare: 4.15,
  dilutionPerADS: 16.60,
  page: 68,
}

// 公司架构（招股书 p.73-74）
export const corporateStructure = {
  holdingCompany: 'Pinduoduo Inc. (Cayman Islands)',
  hkSubsidiary: 'HongKong Walnut Street Limited',
  wfoes: ['杭州微米网络技术有限公司 (Hangzhou Weimi)', '拼趣（上海）信息技术有限公司', '深圳前海新知江信息技术有限公司'],
  vie: '杭州埃米网络科技有限公司 (Hangzhou Aimi)',
  vieSubsidiary: '上海寻梦信息技术有限公司 (Shanghai Xunmeng)',
  vieShareholding: [
    { name: '陈磊 (Lei Chen)', pct: 86.6 },
    { name: '孙沁 (Qin Sun)', pct: 4.4 },
    { name: '张震 (Zhen Zhang)', pct: 0.1 },
    { name: '林芝腾讯科技有限公司', pct: 8.9 },
  ],
  page: 73,
}

// 股权激励计划（招股书 p.146-148）
export const equityIncentivePlans = [
  {
    name: '2015 Global Share Plan',
    approvedDate: '2015 年 9 月',
    maxShares: 581_972_860,
    shareClass: 'Class A',
    granted: 581_972_860,
    exercisePrice: 'nominal',
    maxTerm: 10,
    page: 146,
  },
  {
    name: '2018 Share Incentive Plan',
    approvedDate: '2018 年 7 月',
    maxShares: 363_130_400,
    shareClass: 'Class A',
    annualIncrease: '每年 1 月 1 日增加：取 (i) 上年末总股本的 1% 与 (ii) 董事会决定的数量 二者中较小值',
    granted: 0,
    maxTerm: 10,
    page: 148,
  },
]

// 拼多多合伙人制度（招股书 p.38, p.145）
export const partnershipSystem = {
  description: 'Pinduoduo Partnership 有权提名执行董事和推荐 CEO',
  executiveDirectors: '董事会 ≤5 人时设 2 名执行董事，6-9 人时设 3 名',
  ceoNomination: '合伙制提名 → 提名委员会确认 → 董事会任命；连续三位候选人被否决后董事会可自行任命',
  members: '主要由管理层组成',
  page: 145,
}

// 核心竞争优势（招股书 p.6）
export const strengths = [
  { title: '创新电商平台', desc: '开创"拼团"模式，快速增长', en: 'Innovative "new e-commerce" platform with rapid growth' },
  { title: '高性价比商品', desc: '严格品控，物美价廉', en: 'Value-for-money merchandise with a strong focus on quality control' },
  { title: '高活跃买家群', desc: '社交互动的趣味购物体验', en: 'Highly active buyer base cultivated by a fun and interactive shopping experience' },
  { title: '技术驱动', desc: '大数据、AI 和机器学习能力', en: 'Strong commitment to technology' },
  { title: '资深管理团队', desc: '丰富的技术与运营背景', en: 'Experienced management team with extensive technology and operational background' },
]
export const strengthsPage = 6

// 增长策略（招股书 p.6）
export const strategies = [
  { zh: '扩大买家基础和参与度', en: 'Increase our buyer base and engagement' },
  { zh: '拓展商品品类和选择', en: 'Expand merchandise choices and offerings' },
  { zh: '提升品牌认知度，坚持严格品控', en: 'Enhance brand recognition and continue to adhere to strict quality control' },
  { zh: '进一步提升技术能力', en: 'Further improve technology capability' },
  { zh: '寻求精选战略投资和扩张机会', en: 'Pursue select strategic investment and expansion opportunities' },
  { zh: '吸引和留住人才', en: 'Attract and retain talents' },
]
export const strategiesPage = 6

// 风险因素（招股书 p.17-61, RISK FACTORS）
export interface RiskItem {
  zh: string
  en: string
  summary?: string // 中文要点摘要（含关键数据）
  page: number
  isKey?: boolean // 关键风险高亮
}

export interface RiskCategory {
  category: string
  categoryEn: string
  level: 'high' | 'medium' | 'low'
  levelReason?: string
  startPage: number
  items: RiskItem[]
}

export const riskFactors: RiskCategory[] = [
  {
    category: '业务与行业风险',
    categoryEn: 'Risks Related to Our Business and Industry',
    level: 'high',
    startPage: 17,
    items: [
      { zh: '运营历史有限，无法保证维持增长率', summary: '2015 年才开始商业运营，运营历史极短。截至 2018 年 6 月活跃买家约 3.44 亿、活跃商家 170 万。营收从 2016 年 RMB 5.05 亿增至 2017 年 RMB 17.44 亿（+245.5%），Q1 2017 仅 RMB 3,700 万到 Q1 2018 已达 RMB 13.85 亿。在线营销服务自 2017 年起贡献几乎全部收入，但历史高增长不代表未来可持续。', en: 'Our limited operating history makes it difficult to evaluate our business and prospects. We cannot guarantee that we will be able to maintain the growth rate that we have experienced to date.', page: 17, isKey: true },
      { zh: '无法预判买家需求或适应变化，可能严重影响业务', summary: '2015 年至 2017 年 Q1 曾运营名为"拼好货"（Pinhaohuo）的自营电商业务，品类包括生鲜等易腐产品，后完成向纯平台模式的转型。需持续适应移动互联网技术变革和买家偏好变化，包括产品质量与真实性、配送效率、售后服务等维度。假冒或未授权产品的公众认知（即使不属实或系个案）可能损害品牌，且依赖第三方物流使配送体验不完全可控。', en: 'If we fail to anticipate buyer needs and provide products and services to attract and retain buyers, or fail to adapt our services or business model to changing buyer needs or emerging industry standards, our business may be materially and adversely affected.', page: 17 },
      { zh: '品牌或声誉受损可能严重影响业务', summary: '"拼多多"品牌认知度对业务至关重要。假冒、违法商品的公众认知（即使不实）可能损害声誉，第三方可能以公司名义进行欺诈。品牌维护涉及产品质量、配送效率、售后服务和品牌推广等多个维度。', en: 'Any harm to our brand or reputation may materially and adversely affect our business and results of operations.', page: 18 },
      { zh: '第三方物流服务中断可能严重影响业务', summary: '平台商品由商家直接发货给买家，使用多种第三方物流服务商。物流中断、延迟、损坏、丢失均会影响用户体验。竞争对手可能影响物流商提高运费或降低服务优先级，恶劣天气和自然灾害也可能造成配送中断。', en: 'Our merchants use a variety of third-party logistics service providers. Service interruptions, failures, or constraints of these logistics service providers could severely harm our business and prospects.', page: 18 },
      { zh: '社交网络功能变动可能限制买家增长', summary: '高度依赖微信（Weixin）和 QQ 等社交网络实现拼团分享和买家获取，产生低成本自然流量。买家通过社交网络分享产品信息、邀请亲友组团，新买家再向更广的社交网络传播，形成指数级增长。公司无法准确区分和量化来自平台本身与社交网络的流量占比，日常运营更关注整体 GMV。若微信/QQ 收费、停止支持或功能变更，可能找不到同等规模的替代平台。', en: 'Any change, disruption, discontinuity in the features and functions of major social networks could severely limit our ability to continue growing our buyer base, and our business may be materially and adversely affected.', page: 19, isKey: true },
      { zh: '面临激烈竞争，可能失去市场份额', summary: '竞争对手分四类：(i) 中国主要电商公司，(ii) 传统零售商，(iii) 垂直品类零售商，(iv) 可能进入电商领域的大型互联网公司。对手拥有更长运营历史、更强品牌认知和更充裕的财务资源，也可能模仿"拼团"购买模式或推出类似创新。', en: 'We face intense competition, and if we fail to compete effectively, we may lose market share, buyers and merchants.', page: 19, isKey: true },
      { zh: '无法维持和扩展商家关系将损害收入', summary: '依赖商家提供有吸引力的商品和价格。标准协议不限制商家与竞争对手合作，商家可能因竞争、营销效果不佳、合规争议等原因流失。商家满意度直接影响平台商品丰富度和买家体验。', en: 'If we fail to maintain and expand our relationships with merchants, our revenues and results of operations will be harmed.', page: 20 },
      { zh: 'IT 系统中断可能影响服务能力', summary: '依赖外部云服务提供商存储数据、分析大数据、更新买家数据库和画像。促销活动期间可能出现流量和订单激增。风险来源包括电信故障、计算机病毒、黑客攻击、物理或电子入侵。后果可能导致平台不可用或响应缓慢、交易处理延迟或错误、数据丢失、无法接受或履行订单。', en: 'Any disruption to our IT systems could materially affect our ability to maintain the satisfactory performance of our IT systems and deliver consistent services to our buyers and merchants.', page: 20 },
      { zh: '过去持续亏损，未来可能继续亏损', summary: '2016 年净亏损 RMB 2.92 亿，2017 年净亏损 RMB 5.25 亿（US$8,370 万），Q1 2018 净亏损 RMB 2.01 亿（US$3,200 万）。销售和营销费用从 2016 年 RMB 1.69 亿飙升至 2017 年 RMB 13.45 亿（增长约 7 倍），Q1 2017 的 RMB 7,390 万到 Q1 2018 的 RMB 12.18 亿（增长约 16 倍），主要归因于广告费用和促销活动支出。亏损抵扣未来应税所得可能因公司架构重组和主要经营实体变更而受限。', en: 'We have incurred net losses in the past, and we may continue to incur losses in the future.', page: 21, isKey: true },
      { zh: '依赖关键员工，人才流失影响业务', summary: '创始人兼 CEO 黄峥及管理团队对公司愿景、战略方向至关重要。中国技术人才竞争激烈，合适候选人有限。关键人员流失可能影响公司战略执行。', en: 'Our success depends on the continuing efforts of our key employees. If we fail to hire, retain and motivate our key employees, our business may suffer.', page: 21 },
      { zh: '无法有效管理增长或执行战略', summary: '业务快速增长，需持续扩大员工队伍和办公设施，改进交易处理、技术、运营和财务系统。快速扩张可能对管理和运营资源造成压力。', en: 'If we are unable to manage our growth or execute our strategies effectively, our business and prospects may be materially and adversely affected.', page: 22 },
      { zh: '平台假货、违禁品或侵权商品责任', summary: '截至 2018 年 6 月的 12 个月内，平台有 170 万活跃商家，监管难度极大。2018 年 1 月被政府要求加强平台出版物经销商资质监管并回应侵权投诉；2018 年 7 月在美国被提起商标侵权诉讼，指控平台销售假冒和未授权商品。2017 年初发现一名员工收受商家贿赂以获取优待，已报告政府并被刑事定罪。PRC 法律下潜在责任包括禁令、整改、赔偿、行政处罚甚至刑事责任。商家可能进行虚假交易以人为抬高销售记录和搜索排名，导致 GMV、总订单量等关键运营指标虚高。标准合同虽要求商家赔偿平台损失，但执行可能需要漫长且昂贵的法律程序。某些商品（如处方药、外币）不得通过电商平台销售。', en: 'We may incur liability for counterfeit, unauthorized, illegal, or infringing products sold or misleading information available on our platforms.', page: 22, isKey: true },
      { zh: '消费者保护法、产品责任索赔风险', summary: '根据 PRC 消费者保护法，平台不提供消费者真实姓名、地址和联系方式时可能被追究责任。如知道或应知商家侵犯消费者权益而未采取措施，将与商家承担连带责任。公司不维护产品责任保险。2013 年 12 月启动电商法立法，2018 年 6 月全国人大常委会公布第三稿，对平台施加"合理注意义务"（duty of reasonable care），涉及消费者生命健康的产品和服务需审核商家资质。产品覆盖服装、鞋包、母婴、食品饮料、生鲜、家电、家居、化妆品、运动、汽车配件等品类。', en: 'We may be subject to claims under consumer protection laws, including health and safety claims and product liability claims, if property or people are harmed by the products and services sold on our platform.', page: 24 },
      { zh: '品类扩展面临挑战', summary: '已覆盖服装、鞋包、母婴、食品饮料、生鲜、电器、家居、化妆品、运动、汽车配件等品类。扩展新品类面临不熟悉商品属性和缺乏买家行为数据的挑战。', en: 'We may face challenges in expanding our product offerings.', page: 25 },
      { zh: '高度依赖腾讯提供的服务', summary: '腾讯为主要股东之一，拥有微信和 QQ 两大社交平台。合作领域涵盖微信小程序（平台重要接入点之一）、支付处理、广告、云技术，已签署战略合作框架协议。若腾讯的服务受限、收费提高或终止合作，将严重影响公司的用户获取和业务运营。', en: 'Tencent provides services to us in connection with various aspects of our operations. If such services become limited, restricted, curtailed or less effective or more expensive in any way or become unavailable to us for any reason, our business may be materially and adversely affected.', page: 25, isKey: true },
      { zh: '移动平台和互联网基础设施故障风险', summary: '所有销售通过拼多多移动平台在线完成，依赖国有电信运营商提供互联网接入。基础设施中断将直接影响交易处理和平台可用性。', en: 'We rely on proper operation and maintenance of our mobile platform and internet infrastructure and telecommunications networks in China.', page: 26 },
      { zh: '收购、投资或战略联盟可能分散管理精力', summary: '未来可能进行少数股权投资、整体收购或资产收购，整合成本和时间可能超预期，分散管理层对核心业务的关注。', en: 'We may engage in acquisitions, investments or strategic alliances in the future, which could require significant management attention and materially and adversely affect our business and results of operations.', page: 26 },
      { zh: '软件缺陷或客户服务不力损害声誉', summary: '平台和内部系统依赖高度技术性和复杂性的软件，代码错误可能到发布后才被发现，影响用户体验和公司声誉。', en: 'Undetected programming errors or flaws or failure to maintain effective customer service could harm our reputation, which would materially and adversely affect our results of operations.', page: 26 },
      { zh: '大数据合规与网络安全法规', summary: '业务产生和处理大量数据，面临三大挑战：系统数据保护（含防外部攻击和员工不当使用）、隐私安全、法规合规。需遵守中国网络安全法，可能被政府要求共享收集的个人信息和数据。处罚包括罚款、暂停业务、吊销许可证。全球范围内监管机构正采纳或考虑更严格的数据保护立法（如 GDPR 等），法律实践中的解释存在不确定性。', en: 'Our business generates and processes a large amount of data, and we are required to comply with PRC laws relating to cyber security.', page: 27 },
      { zh: '用户和商家信息安全泄露风险', summary: '大部分订单和支付通过移动 App 完成，所有在线支付通过第三方支付服务结算。需保护的数据类型包括买家个人信息、支付信息和交易信息。已采取加密技术等安全措施，但对第三方支付服务商的安全策略控制有限。技术进步、黑客技能提升和密码学新发现等可能导致现有安全技术被突破。', en: 'Failure to protect confidential information of buyers, merchants and our network against security breaches could damage our reputation and brand and substantially harm our business and results of operations.', page: 27 },
      { zh: '依赖第三方支付服务', summary: '平台所有在线支付均通过第三方支付服务商结算。结算模式为商业银行开设内部专用账户接收买家付款，公司提交交易真实性验证材料后银行向商家和公司分配付款。中国商业银行对买家银行账户向第三方支付的自动转账金额设有限额。2017 年 11 月央行发布通知调查金融机构和第三方支付向无牌照实体非法提供结算服务。如央行认定合作模式违法，银行账户利息收入可能被没收，并处 1 至 5 倍罚款。其他风险包括用户不满、竞争加剧、支付规则变更、信息安全、系统故障、银行手续费上升、资金管理失误或员工欺诈。', en: 'We rely on commercial banks and third-party online payment service providers for payment processing and escrow services on our platform.', page: 28 },
      { zh: '缺少必要审批、许可或牌照', summary: '需持有 ICP 许可证等多项证照，受商务部（MOFCOM）和工信部（MIIT）等多部门监管。外商投资企业从事网上销售还需额外审批。2017 年 10 月被地方监管部门要求公开企业商家营业执照信息并对个人商家进行身份验证标签。政府有权对违规行为实施罚款、没收收入、吊销营业执照、要求停业。还需遵守劳动法，包括医疗、生育、工伤、失业保险和养老金等法定福利。截至招股书日期未收到任何警告或处罚。', en: 'Any lack of additional requisite approvals, licenses or permits or failure to comply with any requirements of PRC laws, regulations and policies may materially and adversely affect our daily operations and hinder our growth.', page: 29 },
      { zh: '公众审视、负面媒体报道和恶意举报', summary: '日处理交易量极大，吸引公众、监管机构和媒体关注。可能面临恶意举报、投诉和负面媒体报道，调查和应对将消耗大量管理资源和时间。', en: 'We may increasingly become a target for public scrutiny, including complaints to regulatory agencies, negative media coverage, and malicious reports.', page: 30 },
      { zh: '在线营销服务受广告法约束', summary: '2017 年在线营销服务占收入 69.3%，Q1 2018 占 80.0%，是核心收入来源。SAIC 于 2016 年 7 月颁布、2016 年 9 月生效的《互联网广告管理暂行办法》将互联网广告定义为通过互联网媒体以任何形式推广商品或服务的商业广告，包括付费搜索结果。付费搜索结果须与自然搜索结果明确区分。特定类型产品/服务的广告需确认广告主已获政府审批（经营资质、质量检验证明等）。违规处罚包括罚款、没收广告费，严重违法可暂停或吊销营业执照/广告经营许可证。', en: 'Our online marketing services constitute internet advertisement, which subjects us to laws, rules and regulations applicable to advertising.', page: 31 },
      { zh: '知识产权侵权索赔风险', summary: '可能面临中国、美国或其他司法管辖区的专利持有人执法。中国专利法的适用和解释仍在演变，存在不确定性。使用部分开源软件，面临所有权和许可条款合规性挑战，部分许可可能要求分发者公开源代码或以不利条件/免费提供衍生作品。后果包括赔偿、被禁止使用相关知识产权、支付许可费或被迫开发替代方案。', en: 'We may be subject to intellectual property infringement claims, which may be expensive to defend and may disrupt our business and operations.', page: 32 },
      { zh: '知识产权保护不足', summary: '依赖商标、版权、专利、域名和专有技术等知识产权，通过保密协议、发明转让协议和竞业禁止协议保护。已发现仿冒网站试图混淆或转移流量，正考虑提起诉讼。在中国注册、维护和执行知识产权非常困难，法律法规的司法解释和执行可能不一致且缺乏明确指导。知识产权侵权诉讼可能导致高额费用和不确定结果。', en: 'We may not be able to prevent others from unauthorized use of our intellectual property, which could harm our business and competitive position.', page: 32 },
      { zh: '商家税收合规收紧影响平台', summary: '大量平台商家可能存在税务登记不完善。税务机关可能要求平台协助税务执法，包括披露交易记录、银行账户信息或代扣代缴。更严格的税收合规可能增加商家经营成本导致商家流失。', en: 'Tightening of tax compliance efforts that affect merchants on our platform could materially and adversely affect our business, financial condition and results of operations.', page: 33 },
      { zh: '季节性销售波动', summary: 'Q1 春节期间流量和订单较少，Q4 在线销售显著高于前三季度。', en: 'Our business may be subject to seasonal sales fluctuations which could result in volatility or have an adverse effect on the market price of our ADSs.', page: 33 },
      { zh: '股权激励导致费用增加', summary: '设立 2015 Plan 和 2018 Plan 两个股权激励计划。2015 Plan 最大发行量 581,972,860 股 A 类普通股，已全部授出（其中 259,360,000 份期权于 2018 Q2 授出）。2018 Q2 还向创始人控制的公司授予 254,473,500 股 A 类普通股以奖励其贡献，预期产生大额股权激励费用。2018 Plan 新增额度 363,130,400 股，从 2019 年 1 月 1 日起每年可增加前一财年末总股数的 1.0% 或董事会决定的较小数量。可能重新评估归属时间表、锁定期和行权价等关键条款。', en: 'We have granted and may continue to grant options and other types of awards under our share incentive plan, which may result in increased share-based compensation expenses.', page: 34 },
      { zh: '内控重大缺陷，财务报告准确性存疑', summary: '审计中发现内控存在重大缺陷（material weakness），定义来源于 PCAOB。具体问题是缺乏足够的具备 US GAAP 和 SEC 报告要求知识的财务报告和会计人员。《萨班斯-奥克斯利法案》Section 404 要求从 2019 年 12 月 31 日财年起的年报（Form 20-F）中包含管理层内控有效性报告。一旦不再是"新兴成长型公司"，独立注册会计师还须对内控出具鉴证报告。尚未进行全面内部控制评估，可能存在更多未发现的缺陷。后果包括财务报表重大错报、无法满足报告义务、欺诈风险、潜在退市、监管调查、民事/刑事制裁，以及可能需要重述前期财务报表。', en: 'If we fail to implement and maintain an effective system of internal controls to remediate our material weakness over financial reporting, we may be unable to accurately report our results of operations, meet our reporting obligations or prevent fraud.', page: 34 },
      { zh: '中美贸易政策变动风险', summary: '美国政府近期对中国制造产品加征关税，中美贸易摩擦升级可能影响平台商家及整体业务环境。', en: 'Changes in U.S. and international trade policies, particularly with regard to China, may adversely impact our business and operating results.', page: 35 },
      { zh: '没有商业保险', summary: '中国保险业仍处于早期阶段，公司不持有任何商业责任险或业务中断险。一旦发生重大事故将无保险赔付。', en: 'We do not have any business insurance coverage.', page: 36 },
      { zh: '自然灾害和公共卫生事件风险', summary: '自然灾害、疫情等突发事件可能导致设施和物流配送网络临时关闭，严重中断日常运营，并可能影响中国经济整体表现。', en: 'We face risks related to natural disasters, health epidemics and other outbreaks, which could significantly disrupt our operations.', page: 36 },
      { zh: '"受控公司"可豁免部分治理要求', summary: '创始人黄峥拥有超过 50% 投票权，符合 Nasdaq Stock Market Rules 定义的"受控公司"。可豁免多数董事独立性要求、提名委员会和薪酬委员会全部由独立董事组成的要求。目前不打算依赖这些豁免。', en: 'We will be a "controlled company" within the meaning of the Nasdaq Stock Market Rules and, as a result, may rely on exemptions from certain corporate governance requirements that provide protection to shareholders of other companies.', page: 36 },
    ],
  },
  {
    category: '公司架构风险',
    categoryEn: 'Risks Related to Our Corporate Structure',
    level: 'medium',
    levelReason: 'VIE 架构为中概股共性结构风险，重要但非 PDD 独有',
    startPage: 36,
    items: [
      { zh: 'VIE 协议可能不符合中国法规', summary: '拼多多作为开曼群岛公司，其 WFOE 被视为外商投资企业，不具备直接持有增值电信业务经营许可证（VATS License）的资格（外资不得持有增值电信服务提供商超过 50% 股权，电子商务除外），因此通过 VIE 协议控制实际运营实体杭州埃米和上海寻梦。PRC 法律顾问认为当前结构合法，但存在重大不确定性。若被认定违规，监管部门可采取的处罚措施包括：吊销营业执照/经营许可、中止或限制运营、罚没收入、要求重组（终止 VIE 协议、注销股权质押）、限制或禁止使用 IPO 募资资金。', en: 'If the PRC government finds that the agreements that establish the structure for operating some of our operations in China do not comply with PRC regulations relating to the relevant industries, or if these regulations or the interpretation of existing regulations change in the future, we could be subject to severe penalties or be forced to relinquish our interests in those operations.', page: 36, isKey: true },
      { zh: '拼多多合伙人制度影响股东权利', summary: '招股书完成后生效的公司章程赋予 Pinduoduo Partnership 任命执行董事和提名 CEO 的权利。提名流程：合伙制提名 → 提名委员会确认 → 董事会任命；若连续三位候选人被否决，董事会方可自行任命 CEO。合伙制成员主要为管理层，其利益（如奖金池分配）可能与普通股东不一致。', en: 'The Pinduoduo Partnership and its related arrangements may impact your ability to appoint Executive Directors and nominate the chief executive officer of the company, and the interests of the Pinduoduo Partnership may conflict with your interests.', page: 38 },
      { zh: '《外商投资法》草案可能影响业务', summary: '2015 年 1 月商务部（MOFCOM）发布《外商投资法》草案征求公众意见，截至 2018 年招股书日期未发布新草案。草案引入"实际控制"概念，区分"中方控制"和"外方控制"。若拼多多的 VIE 结构被认定为非"中方控制"且业务被归入"禁止类"，VIE 协议可能被认定无效和违法，需解除 VIE 安排或剥离相关业务。', en: 'Our business may be significantly affected by the draft Foreign Investment Law, if implemented as proposed.', page: 38 },
      { zh: 'VIE 协议控制力不如直接持股', summary: 'VIE 贡献占合并总收入：2016 年 72.4%、2017 年 100.0%、Q1 2018 年 100.0%。协议控制不等于股权控制——直接持股可通过股东权利更换董事会进而更换管理层，但协议控制只能依赖对方履约。VIE 股东可能违约、不配合或作出损害公司利益的行为，争议解决需依赖中国法律和仲裁程序。', en: 'We rely on contractual arrangements with our VIE and its shareholders for a large portion of our business operations, which may not be as effective as direct ownership in providing operational control.', page: 39 },
      { zh: 'VIE 或其股东未履约将严重影响业务', summary: 'VIE 股东虽签署了不可撤销的投票权委托协议（授权杭州微米行使股东权利），但若违约，公司只能依赖中国法律救济（要求实际履行、禁令救济、损害赔偿），效果不确定。中国法律体系不够成熟，VIE 相关争议先例极少。仲裁裁决为终局裁决不可上诉，但败诉方不执行时需通过法院承认，执行需额外费用和时间。', en: 'Any failure by our VIE or its shareholders to perform their obligations under our contractual arrangements with them would have a material and adverse effect on our business.', page: 40 },
      { zh: 'VIE 股东可能存在利益冲突', summary: 'VIE（杭州埃米）股权结构：陈磊（Lei Chen）86.6%、孙沁（Qin Sun）4.4%、张震（Zhen Zhang）0.1%，林芝腾讯科技有限公司持有 8.9%（系公司股东关联方）。股东同时是公司董事或员工，存在潜在利益冲突。具体风险包括：股东可能违约或拒绝续约；离婚时配偶可能主张 VIE 股权为夫妻共同财产；股东去世后继承人不受 VIE 协议约束。虽有配偶同意书和继承人约束条款，但在中国法律下执行力存疑。除独家购买权协议外，无其他利益冲突解决安排。', en: 'The shareholders of our VIE may have potential conflicts of interest with us, which may materially and adversely affect our business and financial condition.', page: 40 },
      { zh: 'VIE 协议可能面临税务审查', summary: 'VIE 关联交易可能被中国税务机关审查。如认定不符合公允交易原则（arm\'s length basis），可能进行转让定价调整——减少 VIE 费用扣除、增加其税负，且不会相应减少杭州微米的税费，还可能加收滞纳金和罚款。', en: 'Contractual arrangements in relation to our VIE may be subject to scrutiny by the PRC tax authorities and they may determine that we or our VIE owes additional taxes.', page: 41 },
      { zh: 'VIE 破产或清算导致资产流失', summary: 'VIE 及其子公司持有关键运营资产（知识产权、经营场所、VATS 牌照等）。若 VIE 破产或清算，第三方债权人可能对这些资产主张权利，公司将丧失使用权。虽然协议禁止 VIE 未经同意处置资产，但破产/清算时独立债权人的权利仍可能优先。', en: 'We may lose the ability to use and enjoy assets held by our VIE that are material to the operation of certain portion of our business if the VIE goes bankrupt or become subject to a dissolution or liquidation proceeding.', page: 42 },
      { zh: '公章管理不善风险', summary: '在中国，公司公章即使无签名也具有法律效力。每家注册公司须维护一枚在公安局注册的公章，还可有多枚专用章。若公章遗失、被盗或被未授权人员使用，相关法律文件仍可能对公司产生约束力，造成治理混乱和运营中断。', en: 'If the chops of our PRC subsidiaries and our VIE are not kept safely, are stolen or are used by unauthorized persons or for unauthorized purposes, the corporate governance of these entities could be severely and adversely compromised.', page: 42 },
    ],
  },
  {
    category: '中国经营风险',
    categoryEn: 'Risks Related to Doing Business in China',
    level: 'medium',
    levelReason: '政策法规与外汇管制等宏观环境风险，影响所有在华经营企业',
    startPage: 42,
    items: [
      { zh: '中国经济政治社会环境变化影响业务', summary: '中国经济增长自 2012 年以来持续放缓，且区域和行业间不均衡。政府通过资源配置、外汇管控、货币政策及利率调整等手段调控经济，可能抑制经济活动，对公司业务和经营业绩产生不利影响。', en: 'Changes in China\'s economic, political or social conditions or government policies could have a material adverse effect on our business and operations.', page: 42 },
      { zh: '中国法律体系的不确定性', summary: '中国法律体系为成文法体系，判例仅供参考而无强制约束力。行政和司法程序可能旷日持久且成本高昂，法官在解释法规和合同条款时拥有较大自由裁量权。此外，部分政策和内部规定未及时公布，甚至可能具有追溯效力，增加了合规的不确定性。', en: 'Uncertainties with respect to the PRC legal system and changes in laws and regulations in China could adversely affect us.', page: 43 },
      { zh: '互联网行业监管的复杂性和变化', summary: '中国政府对互联网行业实施广泛监管，涉及外资持股和经营许可要求。公司仅通过合同安排控制拼多多 App，因外资限制无法直接持有。2011 年国务院成立国家互联网信息办公室统筹监管。上海寻梦需持有 ICP 经营许可证（增值电信业务经营许可证）。工信部 2006 年发布通知禁止向外资出租、转让电信业务经营许可证，并要求许可证持有者或其股东直接拥有相关域名和商标。上海寻梦已拥有相关域名和商标并配备运营人员，但法律法规的解释和适用仍存在重大不确定性，政府有权处以罚款、没收收入或吊销营业执照。', en: 'We may be adversely affected by the complexity, uncertainties and changes in PRC regulation of internet-related businesses and companies.', page: 43 },
      { zh: '在中国执行法律程序和判决的困难', summary: '公司注册于开曼群岛，主要运营和资产均在中国，高管多为中国公民并常驻中国。中国与美国之间无司法判决互相承认和执行的条约或书面安排。根据《民事诉讼法》，中国法院可能以违反基本法律原则或国家主权、安全、公共利益为由拒绝执行美国法院判决。', en: 'You may experience difficulties in effecting service of legal process, enforcing foreign judgments or bringing actions in China against us or our management named in the prospectus based on foreign laws.', page: 44 },
      { zh: '子公司向境外分红受限', summary: '作为开曼控股公司，公司主要依赖中国子公司的分红获取资金。根据中国法律，外商独资企业只能从累计利润中分配股息，且须每年提取税后利润的至少 10% 作为法定公积金，直至达到注册资本 50%。收入以人民币计价，货币兑换受限。此外，《企业所得税法》规定向非居民企业支付股息适用最高 10% 预提税率。', en: 'We may rely on dividends and other distributions on equity paid by our PRC subsidiaries to fund any cash and financing requirements we may have, and any limitation on the ability of our PRC subsidiaries to make payments to us could have a material and adverse effect on our ability to conduct our business.', page: 45 },
      { zh: '境外贷款和注资受中国法规限制', summary: '向中国子公司和 VIE 提供贷款须经政府审批、登记和备案，并有金额限制。外商投资企业资本金须在经营范围内遵循真实性和自用原则使用，不得用于：(1) 超出经营范围的支付；(2) 证券投资（银行保本产品除外）；(3) 向非关联企业放贷（营业执照明确许可除外）；(4) 非自用房地产购置。若未能完成政府登记或审批，可能影响 IPO 募集资金的使用。', en: 'PRC regulation of loans to and direct investment in PRC entities by offshore holding companies and governmental control of currency conversion may delay or prevent us from using the proceeds of this offering to make loans or additional capital contributions to our PRC subsidiary.', page: 46 },
      { zh: '汇率波动影响经营业绩和投资价值', summary: '2005 年 7 月 21 日中国结束人民币与美元挂钩政策，此后三年人民币累计升值超过 20%。2008 年 7 月至 2010 年 6 月升值暂停。2015 年 11 月 IMF 将人民币纳入 SDR 货币篮子（2016 年 10 月 1 日生效），成为继美元、欧元、日元、英镑之后的第五种货币。2016 年四季度人民币大幅贬值，2017 年又升值约 7%。公司在中国可用的汇率对冲工具非常有限，截至招股书发布未进行任何对冲交易。', en: 'Fluctuations in exchange rates could have a material and adverse effect on our results of operations and the value of your investment.', page: 46 },
      { zh: '外汇管制限制收入使用效率', summary: '公司收入几乎全部以人民币计价。经常项目支付（利润分配、利息等）可在满足程序要求后以外币进行无需 SAFE 事先批准，但资本项目支付（如偿还外币贷款）仍需 SAFE 批准。在资本外流背景下，中国政府可能实施更严格的外汇政策和更大力度的审查，限制公司以外币向 ADS 持有人支付股息的能力。', en: 'Governmental control of currency conversion may limit our ability to utilize our revenues effectively and affect the value of your investment.', page: 47 },
      { zh: '中国法规限制境外并购', summary: '2006 年发布、2009 年修订的《关于外国投资者并购境内企业的规定》要求涉及重要行业、影响国家经济安全或收购驰名商标/中华老字号企业的控制权变更交易须事先通知商务部。2008 年生效的《反垄断法》要求达到规定营业额门槛的集中交易须经商务部审查批准。2011 年 9 月生效的国家安全审查规则要求外资收购军工及事关国家安全的关键行业企业须经安全审查。', en: 'Certain PRC regulations may make it more difficult for us to pursue growth through acquisitions.', page: 47 },
      { zh: '境外投资登记要求限制子公司运营', summary: '2014 年 7 月 SAFE 发布第 37 号通知，要求中国居民就境外投资活动向 SAFE 或地方分支机构进行外汇登记，且在离岸特殊目的公司基本信息或重大事项（如增减资、股权转让、合并分立）变更时须修改登记。若股东未完成登记，中国子公司可能被禁止向公司分配利润或减资所得。2015 年 2 月 SAFE 发布第 13 号通知（2015 年 6 月生效），将外汇登记申请由 SAFE 下放至合格银行直接受理。公司已知的所有适用股东已完成初始登记，但无法保证所有中国居民股东均将持续合规。', en: 'PRC regulations relating to offshore investment activities by PRC residents may limit our PRC subsidiaries\' ability to change their registered capital or distribute profits to us.', page: 48 },
      { zh: '员工持股计划登记合规风险', summary: '2012 年 2 月 SAFE 发布通知（取代 2007 年旧规），要求参与境外上市公司股权激励计划的中国公民及在华连续居住满一年的非中国公民须通过境内合格代理人（如公司中国子公司）向 SAFE 登记，并须委托境外受托机构处理期权行权和股份买卖。未完成登记的处罚：企业最高 30 万元人民币、个人最高 5 万元人民币罚款。此外，国家税务总局要求公司中国子公司就员工期权行权和限制性股票代扣代缴个人所得税。', en: 'Any failure to comply with PRC regulations regarding the registration requirements for employee stock incentive plans may subject the PRC plan participants or us to fines and other legal or administrative sanctions.', page: 49 },
      { zh: '租赁物业未备案可能面临罚款', summary: '公司部分租赁物业未按规定向政府部门登记备案。未登记的租赁合同在收到通知后需限期整改，逾期可处每份未登记租约 1,000 至 10,000 元人民币罚款。法律未明确规定由出租方还是承租方承担登记责任，公司已主动要求出租方配合办理但无法控制其进度。', en: 'Certain of our leasehold interests in leased properties have not been registered with the relevant PRC government authorities as required by PRC law, which may expose us to potential fines.', page: 49 },
      { zh: '被认定为中国税收居民企业的风险', summary: '根据《企业所得税法》，在中国境内设有"实际管理机构"的境外企业被视为"居民企业"，须就全球收入按 25% 税率缴纳企业所得税。2009 年国税总局发布第 82 号通知，规定境外注册企业被认定为中国税收居民须同时满足四项条件：(1) 日常经营管理主要在中国；(2) 财务和人事决策由中国机构/人员做出或审批；(3) 主要资产、账簿、公章、董事会和股东会决议保管于中国；(4) 至少 50% 有表决权的董事或高管经常居住在中国。若被认定为居民企业，公司须就全球收入按 25% 纳税，向非居民企业股东分红预提 10% 税款，非居民个人适用 20% 税率。', en: 'If we are classified as a PRC resident enterprise for PRC income tax purposes, such classification could result in unfavourable tax consequences to us and our non-PRC shareholders or ADS holders.', page: 50 },
      { zh: '间接转让中国居民企业股权的税务不确定性', summary: '国税总局 2009 年发布第 698 号通知（追溯至 2008 年 1 月 1 日），要求非居民企业通过处置离岸控股公司股权间接转让中国居民企业股权时须向税务机关报告，适用于离岸公司所在地有效税率低于 12.5% 或不对其居民境外收入征税的情形。2015 年 2 月发布的第 7 号公告取代 698 号通知中关于间接转让的条款，扩大适用范围至通过境外中间控股公司转让其他应税资产的交易，引入合理商业目的更明确的判定标准，并设定内部集团重组和公开证券市场交易的安全港。税务机关可运用"实质重于形式"原则否认缺乏合理商业目的的离岸控股公司，对转让收益按 10% 税率征收企业所得税。2017 年 10 月发布的第 37 号公告（2017 年 12 月生效）废止 698 号通知并修订 7 号公告部分条款。', en: 'We face uncertainty with respect to indirect transfers of equity interests in PRC resident enterprises by their non-PRC holding companies.', page: 51 },
      { zh: '证监会审批的不确定性', summary: '根据《关于外国投资者并购境内企业的规定》，由中国公司或个人控制的境外特殊目的公司通过收购境内企业赴海外上市须获中国证监会（CSRC）批准。公司中国律师认为本次 IPO 可能无需 CSRC 批准，理由是：(1) 中国子公司系通过直接投资设立的外商独资企业，而非通过并购设立；(2) 公司不构成规定所指的"特殊目的公司"。但法律解释和实施仍存在不确定性。若事后被认定须获批准，CSRC 可能处以罚款、限制在华经营特权、限制 IPO 募集资金汇入中国、限制或禁止子公司汇出股息，甚至可能在 ADS 交割前叫停发行。', en: 'The approval of the China Securities Regulatory Commission may be required in connection with this offering, and, if required, we cannot predict whether we will be able to obtain such approval.', page: 52 },
      { zh: 'PCAOB 无法审查审计师', summary: '公司审计师位于中国，PCAOB 因未获中国当局批准而无法对其进行检查。PCAOB 在中国境外对其他事务所的检查发现了审计程序和质量控制方面的缺陷，而中国境内无法进行此类检查意味着投资者无法受益于对审计质量的定期评估。', en: 'The audit report included in this prospectus is prepared by an auditor who is not inspected by the Public Company Accounting Oversight Board and, as such, you are deprived of the benefits of such inspection.', page: 53 },
      { zh: 'SEC 对"四大"中国分支机构的诉讼可能影响财报合规', summary: '自 2011 年起，"四大"会计师事务所中国分支机构（含公司审计师）陷入中美法律冲突——SEC 和 PCAOB 要求获取审计工作底稿，但中国法律要求外国监管机构通过证监会渠道提出请求。2012 年底 SEC 启动行政诉讼程序，2013 年 7 月一审判决不利于事务所并提议暂停其在 SEC 执业资格。2015 年 2 月 6 日双方达成和解，SEC 同意未来文件请求通过证监会提出，事务所须配合证监会完成文件提供程序。若事务所未来未能满足规定标准，SEC 可采取补救措施，包括自动暂停单一事务所六个月的部分审计工作、重启诉讼程序，极端情况下恢复对全部四家事务所的诉讼。若公司审计师被禁止执业，可能导致财报不符合《交易法》要求，面临 ADS 从纳斯达克退市或在 SEC 注销登记的风险。', en: 'Proceedings instituted by the SEC against Chinese affiliates of the "big four" accounting firms, including our independent registered public accounting firm, could result in financial statements being determined to not be in compliance with the requirements of the Exchange Act.', page: 53 },
    ],
  },
  {
    category: 'ADS 与发行风险',
    categoryEn: 'Risks Related to Our ADSs and This Offering',
    level: 'low',
    startPage: 54,
    items: [
      { zh: 'ADS 交易市场可能不活跃，价格波动大', en: 'An active trading market for our ordinary shares or our ADSs may not develop and the trading price for our ADSs may fluctuate significantly.', page: 54 },
      { zh: 'ADS 交易价格可能大幅波动', en: 'The trading price of our ADSs is likely to be volatile, which could result in substantial losses to investors.', page: 54 },
      { zh: '双重股权结构限制投资者影响公司事务', en: 'Our dual-class share structure with different voting rights will limit your ability to influence corporate matters and could discourage others from pursuing any change of control transactions that holders of our Class A ordinary shares and ADSs may view as beneficial.', page: 55 },
      { zh: '双重股权结构可能不利于 ADS 交易', en: 'The dual class structure of our ordinary shares may adversely affect the trading market for our ADSs.', page: 55 },
      { zh: '缺乏分析师覆盖可能影响 ADS 价格', en: 'If securities or industry analysts do not publish research or reports about our business, or if they adversely change their recommendations regarding our ADSs, the market price for our ADSs and trading volume could decline.', page: 56 },
      { zh: '大量 ADS 出售可能压低市价', en: 'The sale or availability for sale of substantial amounts of our ADSs could adversely affect their market price.', page: 56 },
      { zh: '不预期支付股息', en: 'Because we do not expect to pay dividends in the foreseeable future after this offering, you must rely on a price appreciation of our ADSs for return on your investment.', page: 56 },
      { zh: '募资用途未完全确定', en: 'We have not determined a specific use for a portion of the net proceeds from this offering and we may use these proceeds in ways with which you may not agree.', page: 57 },
      { zh: '反收购条款不利于股东权利', en: 'Our memorandum and articles of association contain anti-takeover provisions that could have a material adverse effect on the rights of holders of our ordinary shares and ADSs.', page: 57 },
      { zh: '开曼群岛法律下股东保护有限', en: 'You may face difficulties in protecting your interests, and your ability to protect your rights through U.S. courts may be limited, because we are incorporated under Cayman Islands law.', page: 57 },
      { zh: '部分判决可能无法执行', en: 'Certain judgments obtained against us by our shareholders may not be enforceable.', page: 58 },
      { zh: 'ADS 持有人投票权受存托协议限制', en: 'The voting rights of holders of ADSs are limited by the terms of the deposit agreement, and you may not be able to exercise your right to vote your Class A ordinary shares.', page: 58 },
      { zh: '无法参与配股可能导致持股被稀释', en: 'You may experience dilution of your holdings due to the inability to participate in rights offerings.', page: 59 },
      { zh: 'ADS 转让可能受限', en: 'You may be subject to limitations on the transfer of your ADSs.', page: 59 },
      { zh: '未来发行 CDR 可能影响 ADS 投资', en: 'Your investment in our ADSs may be impacted if we are encouraged to issue CDRs in the future.', page: 60 },
      { zh: '"新兴成长公司"可享受简化报告', en: 'We are an emerging growth company within the meaning of the Securities Act and may take advantage of certain reduced reporting requirements.', page: 60 },
      { zh: '上市后合规成本将增加', en: 'We will incur increased costs as a result of being a public company, particularly after we cease to qualify as an "emerging growth company."', page: 60 },
      { zh: '开曼公司可采用母国治理惯例', en: 'As a company incorporated in the Cayman Islands, we are permitted to adopt certain home country practices in relation to corporate governance matters that differ significantly from the Nasdaq corporate governance listing standards.', page: 61 },
      { zh: 'PFIC 认定风险对美国投资者不利', en: 'There can be no assurance that we will not be classified as a passive foreign investment company, or PFIC, for U.S. federal income tax purposes for any taxable year, which could subject U.S. investors in our ADSs or Class A ordinary shares to significant adverse U.S. income tax consequences.', page: 61 },
    ],
  },
]

// 业务与行业风险矩阵数据（基于 2018 IPO 至 2025 年实际经营表现评估）
// probability: 发生概率 1-5, impact: 影响程度 1-5
export const businessRiskMatrix: { id: number; label: string; probability: number; impact: number; reason: string }[] = [
  { id: 1, label: '运营历史有限', probability: 2, impact: 4, reason: '已运营 7 年+，增速放缓但仍保持增长' },
  { id: 2, label: '无法预判买家需求', probability: 2, impact: 4, reason: 'Temu 出海证明适应能力强' },
  { id: 3, label: '品牌声誉受损', probability: 4, impact: 4, reason: '假货争议持续，但品牌认知已大幅改善' },
  { id: 4, label: '物流服务中断', probability: 3, impact: 3, reason: '物流基础设施日趋成熟，但仍依赖第三方' },
  { id: 5, label: '社交网络功能变动', probability: 3, impact: 4, reason: '微信限制外链分享已有先例' },
  { id: 6, label: '激烈竞争', probability: 5, impact: 4, reason: '阿里、京东、抖音电商持续激烈竞争' },
  { id: 7, label: '商家关系维护', probability: 3, impact: 4, reason: '商家仅退款政策引发争议' },
  { id: 8, label: 'IT 系统中断', probability: 2, impact: 3, reason: '技术能力持续增强，大促期间偶有波动' },
  { id: 9, label: '持续亏损', probability: 1, impact: 5, reason: '2020 年起扭亏为盈（非 GAAP），此后利润率持续提升' },
  { id: 10, label: '关键员工流失', probability: 4, impact: 3, reason: '黄峥 2021 年辞任董事长，管理层已平稳过渡' },
  { id: 11, label: '增长管理困难', probability: 2, impact: 3, reason: 'Temu 全球扩张考验管理能力' },
  { id: 12, label: '假货违禁品侵权', probability: 5, impact: 5, reason: '持续面临监管压力和诉讼，Temu 海外也遭起诉' },
  { id: 13, label: '消费者保护法索赔', probability: 3, impact: 3, reason: '电商法 2019 年实施，平台责任加重' },
  { id: 14, label: '品类扩展挑战', probability: 3, impact: 2, reason: '已成功扩展至全品类' },
  { id: 15, label: '高度依赖腾讯', probability: 3, impact: 5, reason: '仍深度依赖微信生态，但自有 App 用户基数已足够大' },
  { id: 16, label: '互联网基础设施故障', probability: 1, impact: 4, reason: '中国互联网基础设施高度成熟' },
  { id: 17, label: '收购分散管理精力', probability: 2, impact: 2, reason: '公司并购活动较少，风格审慎' },
  { id: 18, label: '软件缺陷', probability: 2, impact: 2, reason: '技术团队成熟，问题修复能力强' },
  { id: 19, label: '数据合规与网安法规', probability: 4, impact: 4, reason: '数据安全法、个保法相继出台，监管趋严' },
  { id: 20, label: '信息安全泄露', probability: 3, impact: 4, reason: '数据规模庞大，泄露风险始终存在' },
  { id: 21, label: '依赖第三方支付', probability: 1, impact: 3, reason: '支付生态成熟稳定' },
  { id: 22, label: '缺少必要许可牌照', probability: 3, impact: 4, reason: '跨境电商 Temu 面临多国合规要求' },
  { id: 23, label: '公众审视负面报道', probability: 5, impact: 3, reason: '"996"、员工猝死等事件引发广泛关注' },
  { id: 24, label: '广告法约束', probability: 3, impact: 2, reason: '在线营销仍为核心收入，监管常态化' },
  { id: 25, label: '知识产权侵权索赔', probability: 3, impact: 3, reason: 'Temu 在美被 Shein 等起诉侵权' },
  { id: 26, label: '知识产权保护不足', probability: 3, impact: 2, reason: '品牌保护投入增加' },
  { id: 27, label: '商家税收合规', probability: 3, impact: 3, reason: '税务监管数字化趋势加强' },
  { id: 28, label: '季节性销售波动', probability: 5, impact: 1, reason: '电商行业固有特征，已被市场充分预期' },
  { id: 29, label: '股权激励费用', probability: 5, impact: 2, reason: '已发生，对利润有持续影响但可预测' },
  { id: 30, label: '内控重大缺陷', probability: 2, impact: 4, reason: '上市后已逐步修复，审计体系日趋完善' },
  { id: 31, label: '中美贸易政策变动', probability: 5, impact: 5, reason: '关税战升级，de minimis 政策收紧直接冲击 Temu' },
  { id: 32, label: '没有商业保险', probability: 4, impact: 3, reason: '仍无充分商业保险覆盖' },
  { id: 33, label: '自然灾害公共卫生', probability: 4, impact: 4, reason: 'COVID-19 已验证此风险的现实性' },
  { id: 34, label: '受控公司治理豁免', probability: 2, impact: 1, reason: '对日常经营影响极小' },
]

// 中国经营风险矩阵数据（基于 2018 IPO 至 2025 年实际经营表现评估）
export const chinaRiskMatrix: { id: number; label: string; probability: number; impact: number; reason: string }[] = [
  { id: 1, label: '经济政治社会环境变化', probability: 4, impact: 4, reason: '经济增速持续放缓，消费降级趋势明显，反而利好拼多多低价定位' },
  { id: 2, label: '法律体系不确定性', probability: 4, impact: 3, reason: '反垄断法、电商法、数据安全法等密集出台，执法力度加大' },
  { id: 3, label: '互联网行业监管复杂性', probability: 5, impact: 5, reason: '2021 年互联网平台反垄断风暴，阿里被罚 182 亿元，行业监管全面趋严' },
  { id: 4, label: '法律程序和判决执行困难', probability: 3, impact: 2, reason: '中美司法协助仍无实质突破，但实际诉讼案例较少' },
  { id: 5, label: '子公司向境外分红受限', probability: 3, impact: 4, reason: '外汇管制趋严，PDD 至今未分红未回购，境内利润汇出受法定公积金和预提税限制' },
  { id: 6, label: '境外贷款和注资受限', probability: 3, impact: 3, reason: '跨境资金流动监管加强，Temu 海外业务仍处于大规模投入期' },
  { id: 7, label: '汇率波动', probability: 4, impact: 3, reason: '2022-2024 年人民币对美元累计贬值超 10%，影响以美元计价的财报' },
  { id: 8, label: '外汇管制限制收入使用', probability: 3, impact: 3, reason: '资本项目管制未实质放松，但经常项目兑换基本畅通' },
  { id: 9, label: '法规限制境外并购', probability: 2, impact: 2, reason: 'PDD 并购活动少，Temu 以自建模式出海，受限程度低' },
  { id: 10, label: '境外投资登记要求', probability: 2, impact: 3, reason: '外汇登记流程已相对成熟，合规风险可控' },
  { id: 11, label: '员工持股计划登记合规', probability: 2, impact: 2, reason: '上市公司股权激励外汇登记已有成熟操作路径' },
  { id: 12, label: '租赁物业未备案', probability: 2, impact: 1, reason: '罚款金额极低，对经营无实质影响' },
  { id: 13, label: '被认定为税收居民企业', probability: 2, impact: 5, reason: '尚无大型中概股被认定的先例，但一旦发生影响巨大' },
  { id: 14, label: '间接转让股权税务不确定性', probability: 3, impact: 3, reason: '第 7 号公告实施后案例增多，但公开市场交易有安全港' },
  { id: 15, label: '证监会审批不确定性', probability: 3, impact: 4, reason: '2023 年境外上市备案新规正式实施，已有明确合规框架' },
  { id: 16, label: 'PCAOB 无法审查审计师', probability: 1, impact: 5, reason: '2022 年中美签署审计监管合作协议，PCAOB 已完成检查并满意' },
  { id: 17, label: '"四大"中国分支机构诉讼风险', probability: 1, impact: 4, reason: '中美审计合作协议已实质解决此问题' },
  { id: 18, label: 'SEC 与中国监管冲突', probability: 2, impact: 4, reason: '审计底稿问题已基本解决，但中美关系波动仍有不确定性' },
]

// 关键风险摘要（概览页和风险页共用）
export const keyRiskHighlights = [
  { zh: '持续亏损', desc: '2016-2017 年分别净亏损 2.92 亿和 5.25 亿元人民币', icon: 'loss', page: 21 },
  { zh: '腾讯依赖', desc: '微信和 QQ 是核心流量入口，服务变动将严重影响业务', icon: 'dependency', page: 25 },
  { zh: '假货争议', desc: '平台可能因假冒、违禁或侵权商品承担责任', icon: 'counterfeit', page: 22 },
  { zh: 'VIE 架构', desc: '协议控制而非直接持股，面临中国法律不确定性', icon: 'structure', page: 36 },
  { zh: '激烈竞争', desc: '面对阿里巴巴、京东等成熟电商平台的激烈竞争', icon: 'competition', page: 19 },
]

// 公司里程碑
export const milestones = [
  { date: '2015', event: '商业运营启动（杭州埃米、上海寻梦）' },
  { date: '2016.06', event: '整合运营，上海寻梦成为杭州埃米全资子公司' },
  { date: '2017.Q1', event: '全面转型为平台模式，不再自营商品销售' },
  { date: '2017.12', event: '年活跃买家达 2.45 亿' },
  { date: '2018.03', event: '完成 D 轮融资' },
  { date: '2018.06', event: '年活跃买家达 3.44 亿，TTM GMV 达 2,621 亿元' },
  { date: '2018.07', event: '纳斯达克 IPO，发行价 $19/ADS，募资 $16.26 亿' },
]

// 行业数据（招股书 p.5, Our Industry）
export const industryData = {
  chinaRetail2013: 24.3, // 万亿人民币
  chinaRetail2017: 36.6,
  chinaRetailCAGR: 10.8, // (36.6/24.3)^(1/4)-1 ≈ 10.8%
  chinaRetail2020E: 48.0,
  onlineRetail2013: 1.9,
  onlineRetail2017: 6.1,
  onlineRetail2020E: 10.8,
  onlineRetailCAGR: 33.9, // 2013-2017
  onlineShoppers2013: 302, // 百万
  onlineShoppers2017: 533,
  onlineShoppersCAGR: 15.3, // (533/302)^(1/4)-1 ≈ 15.3%
  mobileInternetUsers2017: 753, // 百万
}
