'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import {
  incomeStatementDetailed,
  balanceSheetDetailed,
  cashFlowDetailed,
} from '@/data/pdd'
import { BarChart3 } from 'lucide-react'

const IncomeChart = dynamic(
  () => import('@/components/charts/IncomeChart'),
  { ssr: false }
)
const BalanceSheetChart = dynamic(
  () => import('@/components/charts/BalanceSheetChart'),
  { ssr: false }
)
const CashFlowChart = dynamic(
  () => import('@/components/charts/CashFlowChart'),
  { ssr: false }
)

/* ── 格式化 ── */
function fmt(v: number | null | undefined) {
  if (v == null) return '—'
  const abs = Math.abs(v)
  if (abs >= 1000) return `¥${v.toLocaleString('en-US', { maximumFractionDigits: 1 })}M`
  return `¥${v.toFixed(1)}M`
}

// 千元转百万，保留1位小数
function k2m(v: number) {
  return +(v / 1000).toFixed(1)
}

function pct(v: number, total: number) {
  if (total === 0) return '—'
  return (v / total * 100).toFixed(1) + '%'
}

function stripe(i: number) {
  return i % 2 === 1 ? 'bg-blue-50' : 'bg-white'
}

/* ── 类型 ── */
interface TableRow {
  label: string
  values: (number | null)[]
  bold?: boolean
  indent?: boolean
  header?: boolean
  divider?: boolean
}

/* ── Tab 常量 ── */
const TABS = ['资产负债表', '利润表', '现金流量表'] as const
type Tab = (typeof TABS)[number]

/* ── 利润表数据（千元→百万） ── */
function getIncomeRows(): { years: string[]; rows: TableRow[] } {
  const is = incomeStatementDetailed
  const years = is.periods
  const nil: (number | null)[] = [null, null, null]

  const row = (label: string, arr: number[], opts?: Partial<TableRow>): TableRow => ({
    label,
    values: arr.map(k2m),
    ...opts,
  })

  const revenue = is.totalRevenue
  const rows: TableRow[] = [
    // ── 收入 ──
    { label: '收入：', values: nil, header: true },
    row('在线营销服务收入', is.onlineMarketplace, { indent: true }),
    row('商品自营收入', is.merchandiseSales, { indent: true }),
    row('总营业收入', is.totalRevenue, { bold: true }),
    // ── 成本 ──
    { label: '营业成本：', values: nil, header: true },
    row('在线营销服务成本', is.costOfMarketplace, { indent: true }),
    row('商品自营成本', is.costOfMerchandise, { indent: true }),
    row('总营业成本', is.totalCostOfRevenue, { bold: true }),
    row('毛利润/(亏损)', is.grossProfit, { bold: true }),
    // ── 营业费用 ──
    { label: '营业费用：', values: nil, header: true },
    row('销售及营销费用', is.salesMarketing, { indent: true }),
    row('一般及管理费用', is.gna, { indent: true }),
    row('研发费用', is.rnd, { indent: true }),
    row('长期投资减值', is.impairmentLongTermInvest, { indent: true }),
    row('营业费用合计', is.totalOperatingExpenses, { bold: true }),
    row('营业亏损', is.operatingLoss, { bold: true }),
    // ── 营业外收支 ──
    { label: '营业外收支：', values: nil, header: true },
    row('利息收入', is.interestIncome, { indent: true }),
    row('汇兑损益', is.foreignExchange, { indent: true }),
    row('认股权证公允价值变动', is.warrantFairValueChange, { indent: true }),
    row('其他收入/(支出)净额', is.otherIncomeNet, { indent: true }),
    row('税前亏损', is.lossBeforeIncomeTax, { bold: true }),
    row('所得税费用', is.incomeTaxExpenses),
    row('净亏损', is.netLoss, { bold: true }),
    // ── 归属于普通股东 ──
    { label: '', values: nil, divider: true },
    row('视同分配给优先股股东', is.deemedDistribution, { indent: true }),
    row('优先股股东捐赠', is.contributionFromHolder, { indent: true }),
    row('归属于普通股东的净亏损', is.netLossToOrdinary, { bold: true }),
    // ── 关键比率 ──
    { label: '', values: nil, divider: true },
    { label: '关键比率：', values: nil, header: true },
    {
      label: '毛利率',
      values: revenue.map((r, i) => +(is.grossProfit[i] / r * 100).toFixed(1)),
      indent: true,
    },
    {
      label: '营销费用率',
      values: revenue.map((r, i) => +(Math.abs(is.salesMarketing[i]) / r * 100).toFixed(1)),
      indent: true,
    },
    {
      label: '研发费用率',
      values: revenue.map((r, i) => +(Math.abs(is.rnd[i]) / r * 100).toFixed(1)),
      indent: true,
    },
    {
      label: '净利润率',
      values: revenue.map((r, i) => +(is.netLoss[i] / r * 100).toFixed(1)),
      indent: true,
    },
  ]
  return { years, rows }
}

/* ── 资产负债表数据（详细版，千元→百万） ── */
function getBalanceRows(): {
  years: string[]
  sections: { title: string; rows: TableRow[] }[]
  totalAssets: number[]
} {
  const bs = balanceSheetDetailed
  const years = bs.periods
  const totalAssets = bs.totalAssets.map(k2m)

  const row = (label: string, arr: number[], opts?: Partial<TableRow>): TableRow => ({
    label,
    values: arr.map(k2m),
    ...opts,
  })

  const sections = [
    {
      title: '流动资产',
      rows: [
        row('现金及等价物', bs.cashAndEquivalents),
        row('受限现金', bs.restrictedCash),
        row('应收在线支付平台款项', bs.receivablesFromPayment),
        row('短期投资', bs.shortTermInvestments),
        row('应收关联方款项', bs.amountsDueFromRelated),
        row('预付款项及其他流动资产', bs.prepaymentsAndOther),
        row('流动资产合计', bs.totalCurrentAssets, { bold: true }),
      ],
    },
    {
      title: '非流动资产',
      rows: [
        row('长期投资', bs.longTermInvestment),
        row('固定资产净值', bs.propertyAndEquipment),
        row('无形资产', bs.intangibleAsset),
        row('应收关联方贷款', bs.loanToRelatedParty),
        row('非流动资产合计', bs.totalNonCurrentAssets, { bold: true }),
      ],
    },
    {
      title: '总资产',
      rows: [
        row('总资产', bs.totalAssets, { bold: true }),
      ],
    },
    {
      title: '流动负债',
      rows: [
        row('应付关联方款项', bs.amountsDueToRelated),
        row('客户预收款', bs.customerAdvances),
        row('应付商家款项', bs.payableToMerchants),
        row('应计费用及其他负债', bs.accruedExpensesAndOther),
        row('商家保证金', bs.merchantDeposits),
        row('认股权证负债', bs.warrantLiability),
        row('流动负债合计', bs.totalCurrentLiabilities, { bold: true }),
      ],
    },
    {
      title: '夹层权益',
      rows: [
        row('可赎回可转换优先股合计', bs.totalMezzanineEquity, { bold: true }),
      ],
    },
    {
      title: '股东权益（赤字）',
      rows: [
        row('额外实收资本', bs.additionalPaidInCapital),
        row('累计其他综合收益/(损失)', bs.accumulatedOCI),
        row('累计亏损', bs.accumulatedDeficits),
        row('股东权益（赤字）合计', bs.totalShareholdersDeficits, { bold: true }),
      ],
    },
  ]

  return { years, sections, totalAssets }
}

/* ── 现金流数据（千元→百万） ── */
function getCashFlowSections(): { years: string[]; sections: { title: string; rows: TableRow[] }[] } {
  const cf = cashFlowDetailed
  const years = cf.periods

  function mapRows(rows: typeof cf.operating): TableRow[] {
    return rows.map(r => ({
      label: r.label,
      values: r.values.map(v => v != null ? k2m(v) : null),
      bold: 'bold' in r ? (r as any).bold : undefined,
      indent: 'indent' in r ? (r as any).indent : undefined,
      header: 'header' in r ? (r as any).header : undefined,
    }))
  }

  return {
    years,
    sections: [
      { title: '经营活动', rows: mapRows(cf.operating) },
      { title: '投资活动', rows: mapRows(cf.investing) },
      { title: '筹资活动', rows: mapRows(cf.financing) },
      { title: '汇总', rows: mapRows(cf.supplement) },
    ],
  }
}

/* ── 利润表组件 ── */
function IncomeTable() {
  const { years, rows } = getIncomeRows()
  const isRatio = (label: string) =>
    ['毛利率', '营销费用率', '研发费用率', '净利润率'].includes(label)

  return (
    <div>
      {/* 图表 */}
      <div className="mb-8">
        <h3 className="font-semibold text-pdd-navy mb-1">收入与利润趋势</h3>
        <p className="text-xs text-pdd-muted mb-4">营业收入、毛利润与净利润对比（百万人民币）</p>
        <div className="h-72 bg-white rounded-lg border border-pdd-border p-2">
          <IncomeChart />
        </div>
      </div>

      {/* 表格 */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pdd-border">
              <th className="text-left py-3 pr-6 font-semibold text-pdd-navy w-1/2">项目</th>
              {years.map(y => (
                <th key={y} className="text-right py-3 px-4 font-semibold text-pdd-navy">{y}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              if (row.divider) {
                return (
                  <tr key={i}>
                    <td colSpan={years.length + 1} className="py-1" />
                  </tr>
                )
              }
              if (row.header) {
                return (
                  <tr key={i} className="bg-pdd-navy/5">
                    <td
                      colSpan={years.length + 1}
                      className="py-2 px-3 font-bold text-pdd-navy text-xs uppercase tracking-wide"
                    >
                      {row.label}
                    </td>
                  </tr>
                )
              }
              return (
                <tr
                  key={i}
                  className={`border-b border-pdd-border/50 ${stripe(i)} ${row.bold ? 'font-semibold' : ''} ${row.indent ? 'text-slate-500' : 'text-slate-600'}`}
                >
                  <td className={`py-2.5 pr-6 ${row.indent ? 'pl-6' : ''}`}>{row.label}</td>
                  {row.values.map((v, j) => (
                    <td
                      key={j}
                      className={`py-2.5 px-4 text-right tabular-nums ${v != null && v < 0 ? 'text-red-600' : ''}`}
                    >
                      {v == null ? '' : isRatio(row.label) ? `${v}%` : fmt(v)}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="text-xs text-pdd-muted mt-3">
          单位：百万人民币（M）。数据来源：拼多多 F-1 招股说明书（SEC EDGAR）。
        </p>
      </div>
    </div>
  )
}

/* ── 资产负债表组件 ── */
function BalanceSheetTable() {
  const { years, sections, totalAssets } = getBalanceRows()

  return (
    <div>
      {/* 图表 */}
      <div className="mb-8">
        <h3 className="font-semibold text-pdd-navy mb-1">资产分布对比</h3>
        <p className="text-xs text-pdd-muted mb-4">2017年末 vs 2018年Q1 资产结构对比（单位：百万人民币）</p>
        <BalanceSheetChart />
      </div>

      {/* 表格 */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pdd-border">
              <th className="text-left py-3 pr-6 font-semibold text-pdd-navy">项目</th>
              {years.map(y => (
                <>
                  <th key={y} className="text-right py-3 px-4 font-semibold text-pdd-navy">{y}</th>
                  <th key={y + '%'} className="text-right py-3 px-2 font-semibold text-pdd-muted whitespace-nowrap text-xs">占比</th>
                </>
              ))}
            </tr>
          </thead>
          <tbody>
            {sections.map(sec => (
              <SectionGroup key={sec.title} title={sec.title} rows={sec.rows} years={years} totalAssets={totalAssets} />
            ))}
          </tbody>
        </table>
        <p className="text-xs text-pdd-muted mt-3">
          单位：百万人民币（M）。数据来源：拼多多 F-1 招股说明书（SEC EDGAR）。
        </p>
      </div>
    </div>
  )
}

function SectionGroup({
  title,
  rows,
  years,
  totalAssets,
}: {
  title: string
  rows: TableRow[]
  years: string[]
  totalAssets: number[]
}) {
  return (
    <>
      <tr className="bg-pdd-navy/5">
        <td
          colSpan={years.length * 2 + 1}
          className="py-2 px-3 font-bold text-pdd-navy text-xs uppercase tracking-wide"
        >
          {title}
        </td>
      </tr>
      {rows.map((row, i) => (
        <tr
          key={i}
          className={`border-b border-pdd-border/50 ${stripe(i)} ${row.bold ? 'font-semibold' : ''} ${row.indent ? 'text-slate-500' : 'text-slate-600'}`}
        >
          <td className={`py-2.5 pr-6 ${row.indent ? 'pl-6' : ''}`}>{row.label}</td>
          {row.values.map((v, j) => (
            <>
              <td
                key={j}
                className={`py-2.5 px-4 text-right tabular-nums ${v != null && v < 0 ? 'text-red-600' : ''}`}
              >
                {fmt(v)}
              </td>
              <td key={j + 'p'} className="py-2.5 px-2 text-right tabular-nums text-slate-500 text-xs">
                {v != null ? pct(Math.abs(v), totalAssets[j]) : '—'}
              </td>
            </>
          ))}
        </tr>
      ))}
    </>
  )
}

/* ── 现金流量表组件 ── */
function CashFlowTable() {
  const { years, sections } = getCashFlowSections()

  return (
    <div>
      {/* 图表 */}
      <div className="mb-8">
        <h3 className="font-semibold text-pdd-navy mb-1">现金流结构图</h3>
        <p className="text-xs text-pdd-muted mb-4">经营、投资、筹资三大类现金流对比（百万人民币）</p>
        <div className="h-72 bg-white rounded-lg border border-pdd-border p-2">
          <CashFlowChart />
        </div>
      </div>

      {/* 表格 */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-pdd-border">
              <th className="text-left py-3 pr-6 font-semibold text-pdd-navy w-1/2">项目</th>
              {years.map(y => (
                <th key={y} className="text-right py-3 px-4 font-semibold text-pdd-navy">{y}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sections.map(sec => (
              <CashFlowSection key={sec.title} title={sec.title} rows={sec.rows} years={years} />
            ))}
          </tbody>
        </table>
        <p className="text-xs text-pdd-muted mt-3">
          单位：百万人民币（M）。数据来源：拼多多 F-1 招股说明书（SEC EDGAR）。
        </p>
      </div>
    </div>
  )
}

function CashFlowSection({
  title,
  rows,
  years,
}: {
  title: string
  rows: TableRow[]
  years: string[]
}) {
  return (
    <>
      <tr className="bg-pdd-navy/5">
        <td
          colSpan={years.length + 1}
          className="py-2 px-3 font-bold text-pdd-navy text-xs uppercase tracking-wide"
        >
          {title}
        </td>
      </tr>
      {rows.map((row, i) => {
        if (row.header) {
          return (
            <tr key={i} className="border-b border-pdd-border/50 bg-white">
              <td colSpan={years.length + 1} className="py-2 pr-6 text-slate-500 text-xs italic">
                {row.label}
              </td>
            </tr>
          )
        }
        return (
          <tr
            key={i}
            className={`border-b border-pdd-border/50 ${stripe(i)} ${row.bold ? 'font-semibold' : ''} ${row.indent ? 'text-slate-500' : 'text-slate-600'}`}
          >
            <td className={`py-2.5 pr-6 ${row.indent ? 'pl-6' : ''}`}>{row.label}</td>
            {row.values.map((v, j) => (
              <td
                key={j}
                className={`py-2.5 px-4 text-right tabular-nums ${v != null && v < 0 ? 'text-red-600' : ''}`}
              >
                {v == null ? '' : fmt(v)}
              </td>
            ))}
          </tr>
        )
      })}
    </>
  )
}

/* ── 主页面 ── */
export default function FinancialsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('资产负债表')

  return (
    <div className="p-8 space-y-6">
      {/* 页眉 */}
      <div>
        <h1 className="text-2xl font-bold text-pdd-navy flex items-center gap-2">
          <BarChart3 size={22} className="text-pdd-accent" />
          财务数据
        </h1>
        <p className="text-slate-600 mt-1">
          收入、成本、利润等核心财务指标（数据截至 2018 Q1，来自 F-1 招股说明书）
        </p>
      </div>

      {/* 关键指标卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="2017 营业收入" value="¥1,744.1M" sub="+245.5% YoY" positive />
        <MetricCard label="Q1 2018 营业收入" value="¥1,384.6M" sub="vs Q1 2017: ¥37.0M" positive />
        <MetricCard label="Q1 2018 毛利率" value="77.0%" sub="2016: -14.5%" positive />
        <MetricCard label="2017 净亏损" value="¥525.1M" sub="2016: ¥292.0M" />
      </div>

      {/* Tab 导航 */}
      <div className="flex gap-1 bg-pdd-light rounded-xl p-1 w-fit border border-pdd-border">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-white text-pdd-navy shadow-sm border border-pdd-border'
                : 'text-slate-600 hover:text-pdd-navy'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab 内容 */}
      <div className="bg-white rounded-xl border border-pdd-border p-6">
        {activeTab === '利润表' && <IncomeTable />}
        {activeTab === '资产负债表' && <BalanceSheetTable />}
        {activeTab === '现金流量表' && <CashFlowTable />}
      </div>
    </div>
  )
}

/* ── 指标卡片 ── */
function MetricCard({
  label,
  value,
  sub,
  positive,
}: {
  label: string
  value: string
  sub: string
  positive?: boolean
}) {
  return (
    <div className="bg-white rounded-xl border border-pdd-border p-5">
      <p className="text-xs text-pdd-muted font-medium">{label}</p>
      <p className="text-xl font-bold text-pdd-navy mt-1">{value}</p>
      <p className={`text-xs mt-1 ${positive ? 'text-pdd-green' : 'text-red-500'}`}>{sub}</p>
    </div>
  )
}
