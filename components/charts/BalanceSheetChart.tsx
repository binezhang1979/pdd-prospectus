'use client'

import ReactECharts from 'echarts-for-react'
import { balanceSheetDetailed } from '@/data/pdd'

const COLORS = {
  '现金及等价物':   '#e8b84b',
  '受限现金':       '#1a3a5c',
  '短期投资':       '#2e8b57',
  '无形资产':       '#2563eb',
  '其他资产':       '#8a97a8',
} as const

function computePieData(idx: number) {
  const bs = balanceSheetDetailed
  const total = bs.totalAssets[idx]
  const other = total
    - bs.cashAndEquivalents[idx]
    - bs.restrictedCash[idx]
    - bs.shortTermInvestments[idx]
    - bs.intangibleAsset[idx]

  const items = [
    { name: '现金及等价物', value: Math.round(bs.cashAndEquivalents[idx] / 1000 * 10) / 10 },
    { name: '受限现金',     value: Math.round(bs.restrictedCash[idx] / 1000 * 10) / 10 },
    { name: '短期投资',     value: Math.round(bs.shortTermInvestments[idx] / 1000 * 10) / 10 },
    { name: '无形资产',     value: Math.round(bs.intangibleAsset[idx] / 1000 * 10) / 10 },
    { name: '其他资产',     value: Math.round(other / 1000 * 10) / 10 },
  ]
  return items.filter(d => d.value > 0)
}

function buildOption(data: ReturnType<typeof computePieData>, period: string) {
  const total = data.reduce((s, d) => s + d.value, 0)
  return {
    tooltip: {
      trigger: 'item',
      formatter: (p: any) => `${p.name}<br/>¥${p.value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M<br/>${p.percent}%`,
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 12 },
    },
    legend: {
      orient: 'vertical' as const,
      right: 0,
      top: 'middle',
      textStyle: { color: '#1a2535', fontSize: 11 },
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      formatter: (name: string) => {
        const item = data.find(d => d.name === name)
        const pct = item ? ((item.value / total) * 100).toFixed(1) : '0'
        const valStr = item ? item.value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : '0'
        return `${name}  ¥${valStr}M  ${pct}%`
      },
    },
    graphic: [{
      type: 'text',
      left: '26%',
      top: 8,
      style: {
        text: period,
        fontSize: 13,
        fontWeight: 'bold',
        fill: '#0f1a2e',
        textAlign: 'center',
      },
    }],
    series: [{
      type: 'pie',
      radius: ['45%', '70%'],
      center: ['28%', '52%'],
      data: data.map(d => ({
        name: d.name,
        value: d.value,
        itemStyle: { color: COLORS[d.name as keyof typeof COLORS] },
      })),
      label: { show: false },
      emphasis: {
        itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.1)' },
      },
    }],
  }
}

export default function BalanceSheetChart() {
  const data2017 = computePieData(1)
  const data2018Q1 = computePieData(2)
  const total2017 = data2017.reduce((s, d) => s + d.value, 0).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const total2018 = data2018Q1.reduce((s, d) => s + d.value, 0).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

  return (
    <div className="grid grid-cols-2 gap-6">
      <div>
        <div className="h-56">
          <ReactECharts option={buildOption(data2017, '2017.12')} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="text-center -mt-2">
          <span className="text-lg font-bold text-pdd-navy">¥{total2017}M</span>
          <span className="text-xs text-pdd-muted ml-1.5">总资产</span>
        </div>
      </div>
      <div>
        <div className="h-56">
          <ReactECharts option={buildOption(data2018Q1, '2018.03')} style={{ height: '100%', width: '100%' }} />
        </div>
        <div className="text-center -mt-2">
          <span className="text-lg font-bold text-pdd-navy">¥{total2018}M</span>
          <span className="text-xs text-pdd-muted ml-1.5">总资产</span>
        </div>
      </div>
    </div>
  )
}
