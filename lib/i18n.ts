export const languages = {
  zh: '中文',
  en: 'English'
}

export const defaultLanguage = 'zh'

export type Language = keyof typeof languages

export const translations = {
  zh: {
    // Navigation
    nav: {
      home: '首页',
      marketplace: '插件市场',
      tutorials: 'Noon 教程',
      about: '关于我们',
      noonEntry: 'Noon 入驻',
      experience: '立即体验'
    },
    // Hero Section
    hero: {
      title: '智能家居的未来',
      subtitle: '从这里开始',
      description: '通过我们先进的智能家居解决方案，让您的生活更加便捷、舒适、安全。体验真正的智能生活。',
      getStarted: '开始体验',
      learnMore: '了解更多'
    },
    // Product Section
    product: {
      title: '强大的产品矩阵',
      subtitle: '满足您的所有智能家居需求',
      description: '从智能控制到安全监控，我们提供完整的智能家居解决方案',
      features: {
        control: {
          title: '智能控制系统',
          description: '统一控制所有智能设备，让家居管理变得简单直观'
        },
        security: {
          title: '安全监控系统',
          description: '24小时守护您的家庭安全，智能识别异常情况'
        },
        energy: {
          title: '节能管理系统',
          description: '智能优化能源使用，降低家庭能耗成本'
        }
      }
    },
    // Features Section
    features: {
      title: '核心功能特性',
      subtitle: '为什么选择我们的智能家居系统',
      items: {
        ai: {
          title: 'AI智能学习',
          description: '系统自动学习您的生活习惯，提供个性化智能服务'
        },
        voice: {
          title: '语音控制',
          description: '支持多种语音助手，解放双手的智能交互体验'
        },
        remote: {
          title: '远程控制',
          description: '随时随地控制家中设备，让距离不再是障碍'
        },
        security: {
          title: '安全可靠',
          description: '银行级安全加密，保护您的隐私和数据安全'
        },
        integration: {
          title: '生态整合',
          description: '兼容主流智能设备品牌，打造统一智能生态'
        },
        support: {
          title: '专业支持',
          description: '7x24小时技术支持，让您使用无忧'
        }
      }
    },
    // CTA Section
    cta: {
      title: '准备开始您的智能生活之旅？',
      subtitle: '立即体验我们的智能家居解决方案',
      description: '加入超过10万用户的智能家居社区，享受便捷、舒适、安全的现代生活方式。',
      getStarted: '立即开始',
      contactSales: '联系销售'
    },
    // Noon Entry Service
    noonEntry: {
      title: 'Noon 入驻服务',
      subtitle: '专业的中东电商入驻解决方案',
      description: '提供沙特阿拉伯和阿联酋 VAT 注册及 Noon 店铺注册服务，助您快速进入中东市场',
      hero: {
        title: 'Noon 平台入驻',
        subtitle: '最快当天下店，轻松进入中东市场',
        description: '专业团队为您提供一站式 Noon 平台入驻服务，从 VAT 注册到店铺开通，全程无忧代办',
        getStarted: '立即入驻',
        consultation: '免费咨询'
      },
      services: {
        title: '入驻服务内容',
        subtitle: '全方位入驻支持，让您轻松开店',
        vat: {
          title: 'VAT 税务注册',
          description: '提供沙特阿拉伯和阿联酋 VAT 注册服务，合规经营必备',
          features: ['沙特 VAT 注册', '阿联酋 VAT 注册', '税务合规咨询', '年度申报指导']
        },
        store: {
          title: '店铺注册开通',
          description: '专业代办 Noon 店铺注册，最快当天完成开店',
          features: ['店铺资料准备', '平台对接沟通', '账户开通激活', '店铺基础设置']
        },
        support: {
          title: '运营辅助服务',
          description: '免费提供基础运营指导，助您快速上手平台运营',
          features: ['产品上架指导', '店铺装修建议', '营销策略咨询', '客服培训支持']
        }
      },
      requirements: {
        title: '入驻资料要求',
        subtitle: '简单资料，快速入驻',
        description: '只需提供基础资料即可开始入驻流程',
        items: {
          license: {
            title: '营业执照',
            description: '有效的企业营业执照扫描件'
          },
          passport: {
            title: '法人护照',
            description: '法人代表护照首页扫描件'
          },
          email: {
            title: '企业邮箱',
            description: '用于接收平台通知的企业邮箱'
          }
        }
      },
      process: {
        title: '入驻流程',
        subtitle: '简单四步，快速开店',
        steps: [
          {
            step: '01',
            title: '提交资料',
            description: '提供营业执照、护照、邮箱等基础资料'
          },
          {
            step: '02',
            title: 'VAT 注册',
            description: '代办沙特/阿联酋 VAT 税务注册'
          },
          {
            step: '03',
            title: '店铺开通',
            description: '提交 Noon 平台入驻申请，快速审核通过'
          },
          {
            step: '04',
            title: '运营指导',
            description: '提供免费基础运营培训和持续支持'
          }
        ]
      },
      pricing: {
        title: '服务价格',
        subtitle: '透明定价，无隐藏费用',
        package: {
          title: 'Noon 入驻套餐',
          price: '¥8,888',
          originalPrice: '¥12,888',
          features: [
            '沙特/阿联酋 VAT 注册',
            'Noon 店铺注册开通',
            '免费基础运营培训',
            '7x24 客服支持',
            '最快当天下店保障',
            '30天售后服务'
          ],
          popular: true
        }
      },
      faq: {
        title: '常见问题',
        items: [
          {
            question: '入驻需要多长时间？',
            answer: '正常情况下，我们可以在1-3个工作日内完成整个入驻流程，最快当天即可下店。'
          },
          {
            question: 'VAT 注册是否必须？',
            answer: '是的，在沙特和阿联酋销售商品必须进行 VAT 注册，这是合规经营的基本要求。'
          },
          {
            question: '是否提供后续运营支持？',
            answer: '我们提供免费的基础运营培训和30天售后服务，包括产品上架、店铺管理等指导。'
          },
          {
            question: '费用包含哪些服务？',
            answer: '费用包含 VAT 注册、店铺开通、基础运营培训、客服支持等全套服务，无额外隐藏费用。'
          }
        ]
      }
    },
    // Customer Service
    customerService: {
      title: '在线客服',
      subtitle: '专业团队为您服务',
      wechat: {
        title: '微信客服',
        description: '扫码添加专属客服',
        recommended: '推荐'
      },
      phone: {
        title: '电话咨询',
        number: '400-123-4567'
      },
      email: {
        title: '邮件咨询',
        address: 'support@zhigeng.tech'
      },
      online: '客服在线',
      workingHours: '服务时间：周一至周日 9:00-21:00',
      qrCodeModal: {
        title: '扫码添加客服',
        description: '添加专属客服微信，享受一对一专业服务',
        onlineStatus: '客服在线，扫码即可咨询',
        close: '关闭'
      }
    },
    // Scroll Anchor
    scrollAnchor: {
      home: '首页',
      product: '产品介绍',
      features: '核心功能',
      cta: '立即体验'
    }
  },
  en: {
    // Navigation
    nav: {
      home: 'Home',
      marketplace: 'Marketplace',
      tutorials: 'Tutorials',
      about: 'About',
      noonEntry: 'Noon Entry',
      experience: 'Get Started'
    },
    // Hero Section
    hero: {
      title: 'The Future of Smart Home',
      subtitle: 'Starts Here',
      description: 'Make your life more convenient, comfortable, and secure with our advanced smart home solutions. Experience true smart living.',
      getStarted: 'Get Started',
      learnMore: 'Learn More'
    },
    // Product Section
    product: {
      title: 'Powerful Product Matrix',
      subtitle: 'Meeting All Your Smart Home Needs',
      description: 'From smart control to security monitoring, we provide complete smart home solutions',
      features: {
        control: {
          title: 'Smart Control System',
          description: 'Unified control of all smart devices, making home management simple and intuitive'
        },
        security: {
          title: 'Security Monitoring System',
          description: '24/7 protection for your home security with intelligent anomaly detection'
        },
        energy: {
          title: 'Energy Management System',
          description: 'Smart energy optimization to reduce household energy costs'
        }
      }
    },
    // Features Section
    features: {
      title: 'Core Features',
      subtitle: 'Why Choose Our Smart Home System',
      items: {
        ai: {
          title: 'AI Learning',
          description: 'System automatically learns your lifestyle habits and provides personalized smart services'
        },
        voice: {
          title: 'Voice Control',
          description: 'Support for multiple voice assistants, hands-free intelligent interaction experience'
        },
        remote: {
          title: 'Remote Control',
          description: 'Control home devices anytime, anywhere, distance is no longer a barrier'
        },
        security: {
          title: 'Secure & Reliable',
          description: 'Bank-level security encryption to protect your privacy and data security'
        },
        integration: {
          title: 'Ecosystem Integration',
          description: 'Compatible with mainstream smart device brands, creating a unified smart ecosystem'
        },
        support: {
          title: 'Professional Support',
          description: '7x24 hours technical support, worry-free experience'
        }
      }
    },
    // CTA Section
    cta: {
      title: 'Ready to Start Your Smart Life Journey?',
      subtitle: 'Experience Our Smart Home Solutions Now',
      description: 'Join over 100,000 users in our smart home community and enjoy convenient, comfortable, and secure modern lifestyle.',
      getStarted: 'Get Started',
      contactSales: 'Contact Sales'
    },
    // Noon Entry Service
    noonEntry: {
      title: 'Noon Entry Service',
      subtitle: 'Professional Middle East E-commerce Entry Solutions',
      description: 'Providing Saudi Arabia and UAE VAT registration and Noon store registration services to help you quickly enter the Middle East market',
      hero: {
        title: 'Noon Platform Entry',
        subtitle: 'Store setup as fast as same day, easy entry to Middle East market',
        description: 'Professional team provides one-stop Noon platform entry service, from VAT registration to store opening, worry-free throughout',
        getStarted: 'Start Entry',
        consultation: 'Free Consultation'
      },
      services: {
        title: 'Entry Services',
        subtitle: 'Comprehensive entry support for easy store opening',
        vat: {
          title: 'VAT Tax Registration',
          description: 'Providing Saudi Arabia and UAE VAT registration services, essential for compliant operations',
          features: ['Saudi VAT Registration', 'UAE VAT Registration', 'Tax Compliance Consulting', 'Annual Filing Guidance']
        },
        store: {
          title: 'Store Registration',
          description: 'Professional Noon store registration service, store opening as fast as same day',
          features: ['Store Documentation', 'Platform Communication', 'Account Activation', 'Basic Store Setup']
        },
        support: {
          title: 'Operation Support',
          description: 'Free basic operation guidance to help you quickly master platform operations',
          features: ['Product Listing Guidance', 'Store Design Advice', 'Marketing Strategy Consulting', 'Customer Service Training']
        }
      },
      requirements: {
        title: 'Entry Requirements',
        subtitle: 'Simple documents, quick entry',
        description: 'Only basic documents needed to start the entry process',
        items: {
          license: {
            title: 'Business License',
            description: 'Valid business license scan copy'
          },
          passport: {
            title: 'Legal Representative Passport',
            description: 'Legal representative passport first page scan copy'
          },
          email: {
            title: 'Business Email',
            description: 'Business email for receiving platform notifications'
          }
        }
      },
      process: {
        title: 'Entry Process',
        subtitle: 'Simple 4 steps, quick store opening',
        steps: [
          {
            step: '01',
            title: 'Submit Documents',
            description: 'Provide basic documents including business license, passport, email'
          },
          {
            step: '02',
            title: 'VAT Registration',
            description: 'Handle Saudi/UAE VAT tax registration on your behalf'
          },
          {
            step: '03',
            title: 'Store Opening',
            description: 'Submit Noon platform entry application, quick approval process'
          },
          {
            step: '04',
            title: 'Operation Guidance',
            description: 'Provide free basic operation training and ongoing support'
          }
        ]
      },
      pricing: {
        title: 'Service Pricing',
        subtitle: 'Transparent pricing, no hidden fees',
        package: {
          title: 'Noon Entry Package',
          price: '$1,288',
          originalPrice: '$1,888',
          features: [
            'Saudi/UAE VAT Registration',
            'Noon Store Registration',
            'Free Basic Operation Training',
            '7x24 Customer Support',
            'Same-day Store Setup Guarantee',
            '30-day After-sales Service'
          ],
          popular: true
        }
      },
      faq: {
        title: 'FAQ',
        items: [
          {
            question: 'How long does entry take?',
            answer: 'Normally, we can complete the entire entry process within 1-3 business days, with same-day store setup available.'
          },
          {
            question: 'Is VAT registration mandatory?',
            answer: 'Yes, VAT registration is required for selling goods in Saudi Arabia and UAE, it\'s a basic requirement for compliant operations.'
          },
          {
            question: 'Do you provide ongoing operation support?',
            answer: 'We provide free basic operation training and 30-day after-sales service, including product listing and store management guidance.'
          },
          {
            question: 'What does the fee include?',
            answer: 'The fee includes VAT registration, store opening, basic operation training, customer support and other comprehensive services, no additional hidden fees.'
          }
        ]
      }
    },
    // Customer Service
    customerService: {
      title: 'Customer Service',
      subtitle: 'Professional Team at Your Service',
      wechat: {
        title: 'WeChat Support',
        description: 'Scan to add dedicated support',
        recommended: 'Recommended'
      },
      phone: {
        title: 'Phone Support',
        number: '400-123-4567'
      },
      email: {
        title: 'Email Support',
        address: 'support@zhigeng.tech'
      },
      online: 'Support Online',
      workingHours: 'Service Hours: Mon-Sun 9:00-21:00',
      qrCodeModal: {
        title: 'Scan to Add Support',
        description: 'Add dedicated WeChat support for one-on-one professional service',
        onlineStatus: 'Support online, scan to consult',
        close: 'Close'
      }
    },
    // Scroll Anchor
    scrollAnchor: {
      home: 'Home',
      product: 'Products',
      features: 'Features',
      cta: 'Get Started'
    }
  }
}

export function getTranslations(lang: Language) {
  return translations[lang] || translations[defaultLanguage]
} 