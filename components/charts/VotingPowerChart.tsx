'use client'

import ReactECharts from 'echarts-for-react'
import { shareholderStructure } from '@/data/pdd'

export default function VotingPowerChart() {
  const names = shareholderStructure.map(s => s.name.replace(/ \(.*\)/, ''))
  const sharesPct = shareholderStructure.map(s => parseFloat(s.shares))
  const votingPct = shareholderStructure.map(s => parseFloat(s.votingPower))

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => {
        const name = params[0].name
        return `${name}<br/>${params[0].marker} 持股: ${params[0].value}%<br/>${params[1].marker} 投票权: ${params[1].value}%`
      },
    },
    legend: {
      bottom: 0,
      textStyle: { fontSize: 11, color: '#8a97a8' },
    },
    grid: {
      left: 80,
      right: 30,
      top: 20,
      bottom: 40,
    },
    xAxis: {
      type: 'value',
      max: 100,
      axisLabel: { formatter: '{value}%', fontSize: 11, color: '#8a97a8' },
      splitLine: { lineStyle: { color: '#e2e8f0' } },
    },
    yAxis: {
      type: 'category',
      data: names.reverse(),
      axisLabel: { fontSize: 11, color: '#475569' },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        name: '持股比例',
        type: 'bar',
        data: [...sharesPct].reverse(),
        barWidth: 12,
        itemStyle: { color: '#e8651a', borderRadius: [0, 3, 3, 0] },
      },
      {
        name: '投票权',
        type: 'bar',
        data: [...votingPct].reverse(),
        barWidth: 12,
        itemStyle: { color: '#0f1a2e', borderRadius: [0, 3, 3, 0] },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
