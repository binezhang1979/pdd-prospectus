'use client'

import ReactECharts from 'echarts-for-react'
import { incomeStatement } from '@/data/pdd'

export default function IncomeChart() {
  const periods = incomeStatement.map(d => d.period)
  const summary = [
    { label: '营业收入', values: incomeStatement.map(d => d.revenue) },
    { label: '毛利润', values: incomeStatement.map(d => d.grossProfit) },
    { label: '净利润', values: incomeStatement.map(d => d.netLoss) },
  ]
  const colors = ['#1a3a5c', '#e8b84b', '#d94f4f']

  const series = summary.map((row, i) => ({
    name: row.label,
    type: 'bar' as const,
    data: i === 2
      ? row.values.map(v => ({
          value: v,
          itemStyle: { color: v < 0 ? '#d94f4f' : '#2e8b57' },
          label: { color: v < 0 ? '#d94f4f' : '#2e8b57' },
        }))
      : row.values,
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
          html += `${p.marker}${p.seriesName}：<b>¥${Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 1 })}M</b>${v < 0 ? ' (亏损)' : ''}<br/>`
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
