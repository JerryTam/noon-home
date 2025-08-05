'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Star, Download, ShoppingCart, BarChart3, Search, Filter, Zap, Globe, TrendingUp, Shield, Clock, Bot } from 'lucide-react'

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('全部插件')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    '全部插件',
    '采集工具',
    '数据分析',
    '营销推广',
    '客服支持',
    '库存管理',
    '财务工具'
  ]

  const plugins = [
    {
      id: 1,
      name: "1688 智能采集器",
      description: "自动采集 1688 商品信息，支持批量导入和价格监控",
      category: "采集工具",
      price: "¥299/月",
      rating: 4.8,
      downloads: "15.2K",
      icon: <ShoppingCart className="w-8 h-8" />,
      features: ["批量采集", "价格监控", "自动更新", "多店铺支持"],
      badge: "热门",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      name: "亚马逊跟卖助手",
      description: "智能识别热销产品，自动跟卖优化，提升销售转化",
      category: "营销推广",
      price: "¥399/月",
      rating: 4.9,
      downloads: "12.8K",
      icon: <TrendingUp className="w-8 h-8" />,
      features: ["智能跟卖", "价格优化", "竞品分析", "销量预测"],
      badge: "推荐",
      color: "from-green-500 to-teal-600"
    },
    {
      id: 3,
      name: "Noon 数据分析大师",
      description: "全面分析 Noon 平台数据，提供专业的市场洞察报告",
      category: "数据分析",
      price: "¥199/月",
      rating: 4.7,
      downloads: "8.9K",
      icon: <BarChart3 className="w-8 h-8" />,
      features: ["数据可视化", "趋势分析", "报表导出", "竞品监控"],
      badge: "",
      color: "from-orange-500 to-red-600"
    },
    {
      id: 4,
      name: "多语言客服机器人",
      description: "AI 驱动的多语言客服系统，支持阿拉伯语、英语等",
      category: "客服支持",
      price: "¥199/月",
      rating: 4.6,
      downloads: "6.5K",
      icon: <Bot className="w-8 h-8" />,
      features: ["多语言支持", "智能回复", "24/7 在线", "学习优化"],
      badge: "新品",
      color: "from-pink-500 to-rose-600"
    },
    {
      id: 5,
      name: "库存智能管理",
      description: "自动化库存管理，预警补货，避免断货和积压",
      category: "库存管理",
      price: "¥159/月",
      rating: 4.5,
      downloads: "4.2K",
      icon: <Shield className="w-8 h-8" />,
      features: ["库存预警", "自动补货", "成本分析", "供应商管理"],
      badge: "",
      color: "from-indigo-500 to-blue-600"
    },
    {
      id: 6,
      name: "汇率监控助手",
      description: "实时监控汇率变化，自动调整定价策略，最大化利润",
      category: "财务工具",
      price: "¥99/月",
      rating: 4.4,
      downloads: "3.8K",
      icon: <Globe className="w-8 h-8" />,
      features: ["汇率监控", "价格调整", "利润分析", "风险预警"],
      badge: "",
      color: "from-cyan-500 to-blue-600"
    },
    {
      id: 7,
      name: "SEO 优化专家",
      description: "优化商品标题和描述，提升搜索排名和曝光度",
      category: "营销推广",
      price: "¥179/月",
      rating: 4.6,
      downloads: "7.1K",
      icon: <Search className="w-8 h-8" />,
      features: ["关键词优化", "排名监控", "竞品分析", "流量统计"],
      badge: "",
      color: "from-yellow-500 to-orange-600"
    },
    {
      id: 8,
      name: "物流追踪系统",
      description: "全球物流追踪，实时更新配送状态，提升客户体验",
      category: "客服支持",
      price: "¥129/月",
      rating: 4.3,
      downloads: "5.6K",
      icon: <Clock className="w-8 h-8" />,
      features: ["实时追踪", "状态推送", "异常预警", "客户通知"],
      badge: "",
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 9,
      name: "智能定价引擎",
      description: "基于 AI 算法的动态定价，实时调整价格，最大化收益",
      category: "数据分析",
      price: "¥249/月",
      rating: 4.7,
      downloads: "9.3K",
      icon: <Zap className="w-8 h-8" />,
      features: ["动态定价", "竞价分析", "利润优化", "市场预测"],
      badge: "AI",
      color: "from-violet-500 to-purple-600"
    }
  ]

  const filteredPlugins = plugins.filter(plugin => {
    const matchesCategory = selectedCategory === '全部插件' || plugin.category === selectedCategory
    const matchesSearch = plugin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plugin.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case '热门': return 'bg-red-500'
      case '推荐': return 'bg-green-500'
      case '新品': return 'bg-blue-500'
      case 'AI': return 'bg-purple-500'
      default: return 'bg-gray-500'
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
              🛒 插件市场
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
              跨境电商插件市场
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              精选优质插件工具，助力您的跨境电商业务全面升级
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-8"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="搜索插件..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="text-gray-400 w-5 h-5" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plugin Grid */}
      <section className="container-custom pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPlugins.map((plugin, index) => (
            <motion.div
              key={plugin.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${plugin.color} opacity-10 rounded-full transform translate-x-16 -translate-y-16`}></div>

              {/* Badge */}
              {plugin.badge && (
                <div className={`absolute top-4 right-4 ${getBadgeColor(plugin.badge)} text-white px-2 py-1 rounded-full text-xs font-medium`}>
                  {plugin.badge}
                </div>
              )}

              {/* Header */}
              <div className="flex items-start mb-4 relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${plugin.color} rounded-2xl flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform`}>
                  {plugin.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-secondary mb-1 group-hover:text-primary transition-colors">
                    {plugin.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span>{plugin.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Download className="w-4 h-4 mr-1" />
                      <span>{plugin.downloads}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-4 leading-relaxed relative z-10">
                {plugin.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2 mb-6 relative z-10">
                {plugin.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center text-sm">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 relative z-10">
                <div>
                  <span className="text-2xl font-bold text-primary">{plugin.price}</span>
                  <span className="text-gray-500 text-sm ml-1">起</span>
                </div>
                <button className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-light transition-colors">
                  安装插件
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredPlugins.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">未找到相关插件</h3>
            <p className="text-gray-500">请尝试调整搜索关键词或筛选条件</p>
          </motion.div>
        )}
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
              开发者合作计划
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              加入我们的开发者生态，发布您的插件，获得丰厚收益
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                成为开发者
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors">
                查看开发文档
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 