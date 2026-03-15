'use client'

import ReactECharts from 'echarts-for-react'
import { fundingRounds } from '@/data/pdd'

function fmtK(n: number) {
  return '¥' + n.toLocaleString() + 'K'
}

export default function FundingChart() {
  // Group by series letter
  const groups: Record<string, { shares: number; amountRMB: number; rounds: string[] }> = {}
  for (const r of fundingRounds) {
    const letter = r.round.replace(/Series /, '').replace(/\d/, '')
    if (!groups[letter]) groups[letter] = { shares: 0, amountRMB: 0, rounds: [] }
    groups[letter].shares += r.shares
    groups[letter].amountRMB += r.amountRMB
    groups[letter].rounds.push(r.round)
  }

  const labels = Object.keys(groups)
  const amounts = labels.map(k => groups[k].amountRMB)
  const colors = ['#e8b84b', '#e8b84b', '#e8651a', '#e8651a', '#d94f4f']

  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: (params: any) => {
        const p = params[0]
        const g = groups[labels[p.dataIndex]]
        return `${g.rounds.join(' + ')}<br/>融资额: ${fmtK(p.value)}<br/>股份: ${(g.shares / 1e6).toFixed(1)}M`
      },
    },
    grid: {
      left: 80,
      right: 20,
      top: 20,
      bottom: 30,
    },
    xAxis: {
      type: 'category',
      data: labels.map(l => `${l} 轮`),
      axisLabel: { fontSize: 12, color: '#475569', fontWeight: 'bold' },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      name: 'RMB (千元)',
      nameTextStyle: { fontSize: 10, color: '#8a97a8' },
      axisLabel: {
        fontSize: 11,
        color: '#8a97a8',
        formatter: (v: number) => v.toLocaleString(),
      },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
    },
    series: [
      {
        type: 'bar',
        data: amounts.map((v, i) => ({
          value: v,
          itemStyle: { color: colors[i] || '#e8651a', borderRadius: [4, 4, 0, 0] },
        })),
        barWidth: 40,
        label: {
          show: true,
          position: 'top',
          formatter: (p: any) => fmtK(p.value),
          fontSize: 11,
          color: '#475569',
        },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
