import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container-custom pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-primary-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">智</span>
              </div>
              <span className="text-xl font-bold">智耕科技</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md text-sm leading-relaxed">
              专注于跨境电商解决方案，为商家提供高效的选品工具和上架服务，助力业务增长。
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-3">联系我们</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Mail size={14} />
                <span>noonease@163.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Phone size={14} />
                <span>+86 199 2760 8972</span>
              </div>
              {/* <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <MapPin size={14} />
                <span>深圳市南山区科技园</span>
              </div> */}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-4 pb-0">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-1 md:space-y-0">
            <p className="text-gray-400 text-xs">
              © 2024 智耕科技. 保留所有权利.
            </p>
            <p className="text-gray-400 text-xs">
              <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
                粤ICP备2025405392号
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
} 