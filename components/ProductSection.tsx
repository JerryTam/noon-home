'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ShoppingCart, TrendingUp, Zap, Target } from 'lucide-react'

export default function ProductSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.2 })

  const products = [
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "Noon 选品中心",
      description: "基于大数据分析的热销商品推荐，类目 Best Seller 实时更新",
      features: ["热销商品", "类目Best Seller排行榜", "新品列表"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "智能上架工具",
      description: "支持多平台一键采集上架，提升运营效率",
      features: ["1688 采集上架", "亚马逊采集上架", "Noon 站内采集", "N码跟卖", "FBP时长修改", "商品内容AI翻译", '图片自动翻译', '销量统计']
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.span
            variants={itemVariants}
            className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
          >
            🎯 核心产品
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-secondary mb-6"
          >
            Noon 电商解决方案
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            集选品分析、采集上架、运营优化于一体的专业跨境电商工具平台
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-primary-gradient rounded-2xl flex items-center justify-center text-white mr-4">
                  {product.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-2">{product.title}</h3>
                </div>
              </div>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                {product.description}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {product.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Features */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <motion.h3
                variants={itemVariants}
                className="text-2xl md:text-3xl font-bold mb-4"
              >
                专业功能升级
              </motion.h3>
              <motion.p
                variants={itemVariants}
                className="text-lg mb-6 opacity-90"
              >
                针对 Noon 平台特性优化，提供更专业的跨境电商解决方案
              </motion.p>
              <motion.div variants={itemVariants} className="space-y-3">
                <div className="flex items-center">
                  <Target className="w-5 h-5 mr-3" />
                  <span>NA 跟卖功能</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-3" />
                  <span>FBP 时长修改至 15 天</span>
                </div>
                <div className="flex items-center">
                  <Zap className="w-5 h-5 mr-3" />
                  <span>Noon 站内商品采集</span>
                </div>
              </motion.div>
            </div>
            <motion.div
              variants={itemVariants}
              className="text-center md:text-right"
            >
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-2xl p-8">
                <div className="text-4xl md:text-5xl font-bold mb-2">15 天</div>
                <div className="text-lg opacity-90">FBP 优化时长</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 