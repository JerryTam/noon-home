'use client'

import { useLanguage } from '@/components/LanguageProvider'
import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  CheckCircle,
  Shield,
  FileText,
  Users,
  ArrowRight,
  Star
} from 'lucide-react'

export default function NoonEntryPage() {
  const { t } = useLanguage()
  const [showQRCode, setShowQRCode] = useState(false)

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pt-20 pb-16 overflow-visible">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl"></div>
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center text-secondary"
            {...fadeInUp}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.noonEntry.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-gray-700">
              {t.noonEntry.hero.subtitle}
            </p>
            <p className="text-lg mb-8 text-gray-600 max-w-3xl mx-auto">
              {t.noonEntry.hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* <button className="btn-primary">
                {t.noonEntry.hero.getStarted}
              </button> */}
              <div className="relative inline-block z-[100]">
                <button
                  className="btn-secondary"
                  onMouseEnter={() => setShowQRCode(true)}
                  onMouseLeave={() => setShowQRCode(false)}
                >
                  {t.noonEntry.hero.consultation}
                </button>

                {/* QR Code Popup */}
                {showQRCode && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 z-[9999]"
                  >
                    <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 min-w-[250px]">
                      {/* Arrow */}
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <div className="w-3 h-3 bg-white border-l border-t border-gray-200 transform rotate-45"></div>
                      </div>

                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-3">扫码免费咨询</p>

                        {/* QR Code */}
                        <div className="w-48 h-48 mx-auto mb-3">
                          <img
                            src="/qrcode.jpg"
                            alt="免费咨询二维码"
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>


                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              {t.noonEntry.services.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.noonEntry.services.subtitle}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* VAT Registration */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              {...fadeInUp}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {t.noonEntry.services.vat.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {t.noonEntry.services.vat.description}
              </p>
              <ul className="space-y-3">
                {t.noonEntry.services.vat.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Store Registration */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              {...fadeInUp}
              transition={{ delay: 0.1 }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {t.noonEntry.services.store.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {t.noonEntry.services.store.description}
              </p>
              <ul className="space-y-3">
                {t.noonEntry.services.store.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Operation Support */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              {...fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {t.noonEntry.services.support.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {t.noonEntry.services.support.description}
              </p>
              <ul className="space-y-3">
                {t.noonEntry.services.support.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              {t.noonEntry.requirements.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              {t.noonEntry.requirements.subtitle}
            </p>
            <p className="text-gray-600">
              {t.noonEntry.requirements.description}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {Object.entries(t.noonEntry.requirements.items).map(([key, item], index) => (
              <motion.div
                key={key}
                className="text-center"
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              {t.noonEntry.process.title}
            </h2>
            <p className="text-xl text-gray-600">
              {t.noonEntry.process.subtitle}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {t.noonEntry.process.steps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center relative"
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <div className="relative">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                    {step.step}
                  </div>
                  {index < t.noonEntry.process.steps.length - 1 && (
                    <ArrowRight className="hidden md:block absolute top-6 left-full transform -translate-y-1/2 translate-x-4 w-6 h-6 text-gray-300" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              {t.noonEntry.pricing.title}
            </h2>
            <p className="text-xl text-gray-600">
              {t.noonEntry.pricing.subtitle}
            </p>
          </motion.div>

          <motion.div
            className="max-w-lg mx-auto"
            {...fadeInUp}
          >
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-2 border-primary">
              {t.noonEntry.pricing.package.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium flex items-center space-x-2">
                    <Star className="w-4 h-4" />
                    <span>热门套餐</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-secondary mb-4">
                  {t.noonEntry.pricing.package.title}
                </h3>
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <span className="text-4xl font-bold text-primary">
                    {t.noonEntry.pricing.package.price}
                  </span>
                  <span className="text-lg text-gray-500 line-through">
                    {t.noonEntry.pricing.package.originalPrice}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {t.noonEntry.pricing.package.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* <button className="btn-primary w-full text-lg py-4">
                {t.noonEntry.hero.getStarted}
              </button> */}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              {t.noonEntry.faq.title}
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {t.noonEntry.faq.items.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg"
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-xl font-bold text-secondary mb-3">
                  {item.question}
                </h3>
                <p className="text-gray-600">
                  {item.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-100 to-amber-100 overflow-visible">
        <div className="container-custom">
          <motion.div
            className="text-center text-secondary"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              准备开始您的 Noon 入驻之旅？
            </h2>
            <p className="text-xl mb-8 text-gray-700">
              立即联系我们的专业团队，获得一对一入驻咨询服务
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                {t.noonEntry.hero.getStarted}
              </button>
              <div className="relative inline-block z-[100]">
                <button
                  className="btn-secondary"
                  onMouseEnter={() => setShowQRCode(true)}
                  onMouseLeave={() => setShowQRCode(false)}
                >
                  {t.noonEntry.hero.consultation}
                </button>

                {/* QR Code Popup */}
                {showQRCode && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -10 }}
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 z-[9999]"
                  >
                    <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 min-w-[250px]">
                      {/* Arrow */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                        <div className="w-3 h-3 bg-white border-r border-b border-gray-200 transform rotate-45"></div>
                      </div>

                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-3">扫码免费咨询</p>

                        {/* QR Code */}
                        <div className="w-48 h-48 mx-auto mb-3">
                          <img
                            src="/qrcode.jpg"
                            alt="免费咨询二维码"
                            className="w-full h-full object-cover rounded-lg"
                          />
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
          </motion.div>
        </div>
      </section>
    </div>
  )
} 