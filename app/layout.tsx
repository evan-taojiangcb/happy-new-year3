import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '许愿墙',
  description: '新年许愿墙'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
