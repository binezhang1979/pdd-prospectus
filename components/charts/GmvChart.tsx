'use client'

import ReactECharts from 'echarts-for-react'
import { gmvData } from '@/data/pdd'

export default function GmvChart() {
  const periods = gmvData.map(d => d.period)
  const values = gmvData.map(d => d.gmv)

  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: (params: any[]) => {
        const p = params[0]
        return `<b>${p.axisValue}</b><br/>${p.marker}${p.seriesName}：<b>¥${p.value}B</b>`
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
        formatter: (v: number) => `¥${v}B`,
      },
      splitLine: { lineStyle: { color: '#f1f5f9' } },
    },
    series: [
      {
        name: 'GMV',
        type: 'line',
        data: values,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { width: 3, color: '#1a3a5c' },
        itemStyle: { color: '#1a3a5c' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(26,58,92,0.2)' },
              { offset: 1, color: 'rgba(26,58,92,0.02)' },
            ],
          },
        },
        label: {
          show: true,
          position: 'top' as const,
          formatter: (p: any) => `¥${p.value}B`,
          fontSize: 11,
          fontWeight: 500,
          color: '#1a3a5c',
        },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
