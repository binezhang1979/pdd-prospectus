'use client'

import dynamic from 'next/dynamic'
import {
  TrendingUp,
  Users,
  Smartphone,
  ShoppingCart,
  Package,
  Store,
  DollarSign,
  BarChart3,
} from 'lucide-react'
import { userGrowth, gmvData } from '@/data/pdd'

const UserGrowthChart = dynamic(() => import('@/components/charts/UserGrowthChart'), { ssr: false })
const GmvChart = dynamic(() => import('@/components/charts/GmvChart'), { ssr: false })
const MAUChart = dynamic(() => import('@/components/charts/MAUChart'), { ssr: false })
const ARPUChart = dynamic(() => import('@/components/charts/ARPUChart'), { ssr: false })

/* ── 增速计算 ── */
const first = userGrowth[0]
const last = userGrowth[userGrowth.length - 1]
const gmvFirst = gmvData[0]
const gmvLast = gmvData[gmvData.length - 1]

const growthRate = (end: number, start: number) =>
  `${((end / start - 1) * 100).toFixed(0)}%`

const highlights = [
  {
    icon: Users,
    label: '活跃买家增长',
    value: growthRate(last.activeBuyers, first.activeBuyers),
    detail: `${first.activeBuyers}M → ${last.activeBuyers}M`,
    period: `${first.period} → ${last.period}`,
    color: '#e8651a',
  },
  {
    icon: Smartphone,
    label: 'MAU 增长',
    value: growthRate(last.mau, first.mau),
    detail: `${first.mau}M → ${last.mau}M`,
    period: `${first.period} → ${last.period}`,
    color: '#2e8b57',
  },
  {
    icon: BarChart3,
    label: 'GMV 增长',
    value: growthRate(gmvLast.gmv, gmvFirst.gmv),
    detail: `¥${gmvFirst.gmv}B → ¥${gmvLast.gmv}B`,
    period: `${gmvFirst.period} → ${gmvLast.period}`,
    color: '#1a3a5c',
  },
  {
    icon: DollarSign,
    label: '人均消费增长',
    value: growthRate(last.annualSpending, first.annualSpending),
    detail: `¥${first.annualSpending} → ¥${last.annualSpending}`,
    period: `${first.period} → ${last.period}`,
    color: '#e8b84b',
  },
]

const operatingMetrics = [
  { icon: Users, label: '年活跃买家', value: '3.44亿', sub: '截至2018Q2前12个月' },
  { icon: Store, label: '活跃商家', value: '170万+', sub: '截至2018Q2前12个月' },
  { icon: ShoppingCart, label: 'GMV', value: '¥2621亿', sub: '截至2018Q2前12个月' },
  { icon: Package, label: '总订单量', value: '75亿', sub: '截至2018Q2前12个月' },
  { icon: Smartphone, label: 'MAU', value: '1.95亿', sub: '2018年Q2季度均值' },
  { icon: DollarSign, label: '年人均消费', value: '¥762.8', sub: '截至2018Q2前12个月' },
]

export default function GrowthPage() {
  return (
    <div className="p-8 space-y-8">
      {/* ── 页眉 ── */}
      <div>
        <h1 className="text-2xl font-bold text-pdd-navy flex items-center gap-2">
          <TrendingUp size={22} className="text-pdd-accent" />
          增长指标
        </h1>
        <p className="text-pdd-muted text-sm mt-1">
          用户增长、GMV、活跃买家等关键运营指标 · 招股书 BUSINESS &amp; MD&amp;A 章节
        </p>
      </div>

      {/* ── 增速概览卡片 ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {highlights.map((h, i) => (
          <div key={i} className="bg-white rounded-xl border border-pdd-border p-4">
            <div className="flex items-center gap-2 mb-2">
              <h.icon size={14} style={{ color: h.color }} />
              <p className="text-[10px] text-pdd-muted uppercase tracking-wide">{h.label}</p>
            </div>
            <p className="text-2xl font-bold text-pdd-navy">{h.value}</p>
            <p className="text-xs text-slate-600 mt-1">{h.detail}</p>
            <p className="text-[10px] text-pdd-muted mt-0.5">{h.period}</p>
          </div>
        ))}
      </div>

      {/* ── 活跃买家趋势 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">活跃买家趋势</h2>
        <p className="text-xs text-pdd-muted mb-4">Active Buyers — 滚动12个月年活跃买家数（百万）</p>
        <div className="h-[340px]">
          <UserGrowthChart />
        </div>
      </div>

      {/* ── GMV 趋势 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">GMV 趋势</h2>
        <p className="text-xs text-pdd-muted mb-4">Gross Merchandise Volume — 滚动12个月平台交易总额（十亿元）</p>
        <div className="h-[340px]">
          <GmvChart />
        </div>
      </div>

      {/* ── MAU + 人均消费 双列 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy mb-1">月活跃用户 (MAU)</h2>
          <p className="text-xs text-pdd-muted mb-4">季度平均月活跃用户数（百万）</p>
          <div className="h-[300px]">
            <MAUChart />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy mb-1">年人均消费额</h2>
          <p className="text-xs text-pdd-muted mb-4">Annual Spending per Active Buyer（元）</p>
          <div className="h-[300px]">
            <ARPUChart />
          </div>
        </div>
      </div>

      {/* ── 核心运营指标汇总 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-1">核心运营指标</h2>
        <p className="text-xs text-pdd-muted mb-4">截至2018年6月30日的最新数据</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {operatingMetrics.map((m, i) => (
            <div key={i} className="rounded-lg border border-pdd-border bg-slate-50/30 p-3 text-center">
              <m.icon size={16} className="text-pdd-accent mx-auto mb-1.5" />
              <p className="text-[10px] text-pdd-muted mb-1">{m.label}</p>
              <p className="text-lg font-bold text-pdd-navy">{m.value}</p>
              <p className="text-[10px] text-pdd-muted mt-0.5">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
