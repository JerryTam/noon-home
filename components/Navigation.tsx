'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.noonEntry, href: '/noon-entry' },
    // { name: t.nav.marketplace, href: '/marketplace' },
    // { name: t.nav.tutorials, href: '/tutorials' },
    { name: t.nav.about, href: '/about' },
  ]

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">智</span>
            </div>
            <span className="text-xl font-bold text-secondary">智耕科技</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {item.name}
                {/* Active indicator line */}
                {isActive(item.href) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30
                    }}
                  />
                )}
              </Link>
            ))}
            
            {/* Language Switcher */}
            {/* <LanguageSwitcher 
              currentLanguage={language} 
              onLanguageChange={setLanguage} 
            /> */}
            
            <div className="relative">
              <button 
                className="btn-primary"
                onMouseEnter={() => setShowQRCode(true)}
                onMouseLeave={() => setShowQRCode(false)}
              >
                {t.nav.experience}
              </button>
              
              {/* QR Code Popup */}
              {showQRCode && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 z-50"
                >
                  <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 min-w-[200px]">
                    {/* Arrow */}
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-3 h-3 bg-white border-l border-t border-gray-200 transform rotate-45"></div>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-600 mb-3">扫码体验产品</p>
                      
                      {/* QR Code Placeholder */}
                      <div className="w-32 h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                        <div className="w-24 h-24 bg-gradient-to-br from-gray-300 to-gray-400 rounded-md flex items-center justify-center">
                          <div className="grid grid-cols-8 gap-0.5">
                            {[...Array(64)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-1 h-1 ${Math.random() > 0.5 ? 'bg-gray-800' : 'bg-white'} rounded-sm`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-xs text-gray-500">
                        微信号: noonease
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-secondary hover:text-primary transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block px-4 py-2 font-medium transition-colors duration-200 relative ${
                      isActive(item.href)
                        ? 'text-primary bg-primary/5 border-r-2 border-primary'
                        : 'text-secondary hover:text-primary hover:bg-gray-50'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Language Switcher */}
                <div className="px-4 py-2">
                  <LanguageSwitcher 
                    currentLanguage={language} 
                    onLanguageChange={setLanguage} 
                  />
                </div>
                
                <div className="px-4 pt-2">
                  <div className="relative">
                    <button 
                      className="btn-primary w-full"
                      onTouchStart={() => setShowQRCode(true)}
                      onTouchEnd={() => setTimeout(() => setShowQRCode(false), 3000)}
                    >
                      {t.nav.experience}
                    </button>
                    
                    {/* Mobile QR Code Popup */}
                    {showQRCode && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50"
                      >
                        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 min-w-[200px]">
                          <div className="text-center">
                            <p className="text-sm text-gray-600 mb-3">扫码体验产品</p>
                            
                            {/* QR Code Placeholder */}
                            <div className="w-32 h-32 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                              <div className="w-24 h-24 bg-gradient-to-br from-gray-300 to-gray-400 rounded-md flex items-center justify-center">
                                <div className="grid grid-cols-8 gap-0.5">
                                  {[...Array(64)].map((_, i) => (
                                    <div
                                      key={i}
                                      className={`w-1 h-1 ${Math.random() > 0.5 ? 'bg-gray-800' : 'bg-white'} rounded-sm`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                            
                            <p className="text-xs text-gray-500">
                              微信号: noonease
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
} 