import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">智</span>
              </div>
              <span className="text-xl font-bold">智耕科技</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              专注于跨境电商解决方案，为商家提供高效的选品工具和上架服务，助力业务增长。
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail size={16} />
                <span>contact@zhigeng.tech</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone size={16} />
                <span>+86 400-123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin size={16} />
                <span>深圳市南山区科技园</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">产品服务</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/" className="hover:text-primary transition-colors">选品中心</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">1688 采集</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">亚马逊采集</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Noon 上架</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">FBP 优化</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">支持中心</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/marketplace" className="hover:text-primary transition-colors">插件市场</Link></li>
              <li><Link href="/tutorials" className="hover:text-primary transition-colors">使用教程</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">关于我们</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">常见问题</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">联系客服</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">意见反馈</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 智耕科技. 保留所有权利.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/" className="text-gray-400 hover:text-primary text-sm transition-colors">
                隐私政策
              </Link>
              <Link href="/" className="text-gray-400 hover:text-primary text-sm transition-colors">
                服务条款
              </Link>
              <Link href="/" className="text-gray-400 hover:text-primary text-sm transition-colors">
                Cookie 政策
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 