'use client'

import ReactECharts from 'echarts-for-react'
import { revenueData } from '@/data/pdd'

export default function RevenueChart() {
  const count = revenueData.length
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        return `${params.marker} ${params.name}: ¥${params.value.toFixed(1)}M (${params.percent}%)`
      },
    },
    series: revenueData.map((d, i) => {
      const cx = (100 / count) * (i + 0.5)
      const items = [
        ...(d.marketplace > 0 ? [{ value: d.marketplace, name: '在线营销服务', itemStyle: { color: '#e8651a' } }] : []),
        ...(d.merchandise > 0 ? [{ value: d.merchandise, name: '商品自营', itemStyle: { color: '#e8b84b' } }] : []),
      ]
      return {
        name: d.period,
        type: 'pie',
        radius: ['30%', '52%'],
        center: [`${cx - 8}%`, '42%'],
        label: {
          show: true,
          position: 'right',
          formatter: (p: any) => `${p.name}\n¥${p.value.toFixed(1)}M`,
          fontSize: 11,
          color: '#475569',
          lineHeight: 16,
        },
        labelLine: {
          length: 8,
          length2: 12,
        },
        emphasis: {
          scaleSize: 6,
        },
        data: items,
      }
    }),
    graphic: revenueData.map((d, i) => {
      const cx = (100 / count) * (i + 0.5) - 8
      return {
        type: 'text',
        left: `${cx}%`,
        top: '82%',
        z: 100,
        style: {
          text: d.period,
          fontSize: 13,
          fontWeight: 'bold',
          fill: '#0f1a2e',
          textAlign: 'center',
        },
      }
    }),
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
