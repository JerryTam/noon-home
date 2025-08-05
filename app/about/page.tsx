'use client'

import { motion } from 'framer-motion'
import { Target, Users, Award, Globe } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "专业专注",
      description: "专注跨境电商领域，深耕细作，为客户提供最专业的解决方案"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "客户至上",
      description: "以客户需求为导向，持续优化产品体验，确保客户成功"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "品质卓越",
      description: "追求卓越品质，严格把控产品质量，为客户创造最大价值"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "全球视野",
      description: "立足全球市场，了解各国电商趋势，助力中国品牌走向世界"
    }
  ]

  const milestones = [
    {
      year: "2019",
      title: "公司成立",
      description: "智耕科技在深圳成立，开始专注跨境电商工具开发"
    },
    {
      year: "2020",
      title: "产品上线",
      description: "首款采集工具正式发布，获得用户广泛好评"
    },
    {
      year: "2021",
      title: "快速发展",
      description: "用户突破 1 万，产品功能不断完善"
    },
    {
      year: "2022",
      title: "平台拓展",
      description: "支持多个主流电商平台，成为行业领先工具"
    },
    {
      year: "2023",
      title: "技术创新",
      description: "引入 AI 技术，智能化程度大幅提升"
    },
    {
      year: "2024",
      title: "持续进步",
      description: "用户破 10 万，持续创新为用户创造价值"
    }
  ]

  const stats = [
    { number: "100,000+", label: "注册用户" },
    { number: "5,000,000+", label: "处理商品" },
    { number: "50+", label: "合作伙伴" },
    { number: "99.9%", label: "服务可用性" }
  ]

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              🏢 关于我们
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-secondary mb-6">
              连接世界，
              <span className="gradient-text">智耕未来</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              智耕科技致力于为跨境电商卖家提供专业的工具和服务，
              通过技术创新推动中国品牌走向全球市场
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
                我们的使命
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                通过创新的技术解决方案，降低跨境电商的运营门槛，
                让更多中国卖家能够便捷高效地拓展全球市场，
                实现商业价值与社会价值的共同成长。
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                我们相信技术的力量可以改变商业模式，
                让跨境贸易变得更加简单、透明和可持续。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-primary-gradient rounded-2xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-4">我们的愿景</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                成为全球领先的跨境电商技术服务提供商，
                用智能化工具连接世界各地的商业机会，
                助力中国品牌在全球市场绽放光彩。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
              核心价值观
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              我们的价值观指导着每一个决策，塑造着企业文化
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary-gradient rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
              发展历程
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              从初创到现在，每一步都见证着我们的成长与坚持
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20 hidden md:block"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                      <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-secondary mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-12 h-12 bg-primary-gradient rounded-full flex items-center justify-center mx-4 my-4 md:my-0 relative z-10">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="w-full md:w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              加入我们的旅程
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              如果您对跨境电商充满热情，欢迎加入我们，
              一起创造更美好的商业未来
            </p>
            <button className="btn-primary">
              查看招聘信息
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 