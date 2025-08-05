'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Database, Download, BarChart3, Shield, Clock, Zap } from 'lucide-react'

export default function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.2 })

  const features = [
    {
      icon: <Database className="w-6 h-6" />,
      title: "1688 采集上架",
      description: "智能识别商品信息，一键导入到 Noon 平台"
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: "亚马逊采集上架",
      description: "跨平台商品数据同步，快速扩展产品线"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "NA 跟卖",
      description: "智能跟卖系统，把握市场机遇"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Noon 站内采集上架",
      description: "平台内部商品优化，提升竞争力"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "FBP 时长修改",
      description: "优化至 15 天，提升客户满意度"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "批量操作",
      description: "高效处理大量商品，节省时间成本"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section ref={ref} className="section-padding bg-gray-50">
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
            ⚡ 核心功能
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-secondary mb-6"
          >
            专业工具，高效运营
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            全面覆盖跨境电商运营需求，从选品到上架，从优化到分析
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary-gradient rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <motion.div variants={itemVariants} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-gray-600">采集成功率</div>
          </motion.div>
          <motion.div variants={itemVariants} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">1min</div>
            <div className="text-gray-600">平均处理时间</div>
          </motion.div>
          <motion.div variants={itemVariants} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-gray-600">系统运行时间</div>
          </motion.div>
          <motion.div variants={itemVariants} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">1000+</div>
            <div className="text-gray-600">每日处理商品</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
} 