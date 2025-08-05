'use client'

import { motion } from 'framer-motion'
import { Book, Clock, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function TutorialsPage() {
  const tutorials = [
    {
      id: 1,
      title: "Noon 平台入门指南",
      description: "详细介绍 Noon 平台的基本操作和注册流程",
      category: "入门教程",
      duration: "15 分钟",
      level: "初级",
      tags: ["基础", "注册", "设置"]
    },
    {
      id: 2,
      title: "1688 商品采集详解",
      description: "如何高效采集 1688 平台商品并批量导入到 Noon",
      category: "采集教程",
      duration: "25 分钟",
      level: "中级",
      tags: ["采集", "1688", "N码跟卖"]
    },
    {
      id: 3,
      title: "亚马逊跟卖策略",
      description: "深入解析亚马逊跟卖技巧和注意事项",
      category: "运营策略",
      duration: "30 分钟",
      level: "高级",
      tags: ["跟卖", "亚马逊", "策略"]
    },
    {
      id: 4,
      title: "选品数据分析",
      description: "利用平台数据进行商品选择和市场分析",
      category: "数据分析",
      duration: "20 分钟",
      level: "中级",
      tags: ["选品", "数据", "分析"]
    },
    {
      id: 5,
      title: "FBP 优化技巧",
      description: "如何优化 FBP 时长提升客户体验",
      category: "优化技巧",
      duration: "10 分钟",
      level: "初级",
      tags: ["FBP", "优化", "客户体验"]
    },
    {
      id: 6,
      title: "批量上架最佳实践",
      description: "高效批量上架商品的方法和技巧",
      category: "操作技巧",
      duration: "35 分钟",
      level: "高级",
      tags: ["批量", "上架", "效率"]
    }
  ]

  const categories = [
    "全部教程",
    "入门教程",
    "采集教程",
    "运营策略",
    "数据分析",
    "优化技巧",
    "操作技巧"
  ]

  const getLevelColor = (level: string) => {
    switch (level) {
      case '初级': return 'bg-green-100 text-green-700'
      case '中级': return 'bg-yellow-100 text-yellow-700'
      case '高级': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              📚 学习中心
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
              Noon 教程文档
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              系统化学习 Noon 平台操作，掌握专业的跨境电商技能
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="container-custom mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          {categories.map((category, index) => (
            <button
              key={category}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                index === 0
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 hover:bg-primary hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Tutorials Grid */}
      <section className="container-custom pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {tutorials.map((tutorial, index) => (
            <motion.div
              key={tutorial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                  {tutorial.category}
                </span>
                <span className={`px-3 py-1 text-sm rounded-full ${getLevelColor(tutorial.level)}`}>
                  {tutorial.level}
                </span>
              </div>

              <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                {tutorial.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {tutorial.description}
              </p>

              <div className="flex items-center text-gray-500 text-sm mb-4">
                <Clock className="w-4 h-4 mr-2" />
                <span className="mr-4">{tutorial.duration}</span>
                <User className="w-4 h-4 mr-2" />
                <span>适合{tutorial.level}学习</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {tutorial.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/tutorials/${tutorial.id}`}
                className="inline-flex items-center text-primary font-medium hover:text-primary-light transition-colors group-hover:translate-x-1 transform duration-300"
              >
                开始学习
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-gradient section-padding">
        <div className="container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              需要个性化指导？
            </h2>
            <p className="text-xl mb-8 opacity-90">
              我们的专业团队为您提供一对一的培训服务
            </p>
            <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              联系专家咨询
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 