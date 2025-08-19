'use client'

import { motion } from 'framer-motion'
import { Bot, Zap, TrendingUp, ShoppingCart } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>

              <h1 className="text-4xl lg:text-6xl font-bold text-secondary leading-tight">
                <span className="block mb-2">Noon运营助手</span>

              </h1>
            </div>

            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              一站式跨境电商工具平台，支持 1688、亚马逊、Noon 等多平台采集上架，
              提供热销选品数据，助力您的跨境业务快速增长
            </p>

            {/* Feature Highlights */}
            <div className="space-y-5">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <span className="text-lg font-bold text-gray-800">Noon选品中心</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <span className="text-lg font-bold text-gray-800">智能上架工具</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <span className="text-lg font-bold text-gray-800">图片AI翻译</span>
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
                <div className="text-2xl font-bold text-primary mb-1">1000+</div>
                <div className="text-sm text-gray-600">活跃卖家</div>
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
            <div className="relative w-full h-[600px] lg:h-[800px] xl:h-[900px]">
              {/* Simple Modern Illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">

                  {/* Main Illustration Container */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative w-[450px] h-[450px] lg:w-[550px] lg:h-[550px] xl:w-[600px] xl:h-[600px]"
                  >

                    {/* Background Circle */}
                    <div className="absolute -inset-8 lg:-inset-12 xl:-inset-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full opacity-60"></div>

                    {/* Central AI Brain */}
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-36 h-36 lg:w-40 lg:h-40 xl:w-44 xl:h-44 bg-gradient-to-br from-primary to-primary-light rounded-full shadow-2xl flex items-center justify-center"
                    >
                      <Bot className="w-16 h-16 lg:w-18 lg:h-18 xl:w-20 xl:h-20 text-white" />
                    </motion.div>

                    {/* Orbiting Elements */}
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0"
                    >
                      {/* Data Analytics */}
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-18 h-18 lg:w-20 lg:h-20 xl:w-22 xl:h-22 bg-gradient-to-br from-primary/10 to-primary-light/10 backdrop-blur-sm rounded-2xl shadow-lg flex items-center justify-center border border-primary/20">
                        <div className="text-2xl"><Zap className="w-8 h-8 text-primary" /></div>
                      </div>

                      {/* Shopping Cart */}
                      <div className="absolute top-1/2 right-6 transform -translate-y-1/2 w-18 h-18 lg:w-20 lg:h-20 xl:w-22 xl:h-22 bg-gradient-to-br from-primary/10 to-primary-light/10 backdrop-blur-sm rounded-2xl shadow-lg flex items-center justify-center border border-primary/20">
                        <div className="text-2xl"><ShoppingCart className="w-8 h-8 text-primary" /></div>
                      </div>

                      {/* Revenue */}
                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-18 h-18 lg:w-20 lg:h-20 xl:w-22 xl:h-22 bg-white rounded-2xl shadow-lg flex items-center justify-center border border-gray-100">
                        <div className="text-2xl text-primary font-bold">AI</div>
                      </div>

                      {/* API */}
                      <div className="absolute top-1/2 left-6 transform -translate-y-1/2 w-18 h-18 lg:w-20 lg:h-20 xl:w-22 xl:h-22 bg-white rounded-2xl shadow-lg flex items-center justify-center border border-gray-100">
                        <div className="text-sm font-bold text-primary">Noon</div>
                      </div>
                    </motion.div>

                    {/* Connection Lines */}
                    <svg className="absolute inset-0 w-full h-full">
                      <defs>
                        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
                        </linearGradient>
                      </defs>

                      {/* Lines from center to each element */}
                      <motion.line
                        x1="50%" y1="50%" x2="50%" y2="20%"
                        stroke="url(#lineGrad)"
                        strokeWidth="2"
                        strokeDasharray="4,4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                      />
                      <motion.line
                        x1="50%" y1="50%" x2="80%" y2="50%"
                        stroke="url(#lineGrad)"
                        strokeWidth="2"
                        strokeDasharray="4,4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
                      />
                      <motion.line
                        x1="50%" y1="50%" x2="50%" y2="80%"
                        stroke="url(#lineGrad)"
                        strokeWidth="2"
                        strokeDasharray="4,4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 1, repeat: Infinity, repeatType: "reverse" }}
                      />
                      <motion.line
                        x1="50%" y1="50%" x2="20%" y2="50%"
                        stroke="url(#lineGrad)"
                        strokeWidth="2"
                        strokeDasharray="4,4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
                      />
                    </svg>

                    {/* Floating Particles */}
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 bg-primary/30 rounded-full"
                        style={{
                          left: `${30 + Math.random() * 40}%`,
                          top: `${30 + Math.random() * 40}%`,
                        }}
                        animate={{
                          y: [-8, 8, -8],
                          opacity: [0.3, 0.7, 0.3],
                          scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                        }}
                      />
                    ))}

                    {/* Glow Effect */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-52 h-52 lg:w-60 lg:h-60 xl:w-64 xl:h-64 bg-primary/10 rounded-full blur-2xl"></div>
                  </motion.div>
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