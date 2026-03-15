'use client'

import ReactECharts from 'echarts-for-react'
import { riskFactors } from '@/data/pdd'

const colors = ['#d94f4f', '#e8651a', '#e8b84b', '#2e8b57']

export default function RiskDistributionChart() {
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} 项 ({d}%)',
    },
    legend: {
      bottom: 0,
      textStyle: { fontSize: 11, color: '#8a97a8' },
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '42%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: true,
          formatter: '{c} 项',
          fontSize: 12,
          color: '#475569',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
          },
        },
        data: riskFactors.map((rf, i) => ({
          value: rf.items.length,
          name: rf.category,
          itemStyle: { color: colors[i] },
        })),
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
