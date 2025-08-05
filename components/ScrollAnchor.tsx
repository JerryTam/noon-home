'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from './LanguageProvider'

export default function ScrollAnchor() {
  const [activeSection, setActiveSection] = useState<string>('')
  const { t } = useLanguage()

  const sections = [
    { id: 'hero', name: 'hero', label: t.scrollAnchor.home },
    { id: 'product', name: 'product', label: t.scrollAnchor.product },
    { id: 'features', name: 'features', label: t.scrollAnchor.features },
    // { id: 'cta', name: 'cta', label: t.scrollAnchor.cta },
  ]

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -20% 0px',
      threshold: 0.3
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // 观察所有section
    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [sections])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerOffset = 80 // 导航栏高度
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const activeIndex = sections.findIndex(s => s.id === activeSection)
  const progressPercent = activeIndex >= 0 ? (activeIndex / Math.max(sections.length - 1, 1)) * 100 : 0

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className="relative">
        {/* Progress Line Background */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2 -z-10" 
             style={{ height: `${(sections.length - 1) * 2.5}rem` }}>
          {/* Progress Line Active */}
          <motion.div
            className="w-full bg-primary"
            style={{ height: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

        {/* Dots */}
        <div className="flex flex-col" style={{ gap: '2.5rem' }}>
          {sections.map((section, index) => {
            const isActive = activeSection === section.id
            
            return (
              <div key={section.id} className="relative group flex items-center">
                {/* Tooltip */}
                <div className="absolute right-8 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50">
                  <div className="bg-secondary text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shadow-lg">
                    {section.label}
                    {/* Arrow */}
                    <div className="absolute left-full top-1/2 transform -translate-y-1/2">
                      <div className="w-0 h-0 border-l-4 border-l-secondary border-t-2 border-b-2 border-t-transparent border-b-transparent"></div>
                    </div>
                  </div>
                </div>

                {/* Section number */}
                {/* <div className={`absolute -left-10 top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-primary text-white shadow-lg scale-110'
                    : 'bg-gray-100 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary'
                }`}>
                  {index + 1}
                </div> */}

                {/* Main Dot */}
                <button
                  onClick={() => scrollToSection(section.id)}
                  className={`relative w-4 h-4 rounded-full border-2 transition-all duration-300 hover:scale-125 z-10 ${
                    isActive
                      ? 'bg-primary border-primary shadow-lg shadow-primary/30 scale-110'
                      : 'bg-white border-gray-300 hover:border-primary hover:bg-primary/10'
                  }`}
                  aria-label={`跳转到${section.label}`}
                >
                  {/* Active pulse effect */}
                  {isActive && (
                    <motion.div
                      className="absolute -inset-2 rounded-full border border-primary/40"
                      initial={{ scale: 0.8, opacity: 0.8 }}
                      animate={{ scale: 2, opacity: 0 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
} 