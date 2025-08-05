import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { LanguageProvider } from '@/components/LanguageProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '智耕科技 - Noon 电商选品中心与上架工具',
  description: '专业的跨境电商解决方案，提供 1688、亚马逊、Noon 等平台的采集上架工具和选品中心服务',
  keywords: '智耕科技, Noon, 电商, 选品, 上架工具, 跨境电商, 1688, 亚马逊',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <LanguageProvider>
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
} 