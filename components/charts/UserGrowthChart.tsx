'use client'

import ReactECharts from 'echarts-for-react'
import { userGrowth } from '@/data/pdd'

export default function UserGrowthChart() {
  const periods = userGrowth.map(d => d.period)
  const values = userGrowth.map(d => d.activeBuyers)

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const p = params[0]
        return `<b>${p.axisValue}</b><br/>${p.marker}${p.seriesName}：<b>${p.value} 百万</b>`
      },
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 11 },
    },
    grid: { left: 55, right: 30, top: 40, bottom: 45 },
    xAxis: {
      type: 'category',
      data: periods,
      axisLabel: { color: '#475569', fontSize: 12, margin: 12 },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#8a97a8',
        fontSize: 11,
        formatter: (v: number) => `${v}M`,
      },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: '活跃买家',
        type: 'bar',
        data: values,
        itemStyle: {
          color: '#e8651a',
          borderRadius: [3, 3, 0, 0],
        },
        barMaxWidth: 36,
        label: {
          show: true,
          position: 'outside' as const,
          formatter: (p: any) => `${p.value}M`,
          fontSize: 12,
          fontWeight: 500,
          color: '#e8651a',
        },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
