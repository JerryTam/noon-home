'use client'

import { useState } from 'react'
import { X, QrCode, Phone, Mail, Headphones } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from './LanguageProvider'

export default function CustomerService() {
  const [isOpen, setIsOpen] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const { t } = useLanguage()



  return (
    <>
      {/* Main Customer Service Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50 lg:bottom-8 lg:right-24"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
      >
        <div className="relative">
          {/* Pulse Ring */}
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/20"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.6, 0, 0.6]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Main Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-16 h-16 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {isOpen ? (
                <X className="w-7 h-7 text-white" />
              ) : (
                <Headphones className="w-7 h-7 text-white" />
              )}
            </motion.div>

            {/* Online Badge */}
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>
        </div>

        {/* Service Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-primary-dark p-5">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Headphones className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">{t.customerService.title}</h3>
                    <p className="text-white/80 text-sm">{t.customerService.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                {/* QR Code Button */}
                <button
                  onClick={() => setShowQRCode(true)}
                  className="w-full flex items-center space-x-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-200 group border border-gray-100 hover:border-primary/20"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <QrCode className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-900">{t.customerService.wechat.title}</div>
                    <div className="text-sm text-gray-500">{t.customerService.wechat.description}</div>
                  </div>
                  <div className="text-primary font-medium text-sm">
                    {t.customerService.wechat.recommended}
                  </div>
                </button>

                {/* Phone */}
                <a
                  href={`tel:${t.customerService.phone.number}`}
                  className="w-full flex items-center space-x-4 p-4 rounded-xl hover:bg-green-50 transition-all duration-200 group border border-gray-100 hover:border-green-200"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-900">{t.customerService.phone.title}</div>
                    <div className="text-sm text-gray-500">{t.customerService.phone.number}</div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${t.customerService.email.address}`}
                  className="w-full flex items-center space-x-4 p-4 rounded-xl hover:bg-blue-50 transition-all duration-200 group border border-gray-100 hover:border-blue-200"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-900">{t.customerService.email.title}</div>
                    <div className="text-sm text-gray-500">{t.customerService.email.address}</div>
                  </div>
                </a>

                {/* Working Hours */}
                <div className="pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-2 rounded-full text-sm font-medium">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>{t.customerService.online}</span>
                    </div>
                    <div className="text-sm text-gray-500 mt-2">
                      {t.customerService.workingHours}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* QR Code Modal */}
        <AnimatePresence>
          {showQRCode && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
              onClick={() => setShowQRCode(false)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <QrCode className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {t.customerService.qrCodeModal.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {t.customerService.qrCodeModal.description}
                </p>

                {/* QR Code */}
                <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                  <img
                    src="/qrcode.jpg"
                    alt="客服微信二维码"
                    className="w-80 h-100 mx-auto object-cover rounded-lg"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>{t.customerService.qrCodeModal.onlineStatus}</span>
                  </div>

                  <button
                    onClick={() => setShowQRCode(false)}
                    className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02]"
                  >
                    {t.customerService.qrCodeModal.close}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
} 