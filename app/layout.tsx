import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'

export const metadata: Metadata = {
  title: 'PDD Holdings 招股书分析',
  description: 'PDD Holdings IPO 招股书数据可视化仪表盘',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="flex min-h-screen bg-pdd-light">
        <Sidebar />
        <main className="flex-1 ml-64 min-h-screen overflow-y-auto">
          {children}
        </main>
      </body>
    </html>
  )
}
