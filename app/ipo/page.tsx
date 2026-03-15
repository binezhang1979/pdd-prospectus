'use client'

import dynamic from 'next/dynamic'
import {
  BarChart3,
  Calendar,
  DollarSign,
  Layers,
  Lock,
  Users,
  Building2,
  ArrowRight,
  Banknote,
  FlaskConical,
  Briefcase,
  Shield,
  Globe,
  ChevronRight,
} from 'lucide-react'
import {
  ipoDetails,
  shareCapital,
  dilutionAnalysis,
  fundingRounds,
  corporateStructure,
} from '@/data/pdd'

const FundingChart = dynamic(() => import('@/components/charts/FundingChart'), { ssr: false })

/* ── 格式化工具 ── */
const fmtUSD = (v: number) =>
  `$${(v / 1_000_000).toLocaleString('en-US', { maximumFractionDigits: 1 })}M`
const fmtShares = (v: number) =>
  v >= 1_000_000_000
    ? `${(v / 1_000_000_000).toFixed(2)}B`
    : `${(v / 1_000_000).toFixed(1)}M`

/* ── 发行概况 ── */
const offeringFacts = [
  { icon: Calendar, label: '上市日期', value: '2018年7月26日' },
  { icon: Globe, label: '交易所', value: 'NASDAQ (PDD)' },
  { icon: DollarSign, label: '发行价', value: `$${ipoDetails.pricePerADS}/ADS` },
  { icon: Layers, label: 'ADS 发行量', value: `${(ipoDetails.adsOffered / 1e6).toFixed(1)}M ADS` },
  { icon: Banknote, label: '总募资额', value: fmtUSD(ipoDetails.totalProceeds) },
  { icon: Banknote, label: '净募资额', value: fmtUSD(ipoDetails.netProceeds) },
]

/* ── 募资用途 ── */
const proceedsAllocation = [
  { label: '业务扩展', amount: '$6.3亿', pct: 40, icon: Building2, color: '#e8651a' },
  { label: '研发投入', amount: '$6.3亿', pct: 40, icon: FlaskConical, color: '#1a3a5c' },
  { label: '一般用途/战略投资', amount: '~$3.2亿', pct: 20, icon: Briefcase, color: '#e8b84b' },
]

export default function IpoPage() {
  return (
    <div className="p-8 space-y-8">
      {/* ── 页眉 ── */}
      <div>
        <h1 className="text-2xl font-bold text-pdd-navy flex items-center gap-2">
          <BarChart3 size={22} className="text-pdd-accent" />
          IPO 详情
        </h1>
        <p className="text-pdd-muted text-sm mt-1">
          发行定价、股份结构、募资用途等 IPO 核心信息 · 招股书 THE OFFERING &amp; USE OF PROCEEDS 章节
        </p>
      </div>

      {/* ── 发行概况 ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {offeringFacts.map((f, i) => (
          <div key={i} className="bg-white rounded-xl border border-pdd-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <f.icon size={14} className="text-pdd-accent" />
              <p className="text-[10px] text-pdd-muted uppercase tracking-wide">{f.label}</p>
            </div>
            <p className="text-lg font-bold text-pdd-navy">{f.value}</p>
          </div>
        ))}
      </div>

      {/* ── ADS 与股份结构 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">ADS 与股份结构</h2>
        <p className="text-xs text-pdd-muted mb-5">双重股权架构 — Class A (1票) / Class B (10票)</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* ADS 转换 */}
          <div className="rounded-xl border border-pdd-accent/25 bg-orange-50/30 p-4">
            <p className="text-sm font-semibold text-pdd-navy mb-3">ADS 转换比例</p>
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-pdd-accent/15 flex items-center justify-center mx-auto mb-2">
                  <p className="text-lg font-bold text-pdd-accent">1</p>
                </div>
                <p className="text-xs font-medium text-pdd-navy">ADS</p>
              </div>
              <ArrowRight size={20} className="text-pdd-accent/40" />
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-pdd-accent/15 flex items-center justify-center mx-auto mb-2">
                  <p className="text-lg font-bold text-pdd-accent">4</p>
                </div>
                <p className="text-xs font-medium text-pdd-navy">Class A 普通股</p>
              </div>
            </div>
          </div>

          {/* 股本统计 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
            <p className="text-sm font-semibold text-pdd-navy mb-3">发行后股本</p>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600">Class A 普通股</p>
                <p className="text-xs font-semibold text-pdd-navy">{fmtShares(shareCapital.classA)}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600">Class B 普通股</p>
                <p className="text-xs font-semibold text-pdd-navy">{fmtShares(shareCapital.classB)}</p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                <p className="text-xs font-medium text-slate-700">合计普通股</p>
                <p className="text-xs font-bold text-pdd-navy">{fmtShares(shareCapital.totalOrdinary)}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600">已授出期权</p>
                <p className="text-xs font-semibold text-pdd-navy">{fmtShares(shareCapital.optionsOutstanding)}</p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                <p className="text-xs font-medium text-slate-700">完全稀释后</p>
                <p className="text-xs font-bold text-pdd-navy">{fmtShares(shareCapital.fullyDiluted)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 投票权说明 */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-pdd-blue/20 bg-blue-50/30 p-3 flex items-start gap-2">
            <Shield size={14} className="text-pdd-blue mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-medium text-pdd-navy">Class B → Class A 自动转换</p>
              <p className="text-[10px] text-slate-500 mt-0.5">黄峥以外的持有人转让 Class B 股份时，自动转为 Class A</p>
            </div>
          </div>
          <div className="rounded-lg border border-pdd-blue/20 bg-blue-50/30 p-3 flex items-start gap-2">
            <Shield size={14} className="text-pdd-blue mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-medium text-pdd-navy">不可反向转换</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Class A 不可在任何情况下转为 Class B</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 募资用途 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">募资用途</h2>
        <p className="text-xs text-pdd-muted mb-5">Use of Proceeds — 净募资 {fmtUSD(ipoDetails.netProceeds)} 的分配</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {proceedsAllocation.map((item, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <item.icon size={16} style={{ color: item.color }} />
                </div>
                <p className="text-sm font-semibold text-pdd-navy">{item.label}</p>
              </div>
              <p className="text-xl font-bold text-pdd-navy mb-2">{item.amount}</p>
              {/* 进度条 */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                />
              </div>
              <p className="text-[10px] text-pdd-muted mt-1">占净募资额 ~{item.pct}%</p>
            </div>
          ))}
        </div>

        <p className="text-[10px] text-pdd-muted border-t border-pdd-border/50 pt-3">
          管理层保留对募资使用的灵活裁量权。若业务条件变化，实际用途可能与招股书描述不同。未使用的资金将投资于短期有息债务工具。
        </p>
      </div>

      {/* ── 稀释分析 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">稀释分析</h2>
        <p className="text-xs text-pdd-muted mb-5">Dilution — 新投资者与现有股东的对比（招股书 p.{dilutionAnalysis.page}）</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* 现有股东 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
            <p className="text-sm font-semibold text-pdd-navy mb-3">现有股东</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">持股比例</p>
                <p className="text-xs font-semibold text-pdd-navy">{dilutionAnalysis.existingShareholders.pct}%</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">总对价</p>
                <p className="text-xs font-semibold text-pdd-navy">{fmtUSD(dilutionAnalysis.existingShareholders.totalConsideration)}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">对价占比</p>
                <p className="text-xs font-semibold text-pdd-navy">{dilutionAnalysis.existingShareholders.considerationPct}%</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">每 ADS 均价</p>
                <p className="text-xs font-semibold text-pdd-navy">${dilutionAnalysis.existingShareholders.avgPricePerADS}</p>
              </div>
            </div>
          </div>

          {/* 新投资者 */}
          <div className="rounded-xl border border-pdd-accent/25 bg-orange-50/30 p-4">
            <p className="text-sm font-semibold text-pdd-navy mb-3">IPO 新投资者</p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">持股比例</p>
                <p className="text-xs font-semibold text-pdd-navy">{dilutionAnalysis.newInvestors.pct}%</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">总对价</p>
                <p className="text-xs font-semibold text-pdd-accent">{fmtUSD(dilutionAnalysis.newInvestors.totalConsideration)}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">对价占比</p>
                <p className="text-xs font-semibold text-pdd-navy">{dilutionAnalysis.newInvestors.considerationPct}%</p>
              </div>
              <div className="flex justify-between">
                <p className="text-xs text-slate-600">每 ADS 价格</p>
                <p className="text-xs font-semibold text-pdd-accent">${dilutionAnalysis.newInvestors.avgPricePerADS}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 每 ADS 稀释对比 */}
        <div className="mt-4 rounded-lg border border-red-200/50 bg-red-50/30 p-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="text-center flex-1">
              <p className="text-[10px] text-pdd-muted">发行价</p>
              <p className="text-lg font-bold text-pdd-navy">$19.00/ADS</p>
            </div>
            <ChevronRight size={16} className="text-slate-300" />
            <div className="text-center flex-1">
              <p className="text-[10px] text-pdd-muted">发行后每 ADS 净有形资产</p>
              <p className="text-lg font-bold text-pdd-navy">${dilutionAnalysis.ntbvPerADSAfter}</p>
            </div>
            <ChevronRight size={16} className="text-slate-300" />
            <div className="text-center flex-1">
              <p className="text-[10px] text-pdd-muted">每 ADS 即时稀释</p>
              <p className="text-lg font-bold text-red-500">${dilutionAnalysis.dilutionPerADS}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── 融资历程 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">融资历程</h2>
        <p className="text-xs text-pdd-muted mb-4">Funding Rounds — IPO 前各轮融资（招股书 p.66）</p>
        <div className="h-[360px]">
          <FundingChart />
        </div>
      </div>

      {/* ── 锁定期与超额配售 ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <div className="flex items-center gap-2 mb-3">
            <Lock size={16} className="text-pdd-accent" />
            <h2 className="text-base font-semibold text-pdd-navy">锁定期</h2>
          </div>
          <p className="text-3xl font-bold text-pdd-navy mb-2">{ipoDetails.lockUpPeriod} 天</p>
          <div className="space-y-2">
            <p className="text-xs text-slate-600">董事、高管、现有股东及部分期权持有人承诺在招股书日期后 180 天内不出售、转让或处置任何 ADS 或普通股。</p>
            <p className="text-xs text-slate-600">限制同样适用于通过定向发行计划获得的 ADS，以及红杉资本在发行中认购的最多 $1.5 亿 ADS。</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <div className="flex items-center gap-2 mb-3">
            <Layers size={16} className="text-pdd-accent" />
            <h2 className="text-base font-semibold text-pdd-navy">超额配售权</h2>
          </div>
          <p className="text-3xl font-bold text-pdd-navy mb-2">{(ipoDetails.overAllotment / 1e6).toFixed(1)}M ADS</p>
          <div className="space-y-2">
            <p className="text-xs text-slate-600">承销商可在招股书日期起 30 天内行使超额配售权，最多额外购买 {(ipoDetails.overAllotment / 1e6).toFixed(1)}M ADS。</p>
            <p className="text-xs text-slate-600">若全额行使，总发行量将达 {((ipoDetails.adsOffered + ipoDetails.overAllotment) / 1e6).toFixed(1)}M ADS。</p>
          </div>
        </div>
      </div>

      {/* ── 股息政策与定向发行 ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign size={16} className="text-pdd-accent" />
            <h2 className="text-base font-semibold text-pdd-navy">股息政策</h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            短期内不计划支付任何现金股息。公司目前计划保留大部分（如非全部）可用资金和未来收益用于运营和扩展业务。股息的形式、频率和金额取决于未来运营表现、资本需求、财务状况及其他因素。
          </p>
        </div>

        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <div className="flex items-center gap-2 mb-3">
            <Users size={16} className="text-pdd-accent" />
            <h2 className="text-base font-semibold text-pdd-navy">定向发行计划</h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            应公司要求，承销商预留最多 5% 的发行 ADS，以 IPO 价格定向出售给公司董事、高管、员工、商业伙伴及其家属。
          </p>
        </div>
      </div>

      {/* ── 承销商 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">承销团</h2>
        <p className="text-xs text-pdd-muted mb-4">Underwriters</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {ipoDetails.underwriters.map((uw, i) => (
            <div key={i} className={`rounded-lg border p-3 text-center ${
              uw.role === 'Joint Lead'
                ? 'border-pdd-accent/25 bg-orange-50/30'
                : 'border-slate-200 bg-slate-50/30'
            }`}>
              <p className="text-sm font-semibold text-pdd-navy">{uw.name}</p>
              <p className={`text-[10px] mt-1 font-medium ${
                uw.role === 'Joint Lead' ? 'text-pdd-accent' : 'text-pdd-muted'
              }`}>{uw.role}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-pdd-muted mt-3">
          承销折扣和佣金合计 {fmtUSD(ipoDetails.underwritingDiscount)}
        </p>
      </div>
    </div>
  )
}
