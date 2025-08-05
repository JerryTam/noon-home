'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play, Bot, Zap, TrendingUp } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-4/5 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                🚀 专业跨境电商解决方案
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold text-secondary leading-tight">
                <span className="block mb-2">Noon 电商</span>
                <span className="gradient-text block mb-2">选品中心</span>
                <span className="text-3xl lg:text-4xl text-gray-700">智能上架工具</span>
              </h1>
            </div>

            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              一站式跨境电商工具平台，支持 1688、亚马逊、Noon 等多平台采集上架，
              提供热销选品数据，助力您的跨境业务快速增长
            </p>

            {/* Feature Highlights */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <span className="text-gray-700">AI 智能选品推荐</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <span className="text-gray-700">一键批量上架</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <span className="text-gray-700">实时市场数据分析</span>
              </div>
            </div>

            {/* <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary group">
                立即开始使用
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="btn-secondary group">
                <Play className="mr-2" size={20} />
                观看演示视频
              </button>
            </div> */}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <div className="text-2xl font-bold text-primary mb-1">10,000+</div>
                <div className="text-sm text-gray-600">活跃用户</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-1">500K+</div>
                <div className="text-sm text-gray-600">成功上架</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-1">99.9%</div>
                <div className="text-sm text-gray-600">系统稳定性</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - AI Robot Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-[500px] lg:h-[700px] xl:h-[800px]">
              {/* Modern AI Dashboard Illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-96 h-96 lg:w-[450px] lg:h-[450px] xl:w-[500px] xl:h-[500px]">

                  {/* Main Dashboard Container */}
                  <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                    {/* Header Bar */}
                    <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-r from-primary to-primary-light flex items-center px-6">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                          <Bot className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white font-semibold text-sm">AI 选品助手</span>
                      </div>
                      <div className="ml-auto flex space-x-2">
                        <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                        <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                        <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="absolute top-16 left-0 right-0 bottom-0 p-6 space-y-4">
                      {/* Stats Cards */}
                      <div className="grid grid-cols-2 gap-3">
                        <motion.div
                          animate={{ scale: [1, 1.02, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-3 border border-blue-200"
                        >
                          <div className="text-xs text-blue-600 mb-1">今日选品</div>
                          <div className="text-lg font-bold text-blue-800">1,234</div>
                        </motion.div>
                        <motion.div
                          animate={{ scale: [1, 1.02, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                          className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-3 border border-green-200"
                        >
                          <div className="text-xs text-green-600 mb-1">成功上架</div>
                          <div className="text-lg font-bold text-green-800">856</div>
                        </motion.div>
                      </div>

                      {/* Chart Area */}
                      <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                        <div className="text-xs text-gray-600 mb-3">销量趋势</div>
                        <div className="flex items-end space-x-1 h-16">
                          {[40, 65, 45, 80, 60, 90, 75, 85].map((height, index) => (
                            <motion.div
                              key={index}
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                              className="bg-gradient-to-t from-primary to-primary-light rounded-sm flex-1"
                            />
                          ))}
                        </div>
                      </div>

                      {/* Product List */}
                      <div className="space-y-2">
                        <div className="text-xs text-gray-600 mb-2">热门商品</div>
                        {[1, 2, 3].map((item, index) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 1 + index * 0.2 }}
                            className="flex items-center space-x-3 bg-white rounded-lg p-2 border border-gray-100"
                          >
                            <div className="w-8 h-8 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center">
                              <span className="text-xs">📱</span>
                            </div>
                            <div className="flex-1">
                              <div className="text-xs font-medium text-gray-800">智能手机配件</div>
                              <div className="text-xs text-gray-500">¥89.99</div>
                            </div>
                            <div className="text-xs text-green-600 font-medium">+12%</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Floating Action Buttons */}
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-lg flex items-center justify-center"
                  >
                    <Zap className="w-8 h-8 text-white" />
                  </motion.div>

                  <motion.div
                    animate={{ y: [5, -5, 5] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="absolute -bottom-4 -left-4 w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl shadow-lg flex items-center justify-center"
                  >
                    <TrendingUp className="w-7 h-7 text-white" />
                  </motion.div>

                  {/* Orbiting Data Points */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                  >
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full shadow-lg"></div>
                    <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 w-3 h-3 bg-primary-light rounded-full shadow-lg"></div>
                    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-primary rounded-full shadow-lg"></div>
                    <div className="absolute top-1/2 -left-6 transform -translate-y-1/2 w-3 h-3 bg-primary-light rounded-full shadow-lg"></div>
                  </motion.div>

                  {/* Connection Lines */}
                  <div className="absolute inset-0 pointer-events-none">
                    <svg className="w-full h-full opacity-20">
                      <defs>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="100%" stopColor="#8B5CF6" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M50,50 Q150,100 250,150 T450,200"
                        stroke="url(#lineGradient)"
                        strokeWidth="2"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-primary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
} 