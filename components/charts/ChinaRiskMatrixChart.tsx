'use client'

import ReactECharts from 'echarts-for-react'
import { chinaRiskMatrix } from '@/data/pdd'

function getRiskColor(p: number, i: number) {
  const score = p * i
  if (score >= 16) return '#d94f4f'
  if (score >= 9) return '#e8651a'
  if (score >= 4) return '#e8b84b'
  return '#2e8b57'
}

export default function ChinaRiskMatrixChart() {
  const positionMap = new Map<string, number>()
  const scatterData = chinaRiskMatrix.map((r) => {
    const key = `${r.probability}-${r.impact}`
    const count = positionMap.get(key) || 0
    positionMap.set(key, count + 1)
    const angle = count * (Math.PI / 3)
    const radius = count === 0 ? 0 : 0.18 + Math.floor(count / 6) * 0.1
    const offsetX = Math.cos(angle) * radius
    const offsetY = Math.sin(angle) * radius
    return {
      value: [r.probability + offsetX, r.impact + offsetY],
      id: r.id,
      label: r.label,
      reason: r.reason,
      rawP: r.probability,
      rawI: r.impact,
      itemStyle: { color: getRiskColor(r.probability, r.impact) },
    }
  })

  const option = {
    tooltip: {
      trigger: 'item' as const,
      formatter: (params: { data: typeof scatterData[0] }) => {
        const d = params.data
        const score = d.rawP * d.rawI
        const level = score >= 16 ? '高' : score >= 9 ? '中高' : score >= 4 ? '中' : '低'
        return `<div style="max-width:280px">
          <b>${d.id}. ${d.label}</b><br/>
          概率: ${'★'.repeat(d.rawP)}${'☆'.repeat(5 - d.rawP)}<br/>
          影响: ${'★'.repeat(d.rawI)}${'☆'.repeat(5 - d.rawI)}<br/>
          风险等级: ${level} (${score}分)<br/>
          <span style="color:#888;font-size:11px">${d.reason}</span>
        </div>`
      },
    },
    grid: {
      left: 70,
      right: 50,
      top: 40,
      bottom: 55,
    },
    xAxis: {
      name: '发生概率',
      nameLocation: 'end' as const,
      nameGap: 5,
      nameTextStyle: { fontSize: 12, color: '#0f1a2e', fontWeight: 'bold' as const, padding: [8, 0, 0, 0] },
      type: 'value' as const,
      min: 0,
      max: 6,
      interval: 1,
      axisLabel: {
        formatter: (v: number) => {
          const labels: Record<number, string> = { 1: '极低', 2: '低', 3: '中', 4: '高', 5: '极高' }
          return labels[v] || ''
        },
        fontSize: 12,
        color: '#475569',
      },
      splitLine: { show: true, lineStyle: { color: '#f0f0f0' } },
      axisLine: { lineStyle: { color: '#cbd5e1' } },
      axisTick: { show: false },
    },
    yAxis: {
      name: '影响程度',
      nameLocation: 'end' as const,
      nameGap: 10,
      nameTextStyle: { fontSize: 12, color: '#0f1a2e', fontWeight: 'bold' as const },
      type: 'value' as const,
      min: 0,
      max: 6,
      interval: 1,
      axisLabel: {
        formatter: (v: number) => {
          const labels: Record<number, string> = { 1: '极低', 2: '低', 3: '中', 4: '高', 5: '极高' }
          return labels[v] || ''
        },
        fontSize: 12,
        color: '#475569',
      },
      splitLine: { show: true, lineStyle: { color: '#f0f0f0' } },
      axisLine: { lineStyle: { color: '#cbd5e1' } },
      axisTick: { show: false },
    },
    visualMap: { show: false },
    graphic: [
      {
        type: 'rect' as const,
        shape: { x: 0, y: 0, width: 1, height: 1 },
        left: '62%', top: '5%', right: '3%', bottom: '60%',
        style: { fill: 'rgba(217,79,79,0.06)' },
        z: -1,
      },
      {
        type: 'rect' as const,
        shape: { x: 0, y: 0, width: 1, height: 1 },
        left: '8%', top: '60%', right: '62%', bottom: '10%',
        style: { fill: 'rgba(46,139,87,0.06)' },
        z: -1,
      },
    ],
    series: [
      {
        type: 'scatter',
        symbolSize: 28,
        data: scatterData,
        label: {
          show: true,
          position: 'inside' as const,
          formatter: (params: { data: typeof scatterData[0] }) => params.data.id.toString(),
          fontSize: 11,
          fontWeight: 'bold' as const,
          color: '#fff',
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(0,0,0,0.3)',
          },
          scale: 1.4,
        },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
}
