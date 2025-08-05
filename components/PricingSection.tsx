'use client'

import { motion } from 'framer-motion'
import { Check, Star, Zap } from 'lucide-react'
import { useState } from 'react'

const pricingPlans = [
  {
    name: '月度方案',
    price: '600',
    period: '月',
    description: '一个店铺',
    features: [
      'Noon产品采集和上架',
      '基础数据分析',
      '客服支持',
      '常规更新维护'
    ],
    popular: false,
    icon: Zap
  },
  {
    name: '季度方案',
    price: '1,200',
    originalPrice: '1,800',
    period: '季度',
    description: '一个店铺',
    features: [
      '产品采集和上架',
      '高级数据分析',
      '优先客服支持',
      '选品指导',
      '市场趋势报告',
      '链接数量300个'
    ],
    popular: false,
    icon: Star
  },
  {
    name: '年度方案',
    price: '2,800',
    originalPrice: '3,600',
    period: '年',
    description: '运营指导，可绑定两个店铺',
    features: [
      '可绑定两个店铺',
      '全方位运营指导',
      '专属客户经理',
      '1688采集上架',
      '亚马逊采集上架',
      'Noon站内采集',
      'N码跟卖',
      'FBP时长修改',
      '商品内容AI翻译',
      '图片自动翻译',
      '销量统计',
      '不限制链接数量'
    ],
    popular: true,
    icon: Star
  }
]

export default function PricingSection() {
  const [showQRCode, setShowQRCode] = useState(false)

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            选择适合您的
            <span className="gradient-text"> 定价方案</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            根据您的业务需求选择最合适的方案，助力您的跨境电商业务快速发展
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${plan.popular ? 'ring-2 ring-primary transform scale-105' : ''
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-primary-light text-white px-6 py-2 rounded-full text-sm font-semibold">
                    最受欢迎
                  </span>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <plan.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-secondary mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>

                  <div className="mb-6">
                    <span className="line-through text-gray-400 text-lg mr-2">{`${plan.originalPrice ? `¥${plan.originalPrice}` : ''}`}</span>
                    <span className="text-4xl font-bold text-secondary">¥{plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

              
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            需要定制化方案？
          </p>
          <div className="relative inline-block">
            <button 
              className="btn-secondary"
              onMouseEnter={() => setShowQRCode(true)}
              onMouseLeave={() => setShowQRCode(false)}
            >
              联系客服
            </button>
            
            {/* QR Code Popup */}
            {showQRCode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 z-50"
              >
                <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 min-w-[200px]">
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                    <div className="w-3 h-3 bg-white border-r border-b border-gray-200 transform rotate-45"></div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-3">扫码添加客服微信</p>
                    
                    {/* QR Code Placeholder - Replace with actual QR code */}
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
        </motion.div>
      </div>
    </section>
  )
} 