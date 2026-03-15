'use client'

import ReactECharts from 'echarts-for-react'
import { cashFlowData } from '@/data/pdd'

export default function CashFlowChart() {
  const periods = cashFlowData.map(d => d.period)
  const summary = [
    { label: '经营活动现金流', values: cashFlowData.map(d => d.operating) },
    { label: '投资活动现金流', values: cashFlowData.map(d => d.investing) },
    { label: '筹资活动现金流', values: cashFlowData.map(d => d.financing) },
  ]
  const colors = ['#2e8b57', '#1a3a5c', '#e8b84b']

  const series = summary.map((row, i) => ({
    name: row.label,
    type: 'bar' as const,
    data: row.values,
    itemStyle: {
      color: colors[i],
      borderRadius: [3, 3, 0, 0],
    },
    barMaxWidth: 36,
    label: {
      show: true,
      position: 'outside' as const,
      formatter: (p: any) => {
        const v = p.value as number
        return `¥${v.toLocaleString('en-US', { maximumFractionDigits: 1 })}M`
      },
      fontSize: 12,
      fontWeight: 500,
      color: colors[i],
    },
  }))

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const period = params[0].axisValue
        let html = `<b>${period}</b><br/>`
        params.forEach((p: any) => {
          const v = p.value as number
          html += `${p.marker}${p.seriesName}：<b>¥${v.toLocaleString('en-US', { maximumFractionDigits: 1 })}M</b><br/>`
        })
        return html
      },
      backgroundColor: '#0f1a2e',
      borderColor: '#1a3a5c',
      textStyle: { color: '#fff', fontSize: 11 },
    },
    legend: {
      data: summary.map(r => r.label),
      orient: 'vertical' as const,
      right: 0,
      top: 'middle',
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 14,
      textStyle: { fontSize: 12, color: '#1a2535' },
    },
    grid: { left: 55, right: 160, top: 40, bottom: 45 },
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
        formatter: (v: number) => `¥${v.toLocaleString('en-US')}M`,
      },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series,
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
