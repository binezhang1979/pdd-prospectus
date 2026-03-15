# CLAUDE.md

## Commands

```bash
npm install     # 安装依赖
npm run dev     # 启动开发服务器 (http://localhost:3000)
npm run build   # 生产构建
```

## Architecture

**Next.js 16 App Router** + **Tailwind CSS v4** 项目，左侧固定侧边栏布局。

### Data flow

所有招股书数据集中在 `data/pdd.ts`，页面和图表组件直接导入，无 API 层。

### ECharts rendering

图表组件在 `components/charts/` 中，使用 `echarts-for-react`。因 ECharts 需要浏览器 API，所有图表用 `dynamic(..., { ssr: false })` 加载，组件标记 `'use client'`。

### Styling

Tailwind CSS v4，自定义 `pdd` 色板定义在 `app/globals.css` 的 `@theme inline` 中，与 berkshire-2025 项目保持一致的配色风格：
- `pdd-navy` (`#0f1a2e`) — 侧边栏背景、标题文字（对应 berk-navy）
- `pdd-blue` (`#1a3a5c`) — 辅助深色（对应 berk-blue）
- `pdd-accent` (`#e8651a`) — 主色调橙色，激活导航项（对应 berk-accent 的金色）
- `pdd-gold` (`#e8b84b`) — 金色点缀（同 berk-gold）
- `pdd-light` (`#f4f6f9`) — 页面背景（同 berk-light）
- `pdd-muted` (`#8a97a8`) — 次要文字，仅用于辅助标注（同 berk-muted）
- `pdd-border` (`#e2e8f0`) — 卡片边框（同 berk-border）

正文内容文字使用 `text-slate-600`。

Cards 样式：`bg-white rounded-xl border border-pdd-border p-5`

### Route structure

| Route | Page |
|---|---|
| `/` | 概览仪表盘 |
| `/business` | 业务模式 |
| `/strengths` | 竞争优势 |
| `/financials` | 财务数据 |
| `/growth` | 增长指标 |
| `/shareholders` | 股权结构 |
| `/risks` | 风险因素 |
| `/ipo` | IPO 详情 |
| `/prospectus` | 招股书原文 |

### Adding a new chart

1. 在 `data/pdd.ts` 添加数据
2. 创建 `components/charts/YourChart.tsx` — 标记 `'use client'`，从 `@/data/pdd` 导入数据
3. 页面中用 `dynamic(() => import('@/components/charts/YourChart'), { ssr: false })` 导入
