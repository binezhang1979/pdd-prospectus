'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import {
  shareholderStructure,
  shareCapital,
  fundingRounds,
  dilutionAnalysis,
  corporateStructure,
  equityIncentivePlans,
  partnershipSystem,
} from '@/data/pdd'
import {
  Users,
  PieChart,
  ArrowRightLeft,
  Building2,
  Award,
  Handshake,
  ChevronDown,
  TrendingUp,
} from 'lucide-react'
import clsx from 'clsx'

const VotingPowerChart = dynamic(
  () => import('@/components/charts/VotingPowerChart'),
  { ssr: false }
)
const FundingChart = dynamic(
  () => import('@/components/charts/FundingChart'),
  { ssr: false }
)

function fmt(n: number) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B'
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'
  return n.toLocaleString()
}

export default function ShareholdersPage() {
  return (
    <div className="p-8 space-y-8">

      {/* ── 页眉 ── */}
      <div>
        <h1 className="text-2xl font-bold text-pdd-navy flex items-center gap-2">
          <Users size={22} className="text-pdd-accent" />
          股权结构
        </h1>
        <p className="text-pdd-muted text-sm mt-1">
          招股书 PRINCIPAL SHAREHOLDERS / DESCRIPTION OF SHARE CAPITAL / CAPITALIZATION 章节
        </p>
      </div>

      {/* ── 1. 概览指标卡 ── */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: '总股本', value: fmt(shareCapital.totalOrdinary), sub: 'IPO 后' },
          { label: 'Class A', value: fmt(shareCapital.classA), sub: `${((shareCapital.classA / shareCapital.totalOrdinary) * 100).toFixed(1)}% · 1 票/股` },
          { label: 'Class B', value: fmt(shareCapital.classB), sub: `${((shareCapital.classB / shareCapital.totalOrdinary) * 100).toFixed(1)}% · 10 票/股` },
          { label: '期权池', value: fmt(shareCapital.optionsOutstanding), sub: '2015 Plan 已授出' },
          { label: '完全稀释', value: fmt(shareCapital.fullyDiluted), sub: '含未行权期权' },
        ].map((m, i) => (
          <div key={i} className="bg-white rounded-xl border border-pdd-border p-4">
            <p className="text-[10px] text-pdd-muted uppercase tracking-wide">{m.label}</p>
            <p className="text-xl font-bold text-pdd-navy mt-1">{m.value}</p>
            <p className="text-[10px] text-pdd-muted mt-0.5">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* ── 2. 主要股东表 + 3. 持股 vs 投票权图 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 股东表 */}
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2 mb-1">
            <PieChart size={16} />
            主要股东
          </h2>
          <p className="text-xs text-pdd-muted mb-4">IPO 后持股与投票权 · p.149</p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-pdd-border text-left">
                <th className="pb-2 text-pdd-muted font-medium text-xs">股东</th>
                <th className="pb-2 text-pdd-muted font-medium text-xs text-right">股份类别</th>
                <th className="pb-2 text-pdd-muted font-medium text-xs text-right">持股</th>
                <th className="pb-2 text-pdd-muted font-medium text-xs text-right">投票权</th>
              </tr>
            </thead>
            <tbody>
              {shareholderStructure.map((s, i) => (
                <tr key={i} className={clsx('border-b border-pdd-border/50', s.shareClass === 'Class B' && 'bg-amber-50/50')}>
                  <td className="py-2.5 text-slate-600">{s.name}</td>
                  <td className="py-2.5 text-right">
                    <span className={clsx(
                      'text-[10px] px-1.5 py-0.5 rounded border font-medium',
                      s.shareClass === 'Class B' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-slate-50 text-slate-500 border-slate-200'
                    )}>
                      {s.shareClass}
                    </span>
                  </td>
                  <td className="py-2.5 text-right font-medium text-pdd-navy">{s.shares}</td>
                  <td className="py-2.5 text-right font-medium text-pdd-navy">{s.votingPower}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-[10px] text-pdd-muted mt-3">
            Class B 每股 10 票，Class A 每股 1 票。黄峥持有全部 Class B 股份。
          </p>
        </div>

        {/* 对比图 */}
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2 mb-1">
            <ArrowRightLeft size={16} />
            持股 vs 投票权
          </h2>
          <p className="text-xs text-pdd-muted mb-2">双重股权结构下的控制权分离</p>
          <div className="h-72">
            <VotingPowerChart />
          </div>
        </div>
      </div>

      {/* ── 4. 融资历程 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2 mb-1">
          <TrendingUp size={16} />
          融资历程
        </h2>
        <p className="text-xs text-pdd-muted mb-2">IPO 前各轮优先股融资额（按轮次合并） · p.66</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 h-64">
            <FundingChart />
          </div>
          <div className="space-y-2">
            <p className="text-xs text-pdd-muted mb-2">各轮明细</p>
            {fundingRounds.map((r, i) => (
              <div key={i} className="flex items-center justify-between text-xs border-b border-pdd-border/30 pb-1.5">
                <span className="text-slate-600">{r.round}</span>
                <div className="text-right">
                  <span className="font-medium text-pdd-navy">¥{r.amountRMB.toLocaleString()}K</span>
                  <span className="text-pdd-muted ml-2">{(r.shares / 1e6).toFixed(1)}M 股</span>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between text-xs font-semibold text-pdd-navy pt-1">
              <span>合计</span>
              <span>¥{fundingRounds.reduce((s, r) => s + r.amountRMB, 0).toLocaleString()}K</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 5. IPO 稀释分析 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2 mb-1">
          <PieChart size={16} />
          IPO 稀释分析
        </h2>
        <p className="text-xs text-pdd-muted mb-4">IPO 前后股份与出资对比 · p.{dilutionAnalysis.page}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 股份对比 */}
          <div>
            <p className="text-xs font-medium text-pdd-navy mb-3">股份占比</p>
            <div className="flex h-8 rounded-lg overflow-hidden">
              <div className="bg-pdd-navy flex items-center justify-center text-white text-xs font-medium" style={{ width: `${dilutionAnalysis.existingShareholders.pct}%` }}>
                原股东 {dilutionAnalysis.existingShareholders.pct}%
              </div>
              <div className="bg-pdd-accent flex items-center justify-center text-white text-xs font-medium" style={{ width: `${dilutionAnalysis.newInvestors.pct}%` }}>
                {dilutionAnalysis.newInvestors.pct}%
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">原股东</span>
                <span className="text-pdd-navy font-medium">{fmt(dilutionAnalysis.existingShareholders.shares)} 股 ({dilutionAnalysis.existingShareholders.pct}%)</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">新投资者 (IPO)</span>
                <span className="text-pdd-navy font-medium">{fmt(dilutionAnalysis.newInvestors.shares)} 股 ({dilutionAnalysis.newInvestors.pct}%)</span>
              </div>
            </div>
          </div>
          {/* 出资对比 */}
          <div>
            <p className="text-xs font-medium text-pdd-navy mb-3">出资总额</p>
            <div className="flex h-8 rounded-lg overflow-hidden">
              <div className="bg-pdd-gold flex items-center justify-center text-pdd-navy text-xs font-medium" style={{ width: `${dilutionAnalysis.existingShareholders.considerationPct}%` }}>
                原股东 {dilutionAnalysis.existingShareholders.considerationPct}%
              </div>
              <div className="bg-pdd-accent flex items-center justify-center text-white text-xs font-medium" style={{ width: `${dilutionAnalysis.newInvestors.considerationPct}%` }}>
                {dilutionAnalysis.newInvestors.considerationPct}%
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">原股东平均成本</span>
                <span className="text-pdd-navy font-medium">${dilutionAnalysis.existingShareholders.avgPricePerShare}/股 · ${dilutionAnalysis.existingShareholders.avgPricePerADS}/ADS</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">IPO 发行价</span>
                <span className="text-pdd-navy font-medium">${dilutionAnalysis.newInvestors.avgPricePerShare}/股 · ${dilutionAnalysis.newInvestors.avgPricePerADS}/ADS</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">每 ADS 稀释</span>
                <span className="text-pdd-red font-medium">${dilutionAnalysis.dilutionPerADS}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-pdd-border/50 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-[10px] text-pdd-muted">IPO 前 Net Tangible Book Value / ADS</p>
            <p className="text-lg font-bold text-pdd-navy">${dilutionAnalysis.ntbvPerADSBefore}</p>
          </div>
          <div>
            <p className="text-[10px] text-pdd-muted">IPO 后 Net Tangible Book Value / ADS</p>
            <p className="text-lg font-bold text-pdd-navy">${dilutionAnalysis.ntbvPerADSAfter}</p>
          </div>
          <div>
            <p className="text-[10px] text-pdd-muted">本次发行中新投资者所持有的每 ADS 有形资产净值的稀释金额</p>
            <p className="text-lg font-bold text-pdd-red">-${dilutionAnalysis.dilutionPerADS}</p>
          </div>
        </div>
      </div>

      {/* ── 6. 公司架构图 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2 mb-1">
          <Building2 size={16} />
          公司架构
        </h2>
        <p className="text-xs text-pdd-muted mb-5">VIE 架构关系 · p.{corporateStructure.page}</p>

        {/* Architecture diagram */}
        <div className="flex flex-col items-center gap-0">

          {/* Outside PRC label */}
          <div className="text-[10px] text-pdd-muted font-medium tracking-wide mb-3">OUTSIDE PRC</div>

          {/* Cayman Holding */}
          <div className="bg-pdd-navy text-white rounded-lg px-6 py-3 text-center">
            <p className="text-sm font-semibold">Pinduoduo Inc.</p>
            <p className="text-[10px] opacity-70">开曼群岛</p>
          </div>
          <div className="w-px h-6 bg-pdd-border" />
          <div className="text-[10px] text-pdd-muted">100%</div>
          <div className="w-px h-4 bg-pdd-border" />

          {/* HK */}
          <div className="bg-pdd-blue text-white rounded-lg px-6 py-3 text-center">
            <p className="text-sm font-semibold">HongKong Walnut Street Ltd.</p>
            <p className="text-[10px] opacity-70">香港</p>
          </div>
          <div className="w-px h-6 bg-pdd-border" />

          {/* PRC border */}
          <div className="w-full flex items-center gap-3 my-2">
            <div className="flex-1 border-t-2 border-dashed border-pdd-muted/50" />
            <span className="text-[10px] text-pdd-muted font-medium tracking-wide whitespace-nowrap">INSIDE PRC</span>
            <div className="flex-1 border-t-2 border-dashed border-pdd-muted/50" />
          </div>

          <div className="text-[10px] text-pdd-muted">100%</div>
          <div className="w-px h-4 bg-pdd-border" />

          {/* WFOEs */}
          <div className="flex gap-3 flex-wrap justify-center">
            {corporateStructure.wfoes.map((w, i) => (
              <div key={i} className="bg-pdd-accent/10 border border-pdd-accent/30 rounded-lg px-4 py-2.5 text-center">
                <p className="text-xs font-medium text-pdd-navy">{w.split(' (')[0]}</p>
                <p className="text-[10px] text-pdd-muted">WFOE</p>
              </div>
            ))}
          </div>

          {/* VIE arrow */}
          <div className="flex items-center gap-2 my-3">
            <div className="border-t-2 border-dashed border-pdd-red w-16" />
            <span className="text-[10px] text-pdd-red font-medium px-2 py-0.5 bg-red-50 rounded">VIE 协议控制</span>
            <div className="border-t-2 border-dashed border-pdd-red w-16" />
          </div>

          {/* VIE */}
          <div className="bg-red-50 border border-red-200 rounded-lg px-6 py-3 text-center">
            <p className="text-sm font-semibold text-pdd-navy">杭州埃米网络科技有限公司</p>
            <p className="text-[10px] text-pdd-muted">VIE · Hangzhou Aimi</p>
          </div>

          {/* VIE shareholders */}
          <div className="flex gap-2 mt-2 flex-wrap justify-center">
            {corporateStructure.vieShareholding.map((s, i) => (
              <span key={i} className="text-[10px] text-slate-600 bg-slate-50 border border-slate-200 rounded px-2 py-0.5">
                {s.name} {s.pct}%
              </span>
            ))}
          </div>

          <div className="w-px h-5 bg-pdd-border mt-2" />
          <div className="text-[10px] text-pdd-muted">100%</div>
          <div className="w-px h-4 bg-pdd-border" />

          {/* VIE subsidiary */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-6 py-3 text-center">
            <p className="text-sm font-semibold text-pdd-navy">上海寻梦信息技术有限公司</p>
            <p className="text-[10px] text-pdd-muted">VIE 子公司 · Shanghai Xunmeng</p>
          </div>
        </div>
      </div>

      {/* ── 7. 股权激励 + 8. 合伙人制度 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 股权激励 */}
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2 mb-1">
            <Award size={16} />
            股权激励计划
          </h2>
          <p className="text-xs text-pdd-muted mb-4">p.146-148</p>
          <div className="space-y-4">
            {equityIncentivePlans.map((plan, i) => (
              <div key={i} className="border border-pdd-border/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-pdd-navy">{plan.name}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-pdd-accent/30 text-pdd-accent bg-orange-50 font-medium">
                    {plan.shareClass}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-y-2 text-xs">
                  <div>
                    <p className="text-pdd-muted">批准时间</p>
                    <p className="text-slate-600 font-medium">{plan.approvedDate}</p>
                  </div>
                  <div>
                    <p className="text-pdd-muted">最大授予量</p>
                    <p className="text-slate-600 font-medium">{fmt(plan.maxShares)} 股</p>
                  </div>
                  <div>
                    <p className="text-pdd-muted">已授出</p>
                    <p className="text-slate-600 font-medium">{plan.granted > 0 ? fmt(plan.granted) + ' 股' : '未授出'}</p>
                  </div>
                  <div>
                    <p className="text-pdd-muted">最长期限</p>
                    <p className="text-slate-600 font-medium">{plan.maxTerm} 年</p>
                  </div>
                </div>
                {'annualIncrease' in plan && plan.annualIncrease && (
                  <p className="text-[10px] text-pdd-muted mt-2 pt-2 border-t border-pdd-border/30">
                    年度增长：{plan.annualIncrease}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 合伙人制度 */}
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2 mb-1">
            <Handshake size={16} />
            拼多多合伙人制度
          </h2>
          <p className="text-xs text-pdd-muted mb-4">Pinduoduo Partnership · p.{partnershipSystem.page}</p>

          <div className="space-y-4">
            <div className="bg-amber-50/50 border border-amber-100 rounded-lg p-4">
              <p className="text-sm text-slate-600 leading-relaxed">{partnershipSystem.description}</p>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-pdd-navy mb-1">执行董事</p>
                <p className="text-sm text-slate-600">{partnershipSystem.executiveDirectors}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-pdd-navy mb-1">CEO 提名流程</p>
                <p className="text-sm text-slate-600">{partnershipSystem.ceoNomination}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-pdd-navy mb-1">成员构成</p>
                <p className="text-sm text-slate-600">{partnershipSystem.members}</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <p className="text-[10px] text-pdd-muted leading-relaxed">
                注：合伙制成员利益（如奖金池分配）可能与普通股东不一致。该制度确保管理层对公司战略方向保持控制权，类似于阿里巴巴合伙人制度。
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
