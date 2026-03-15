'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import {
  ipoDetails,
  userGrowth,
  gmvData,
  incomeStatement,
  shareholderStructure,
  riskFactors,
  strengths,
  strengthsPage,
  strategies,
  strategiesPage,
  milestones,
  industryData,
} from '@/data/pdd'
import {
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  Target,
  AlertTriangle,
  Zap,
  Clock,
  Building2,
  Globe,
} from 'lucide-react'
import clsx from 'clsx'

const UserGrowthChart = dynamic(() => import('@/components/charts/UserGrowthChart'), { ssr: false })
const GmvChart = dynamic(() => import('@/components/charts/GmvChart'), { ssr: false })
const RevenueChart = dynamic(() => import('@/components/charts/RevenueChart'), { ssr: false })

const riskColor: Record<string, string> = {
  high: 'bg-red-50 text-red-600 border-red-200',
  medium: 'bg-amber-50 text-amber-600 border-amber-200',
  low: 'bg-green-50 text-green-600 border-green-200',
}
const riskLabel: Record<string, string> = { high: '高', medium: '中', low: '低' }

export default function DashboardPage() {
  const latestUser = userGrowth[userGrowth.length - 1]
  const latestGmv = gmvData[gmvData.length - 1]
  const fy2017 = incomeStatement[1]

  return (
    <div className="p-8 space-y-8">

      {/* ── 页眉 ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-pdd-navy">PDD Holdings · 招股书分析</h1>
          <p className="text-pdd-muted text-sm mt-1">
            SEC F-1 Filing · 招股书日期 {ipoDetails.prospectusDate} · 纳斯达克上市
          </p>
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1.5 bg-pdd-navy text-white text-xs font-medium px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-pdd-gold rounded-full animate-pulse" />
            NASDAQ: PDD
          </span>
        </div>
      </div>

      {/* ── 核心指标卡片 ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard
          icon={<DollarSign size={18} />}
          label="IPO 定价"
          value={`$${ipoDetails.pricePerADS.toFixed(2)}/ADS`}
          sub={`1 ADS = ${ipoDetails.adsToShares} 股 Class A · 发行 ${(ipoDetails.adsOffered / 1e6).toFixed(1)}M ADS`}
        />
        <MetricCard
          icon={<Building2 size={18} />}
          label="募资总额"
          value={`$${(ipoDetails.totalProceeds / 1e9).toFixed(2)}B`}
          sub={`净募资 $${(ipoDetails.netProceeds / 1e6).toFixed(0)}M · IPO 发行占总股本 ${((ipoDetails.adsOffered * ipoDetails.adsToShares) / ipoDetails.totalSharesAfterIPO * 100).toFixed(2)}%`}
        />
        <MetricCard
          icon={<Users size={18} />}
          label="活跃买家"
          value={`${latestUser.activeBuyers.toFixed(1)} 百万`}
          sub={`截至 ${latestUser.period}（TTM）`}
        />
        <MetricCard
          icon={<ShoppingCart size={18} />}
          label="GMV"
          value={`¥${latestGmv.gmv.toFixed(1)}B`}
          sub={`截至 ${latestGmv.period}（TTM）`}
        />
        <MetricCard
          icon={<TrendingUp size={18} />}
          label="年收入（2017）"
          value={`¥${fy2017.revenue.toFixed(0)}M`}
          sub="同比增长 245%"
        />
        <MetricCard
          icon={<Target size={18} />}
          label="人均年消费"
          value={`¥${latestUser.annualSpending.toFixed(0)}`}
          sub={`截至 ${latestUser.period}`}
        />
        <MetricCard
          icon={<Globe size={18} />}
          label="月活用户"
          value={`${latestUser.mau.toFixed(0)}M`}
          sub={`${latestUser.period} 季度均值`}
        />
        <MetricCard
          icon={<Clock size={18} />}
          label="成立至 IPO"
          value="3 年"
          sub="2015 年成立 → 2018 年上市"
        />
      </div>

      {/* ── 图表区 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy mb-1">活跃买家增长</h2>
          <p className="text-xs text-pdd-muted mb-3">滚动 12 个月活跃买家数（百万）</p>
          <div className="h-64">
            <UserGrowthChart />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy mb-1">GMV 增长</h2>
          <p className="text-xs text-pdd-muted mb-3">滚动 12 个月 GMV（十亿人民币）</p>
          <div className="h-64">
            <GmvChart />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">收入构成</h2>
        <p className="text-xs text-pdd-muted mb-3">从自营商品销售全面转型为在线营销服务平台（百万人民币）</p>
        <div className="h-72">
          <RevenueChart />
        </div>
      </div>

      {/* ── 竞争优势 & 增长策略 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy mb-4 flex items-center gap-2">
            <Zap size={16} className="text-pdd-accent" />
            核心竞争优势
          </h2>
          <div className="space-y-1">
            {strengths.map((s, i) => (
              <AccordionItem key={i} index={i + 1} title={s.title} subtitle={s.desc} enText={s.en} page={strengthsPage} />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy mb-4 flex items-center gap-2">
            <Target size={16} className="text-pdd-accent" />
            增长策略
          </h2>
          <div className="space-y-1">
            {strategies.map((s, i) => (
              <AccordionItem key={i} index={i + 1} title={s.zh} enText={s.en} page={strategiesPage} />
            ))}
          </div>
        </div>
      </div>

      {/* ── 股权结构 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-4">IPO 后股权结构（双重股权）</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-pdd-border">
                <th className="text-left py-2 text-pdd-muted font-medium">股东</th>
                <th className="text-left py-2 text-pdd-muted font-medium">股份类别</th>
                <th className="text-right py-2 text-pdd-muted font-medium">持股比例</th>
                <th className="text-right py-2 text-pdd-muted font-medium">投票权</th>
              </tr>
            </thead>
            <tbody>
              {shareholderStructure.map((s, i) => (
                <tr key={i} className="border-b border-pdd-border/50">
                  <td className="py-2.5 text-slate-600 font-medium">{s.name}</td>
                  <td className="py-2.5">
                    <span className={clsx(
                      'text-xs px-2 py-0.5 rounded-full',
                      s.shareClass === 'Class B'
                        ? 'bg-pdd-accent/10 text-pdd-accent'
                        : 'bg-slate-100 text-slate-500'
                    )}>
                      {s.shareClass}
                    </span>
                  </td>
                  <td className="py-2.5 text-right text-slate-600">{s.shares}</td>
                  <td className="py-2.5 text-right font-semibold text-pdd-navy">{s.votingPower}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-pdd-muted mt-3">
          Class B 每股 10 票 vs Class A 每股 1 票。Class B 转让给黄峥以外的人时自动转换为 Class A。
        </p>
      </div>

      {/* ── 公司里程碑 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-4 flex items-center gap-2">
          <Clock size={16} className="text-pdd-accent" />
          公司里程碑
        </h2>
        <div className="relative pl-6 border-l-2 border-pdd-border space-y-4">
          {milestones.map((m, i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-pdd-accent border-2 border-white" />
              <p className="text-xs text-pdd-accent font-semibold">{m.date}</p>
              <p className="text-sm text-slate-600">{m.event}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 行业背景 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-4 flex items-center gap-2">
          <Globe size={16} className="text-pdd-accent" />
          行业背景
        </h2>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 bg-slate-50 rounded-lg">
            <p className="text-xs text-pdd-muted mb-1">中国零售市场</p>
            <div className="flex items-center justify-center gap-2">
              <div>
                <p className="text-xs text-pdd-muted">2013</p>
                <p className="text-base font-bold text-pdd-navy">¥{industryData.chinaRetail2013}万亿</p>
              </div>
              <span className="text-pdd-accent text-xs font-medium">→</span>
              <div>
                <p className="text-xs text-pdd-muted">2017</p>
                <p className="text-base font-bold text-pdd-navy">¥{industryData.chinaRetail2017}万亿</p>
              </div>
            </div>
            <p className="text-xs text-pdd-accent font-medium mt-1">CAGR {industryData.chinaRetailCAGR}%</p>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded-lg">
            <p className="text-xs text-pdd-muted mb-1">在线零售</p>
            <div className="flex items-center justify-center gap-2">
              <div>
                <p className="text-xs text-pdd-muted">2013</p>
                <p className="text-base font-bold text-pdd-navy">¥{industryData.onlineRetail2013}万亿</p>
              </div>
              <span className="text-pdd-accent text-xs font-medium">→</span>
              <div>
                <p className="text-xs text-pdd-muted">2017</p>
                <p className="text-base font-bold text-pdd-navy">¥{industryData.onlineRetail2017}万亿</p>
              </div>
            </div>
            <p className="text-xs text-pdd-accent font-medium mt-1">CAGR {industryData.onlineRetailCAGR}%</p>
          </div>
          <div className="text-center p-3 bg-slate-50 rounded-lg">
            <p className="text-xs text-pdd-muted mb-1">网购人口</p>
            <div className="flex items-center justify-center gap-2">
              <div>
                <p className="text-xs text-pdd-muted">2013</p>
                <p className="text-base font-bold text-pdd-navy">{industryData.onlineShoppers2013}M</p>
              </div>
              <span className="text-pdd-accent text-xs font-medium">→</span>
              <div>
                <p className="text-xs text-pdd-muted">2017</p>
                <p className="text-base font-bold text-pdd-navy">{industryData.onlineShoppers2017}M</p>
              </div>
            </div>
            <p className="text-xs text-pdd-accent font-medium mt-1">CAGR {industryData.onlineShoppersCAGR}%</p>
          </div>
        </div>
        <p className="text-[10px] text-pdd-muted">数据来源：NBS、iResearch、CNNIC — Prospectus, p.5</p>
      </div>

      {/* ── IPO 发行详情 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-4">IPO 发行详情</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          <DetailRow label="发行价" value={`US$${ipoDetails.pricePerADS.toFixed(2)} / ADS`} />
          <DetailRow label="ADS 发行量" value={`${(ipoDetails.adsOffered / 1e6).toFixed(1)}M ADS`} />
          <DetailRow label="超额配售" value={`${(ipoDetails.overAllotment / 1e6).toFixed(1)}M ADS`} />
          <DetailRow label="1 ADS = " value={`${ipoDetails.adsToShares} 股 Class A 普通股`} />
          <DetailRow label="总募资" value={`US$${(ipoDetails.totalProceeds / 1e9).toFixed(2)}B`} />
          <DetailRow label="承销折扣" value={`US$${(ipoDetails.underwritingDiscount / 1e6).toFixed(1)}M`} />
          <DetailRow label="净募资" value={`US$${(ipoDetails.netProceeds / 1e6).toFixed(1)}M`} />
          <DetailRow label="锁定期" value={`${ipoDetails.lockUpPeriod} 天`} />
        </div>
        <div className="mt-4 pt-3 border-t border-pdd-border/50">
          <p className="text-sm font-medium text-pdd-navy mb-2">承销商</p>
          <div className="flex flex-wrap gap-2">
            {ipoDetails.underwriters.map((u, i) => (
              <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                {u.name}
                <span className="text-pdd-muted ml-1">({u.role})</span>
              </span>
            ))}
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-pdd-border/50">
          <p className="text-sm font-medium text-pdd-navy mb-2">募资用途</p>
          <ul className="space-y-1">
            {ipoDetails.useOfProceeds.map((u, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pdd-accent flex-shrink-0" />
                {u}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── 风险因素 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-4 flex items-center gap-2">
          <AlertTriangle size={16} className="text-pdd-red" />
          主要风险因素
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {riskFactors.map((rf, i) => (
            <div key={i} className="border border-pdd-border/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-pdd-navy">{rf.category}</h3>
                <span className={clsx(
                  'text-xs px-2 py-0.5 rounded-full border font-medium',
                  riskColor[rf.level]
                )}>
                  {riskLabel[rf.level]}
                </span>
              </div>
              <ul className="space-y-1.5">
                {rf.items.filter(item => item.isKey).map((item, j) => (
                  <li key={j} className="text-xs text-slate-600 flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-slate-400 flex-shrink-0 mt-1.5" />
                    {item.zh}
                  </li>
                ))}
              </ul>
              <p className="text-[10px] text-pdd-muted mt-2">共 {rf.items.length} 项 · p.{rf.startPage}+</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

function MetricCard({ icon, label, value, sub, accent }: {
  icon: React.ReactNode; label: string; value: string; sub: string; accent?: boolean
}) {
  return (
    <div className={clsx(
      'rounded-xl border p-5',
      accent ? 'bg-pdd-navy text-white border-pdd-navy' : 'bg-white border-pdd-border'
    )}>
      <div className="flex items-center gap-2 mb-2">
        <span className={accent ? 'text-pdd-gold' : 'text-pdd-accent'}>{icon}</span>
        <p className={clsx('text-sm', accent ? 'text-white/70' : 'text-pdd-muted')}>{label}</p>
      </div>
      <p className={clsx('text-2xl font-bold', accent ? 'text-white' : 'text-pdd-navy')}>{value}</p>
      <p className={clsx('text-xs mt-1', accent ? 'text-white/50' : 'text-pdd-muted')}>{sub}</p>
    </div>
  )
}

function MiniMetric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="text-center p-3 bg-slate-50 rounded-lg">
      <p className="text-xs text-pdd-muted mb-1">{label}</p>
      <p className="text-lg font-bold text-pdd-navy">{value}</p>
      {sub && <p className="text-xs text-pdd-muted">{sub}</p>}
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1.5 border-b border-pdd-border/30">
      <span className="text-pdd-muted">{label}</span>
      <span className="text-slate-600 font-medium">{value}</span>
    </div>
  )
}

function AccordionItem({ index, title, subtitle, enText, page }: {
  index: number; title: string; subtitle?: string; enText: string; page: number
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-pdd-border/50 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-pdd-accent/10 text-pdd-accent text-xs font-bold flex items-center justify-center">
          {index}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-pdd-navy">{title}</p>
          {subtitle && <p className="text-xs text-slate-600 truncate">{subtitle}</p>}
        </div>
        <svg
          className={clsx('w-4 h-4 text-pdd-muted transition-transform flex-shrink-0', open && 'rotate-180')}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-3 pb-3 pt-0 ml-8 border-t border-pdd-border/30">
          <p className="text-sm text-slate-500 italic mt-2 leading-relaxed">"{enText}"</p>
          <p className="text-[10px] text-pdd-muted mt-1.5">— Prospectus, p.{page}</p>
        </div>
      )}
    </div>
  )
}
