'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { riskFactors, keyRiskHighlights, businessRiskMatrix, chinaRiskMatrix } from '@/data/pdd'
import type { RiskCategory, RiskItem } from '@/data/pdd'
import {
  AlertTriangle,
  TrendingDown,
  Link2,
  ShieldAlert,
  Swords,
  ChevronDown,
} from 'lucide-react'
import clsx from 'clsx'

const RiskDistributionChart = dynamic(
  () => import('@/components/charts/RiskDistributionChart'),
  { ssr: false }
)
const RiskMatrixChart = dynamic(
  () => import('@/components/charts/RiskMatrixChart'),
  { ssr: false }
)
const ChinaRiskMatrixChart = dynamic(
  () => import('@/components/charts/ChinaRiskMatrixChart'),
  { ssr: false }
)

const levelColor: Record<string, string> = {
  high: 'bg-red-50 text-red-600 border-red-200',
  medium: 'bg-amber-50 text-amber-600 border-amber-200',
  low: 'bg-green-50 text-green-600 border-green-200',
}
const levelLabel: Record<string, string> = { high: '高', medium: '中', low: '低' }
const levelBorder: Record<string, string> = {
  high: 'border-l-red-400',
  medium: 'border-l-amber-400',
  low: 'border-l-green-400',
}

const keyIcons: Record<string, React.ReactNode> = {
  loss: <TrendingDown size={20} />,
  dependency: <Link2 size={20} />,
  counterfeit: <ShieldAlert size={20} />,
  structure: <AlertTriangle size={20} />,
  competition: <Swords size={20} />,
}

export default function RisksPage() {
  const totalRisks = riskFactors.reduce((s, c) => s + c.items.length, 0)

  return (
    <div className="p-8 space-y-8">

      {/* ── 页眉 ── */}
      <div>
        <h1 className="text-2xl font-bold text-pdd-navy flex items-center gap-2">
          <AlertTriangle size={22} className="text-pdd-red" />
          风险因素
        </h1>
        <p className="text-pdd-muted text-sm mt-1">
          招股书 RISK FACTORS 章节 · 第 17-61 页 · 共 {totalRisks} 项风险
        </p>
      </div>

      {/* ── 概览统计 + 饼图 ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1 grid grid-cols-2 gap-4">
          {riskFactors.map((rf, i) => (
            <div key={i} className="bg-white rounded-xl border border-pdd-border p-4 flex flex-col justify-between">
              <div>
                <span className={clsx(
                  'text-[10px] px-2 py-0.5 rounded-full border font-medium',
                  levelColor[rf.level]
                )}>
                  {levelLabel[rf.level]}
                </span>
                <p className="text-sm font-semibold text-pdd-navy mt-2">{rf.category}</p>
              </div>
              <div className="mt-2">
                <p className="text-2xl font-bold text-pdd-navy">{rf.items.length}</p>
                <p className="text-[10px] text-pdd-muted">项风险 · p.{rf.startPage}+</p>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-2 bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-semibold text-pdd-navy mb-1">风险分布</h2>
          <p className="text-xs text-pdd-muted mb-2">按大类划分的风险因素数量占比</p>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-36 space-y-3 pt-2">
              {riskFactors.filter(rf => rf.levelReason).map((rf, i) => (
                <div key={i}>
                  <p className="text-xs font-medium text-pdd-navy">{rf.category}</p>
                  <p className="text-xs text-pdd-muted leading-snug mt-0.5">{rf.levelReason}</p>
                </div>
              ))}
            </div>
            <div className="flex-1 h-64">
              <RiskDistributionChart />
            </div>
          </div>
        </div>
      </div>

      {/* ── 关键风险提示 ── */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <h2 className="text-base font-semibold text-pdd-navy mb-4">核心风险速览</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {keyRiskHighlights.map((r, i) => (
            <div key={i} className="bg-red-50/50 border border-red-100 rounded-lg p-4 text-center">
              <div className="text-pdd-red flex justify-center mb-2">
                {keyIcons[r.icon]}
              </div>
              <p className="text-sm font-semibold text-pdd-navy">{r.zh}</p>
              <p className="text-xs text-slate-600 mt-1">{r.desc}</p>
              <p className="text-[10px] text-pdd-muted mt-2">p.{r.page}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 按类别展开的完整风险列表 ── */}
      {riskFactors.map((rf, i) => (
        <React.Fragment key={i}>
          <RiskCategorySection category={rf} index={i} />
          {/* 业务与行业风险矩阵：紧跟第一个分类之后 */}
          {i === 0 && (
            <div className="bg-white rounded-xl border border-pdd-border p-5">
              <h2 className="text-base font-semibold text-pdd-navy mb-1">业务与行业风险矩阵</h2>
              <p className="text-xs text-pdd-muted mb-3">
                基于 2018 年 IPO 至 2025 年实际经营表现、市场事件和监管动态评估 · 横轴为发生概率 · 纵轴为影响程度
              </p>
              <div className="h-[420px]">
                <RiskMatrixChart />
              </div>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1">
                {[...businessRiskMatrix]
                  .sort((a, b) => b.probability * b.impact - a.probability * a.impact)
                  .map((r) => {
                    const score = r.probability * r.impact
                    const color = score >= 16 ? 'text-red-600' : score >= 9 ? 'text-orange-600' : score >= 4 ? 'text-amber-600' : 'text-green-600'
                    return (
                      <p key={r.id} className="text-xs text-slate-600 leading-relaxed">
                        <span className={`font-semibold ${color}`}>{r.id}.</span> {r.label}
                      </p>
                    )
                  })}
              </div>
            </div>
          )}
          {/* 中国经营风险矩阵：紧跟第三个分类之后 */}
          {i === 2 && (
            <div className="bg-white rounded-xl border border-pdd-border p-5">
              <h2 className="text-base font-semibold text-pdd-navy mb-1">中国经营风险矩阵</h2>
              <p className="text-xs text-pdd-muted mb-3">
                基于 2018 年 IPO 至 2025 年中国监管环境、中美关系演变及实际合规情况评估 · 横轴为发生概率 · 纵轴为影响程度
              </p>
              <div className="h-[420px]">
                <ChinaRiskMatrixChart />
              </div>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1">
                {[...chinaRiskMatrix]
                  .sort((a, b) => b.probability * b.impact - a.probability * a.impact)
                  .map((r) => {
                    const score = r.probability * r.impact
                    const color = score >= 16 ? 'text-red-600' : score >= 9 ? 'text-orange-600' : score >= 4 ? 'text-amber-600' : 'text-green-600'
                    return (
                      <p key={r.id} className="text-xs text-slate-600 leading-relaxed">
                        <span className={`font-semibold ${color}`}>{r.id}.</span> {r.label}
                      </p>
                    )
                  })}
              </div>
            </div>
          )}
        </React.Fragment>
      ))}

    </div>
  )
}

function RiskCategorySection({ category, index }: { category: RiskCategory; index: number }) {
  const [expandedAll, setExpandedAll] = useState(false)
  const [collapseKey, setCollapseKey] = useState(0)
  const categoryColors = ['#d94f4f', '#e8651a', '#e8b84b', '#2e8b57']

  const handleToggle = () => {
    if (expandedAll) {
      // 收起时递增 key，强制子项重新挂载（重置 localOpen）
      setCollapseKey(k => k + 1)
    }
    setExpandedAll(!expandedAll)
  }

  return (
    <div className="bg-white rounded-xl border border-pdd-border p-5">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-pdd-navy flex items-center gap-2">
          <span
            className="w-3 h-3 rounded-sm"
            style={{ backgroundColor: categoryColors[index] }}
          />
          {category.category}
          <span className={clsx(
            'text-[10px] px-2 py-0.5 rounded-full border font-medium ml-1',
            levelColor[category.level]
          )}>
            {levelLabel[category.level]}
          </span>
        </h2>
        <button
          onClick={handleToggle}
          className="text-xs text-pdd-accent hover:underline"
        >
          {expandedAll ? '全部收起' : '全部展开'}
        </button>
      </div>
      <p className="text-xs text-pdd-muted mb-4">
        {category.categoryEn} · {category.items.length} 项 · p.{category.startPage}+
      </p>

      <div className="space-y-1">
        {category.items.map((item, j) => {
          const matrixItem = category.category === '业务与行业风险'
            ? businessRiskMatrix[j]
            : category.category === '中国经营风险'
              ? chinaRiskMatrix[j]
              : undefined
          return (
            <RiskAccordionItem
              key={`${collapseKey}-${j}`}
              item={item}
              index={j + 1}
              level={category.level}
              forceOpen={expandedAll}
              retrospective={matrixItem?.reason}
            />
          )
        })}
      </div>
    </div>
  )
}

function RiskAccordionItem({ item, index, level, forceOpen, retrospective }: {
  item: RiskItem; index: number; level: string; forceOpen: boolean; retrospective?: string
}) {
  const [localOpen, setLocalOpen] = useState(false)
  const isOpen = forceOpen || localOpen

  return (
    <div className={clsx(
      'border rounded-lg overflow-hidden',
      item.isKey ? 'border-l-[3px] ' + levelBorder[level] + ' border-pdd-border/50' : 'border-pdd-border/50'
    )}>
      <button
        onClick={() => setLocalOpen(!localOpen)}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="flex-shrink-0 text-xs text-pdd-muted w-5 text-right">{index}.</span>
        <p className="flex-1 text-sm text-slate-600">{item.zh}</p>
        {item.isKey && (
          <span className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-red-50 text-red-500 border border-red-200">
            关键
          </span>
        )}
        <ChevronDown
          size={14}
          className={clsx(
            'text-pdd-muted transition-transform flex-shrink-0',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      {isOpen && (
        <div className="px-3 pb-3 pt-0 ml-8 border-t border-pdd-border/30">
          {item.summary && (
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.summary}</p>
          )}
          <p className="text-sm text-slate-500 italic mt-2 leading-relaxed">"{item.en}"</p>
          <p className="text-[10px] text-pdd-muted mt-1.5">— Prospectus, p.{item.page}</p>
          {retrospective && (
            <div className="mt-3 px-3 py-2 bg-blue-50/60 border border-blue-100 rounded-md">
              <p className="text-sm text-blue-800">
                <span className="font-semibold">2025 回看：</span>{retrospective}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
