# 智耕科技官网

> 专业的跨境电商解决方案平台，专注于 Noon 电商选品中心与智能上架工具

[![Next.js](https://img.shields.io/badge/Next.js-14.0-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-10.16-0055FF?style=flat-square&logo=framer)](https://www.framer.com/motion/)

## 🚀 项目简介

智耕科技官网是一个现代化的企业级网站，展示专业的跨境电商解决方案。网站采用极简现代的设计风格，融合了丰富的动画效果和响应式布局，为用户提供优质的浏览体验。

### 核心业务
- **Noon 选品中心**: 基于大数据分析的热销商品推荐
- **智能上架工具**: 支持 1688、亚马逊、Noon 等多平台采集
- **跟卖系统**: NA 跟卖功能，把握市场机遇
- **FBP 优化**: 时长修改至 15 天，提升客户体验

## ✨ 设计特色

### 🎨 视觉设计
- **设计风格**: 极简现代，清爽专业
- **主色调**: 橙铜色 (#EE8437)
- **辅助色**: 深空灰 (#2B2D42)
- **渐变效果**: 135° 线性渐变 (#EE8437 → #FFA05E)

### 🎭 动效交互
- **视差滚动**: 分段速度控制 (0.8× / 1.2×)
- **入场动画**: Stagger 动画，延迟 0.3s
- **悬停效果**: 卡片阴影和缩放变换
- **响应式**: 移动端优先，桌面端增强

### 📱 响应式设计
- 移动端 (320px+): 优化触控交互
- 平板端 (768px+): 适配中等屏幕
- 桌面端 (1024px+): 完整功能体验
- 大屏端 (1440px+): 增强视觉效果

## 🛠 技术栈

### 前端框架
- **[Next.js 14](https://nextjs.org/)** - React 框架，支持 SSR/SSG
- **[TypeScript](https://www.typescriptlang.org/)** - 类型安全的 JavaScript
- **[React 18](https://reactjs.org/)** - 用户界面库

### 样式方案
- **[Tailwind CSS](https://tailwindcss.com/)** - 原子化 CSS 框架
- **[PostCSS](https://postcss.org/)** - CSS 处理工具
- **自定义 CSS 变量** - 主题色彩管理

### 动画库
- **[Framer Motion](https://www.framer.com/motion/)** - 专业动画库
- **自定义动画** - 视差滚动和交互效果

### 图标组件
- **[Lucide React](https://lucide.dev/)** - 现代图标库
- **自定义 SVG** - 品牌标识图标

### 开发工具
- **[ESLint](https://eslint.org/)** - 代码质量检查
- **[Autoprefixer](https://autoprefixer.github.io/)** - CSS 前缀自动添加

## 📦 快速开始

### 环境要求
- **Node.js**: ≥ 18.0.0
- **npm**: ≥ 9.0.0 或 **yarn**: ≥ 1.22.0 或 **pnpm**: ≥ 8.0.0

### 1. 克隆项目
```bash
git clone <repository-url>
cd noon-home
```

### 2. 安装依赖
```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 3. 启动开发服务器
```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站效果。

### 4. 构建生产版本
```bash
npm run build
npm run start
```

## 📁 项目结构

```
noon-home/
├── app/                     # Next.js 13+ App Router
│   ├── globals.css         # 全局样式文件
│   ├── layout.tsx          # 根布局组件
│   ├── page.tsx            # 首页组件
│   ├── about/              # 关于我们页面
│   │   └── page.tsx
│   └── tutorials/          # 教程页面
│       └── page.tsx
├── components/             # 可复用组件
│   ├── Navigation.tsx      # 顶部导航栏
│   ├── Footer.tsx          # 底部页脚
│   ├── HeroSection.tsx     # 首页英雄区域
│   ├── ProductSection.tsx  # 产品展示区域
│   ├── FeaturesSection.tsx # 功能特色区域
│   └── CTASection.tsx      # 行动号召区域
├── public/                 # 静态资源文件
├── .next/                  # Next.js 构建输出
├── node_modules/           # 依赖包目录
├── package.json            # 项目配置文件
├── tsconfig.json           # TypeScript 配置
├── tailwind.config.js      # Tailwind CSS 配置
├── postcss.config.js       # PostCSS 配置
├── next.config.js          # Next.js 配置
└── README.md              # 项目说明文档
```

## 🎨 设计系统

### 颜色变量
```css
:root {
  --primary: #EE8437;        /* 主色：橙铜色 */
  --secondary: #2B2D42;      /* 辅助色：深空灰 */
  --primary-light: #FFA05E;  /* 渐变终点色 */
}
```

### Tailwind 自定义颜色
```javascript
// tailwind.config.js
colors: {
  primary: '#EE8437',
  secondary: '#2B2D42',
  'primary-light': '#FFA05E',
}
```

### 组件样式类
```css
.btn-primary          /* 主要按钮样式 */
.btn-secondary        /* 次要按钮样式 */
.section-padding      /* 区块内边距 */
.container-custom     /* 自定义容器 */
.gradient-text        /* 渐变文字效果 */
```

### 动画类
```css
.parallax-slow        /* 慢速视差滚动 */
.parallax-fast        /* 快速视差滚动 */
.fade-in-up          /* 向上淡入动画 */
```

## 📄 页面结构

### 🏠 首页 (/)
- **Hero Section**: 品牌介绍 + 主要 CTA 按钮
- **Product Section**: 核心产品功能展示
- **Features Section**: 功能特色网格布局
- **CTA Section**: 最终行动号召区域

### 📚 教程页面 (/tutorials)
- **学习中心**: 系统化教程文档
- **分类筛选**: 按类型和难度筛选
- **教程卡片**: 时长、标签、链接展示
- **专家咨询**: 一对一培训服务

### 🏢 关于我们 (/about)
- **公司介绍**: 使命愿景和核心数据
- **价值观**: 四大核心价值观展示
- **发展历程**: 时间线形式的里程碑
- **招聘信息**: 团队加入邀请

## 🚀 部署指南

### Vercel 部署（推荐）
1. 将代码推送到 GitHub/GitLab
2. 登录 [Vercel](https://vercel.com)
3. 点击 "New Project" 导入仓库
4. 配置项目设置（通常使用默认配置）
5. 点击 "Deploy" 完成部署
6. 获得自动生成的域名

### 其他平台部署
- **[Netlify](https://netlify.com)**: 拖拽部署或 Git 连接
- **[Railway](https://railway.app)**: 一键部署 Node.js 应用
- **[DigitalOcean](https://www.digitalocean.com/products/app-platform)**: App Platform 部署
- **[AWS Amplify](https://aws.amazon.com/amplify/)**: 全栈应用托管

### 自定义域名
1. 在部署平台添加自定义域名
2. 配置 DNS 记录指向平台提供的地址
3. 启用 HTTPS（通常自动配置）

## ⚙️ 自定义配置

### 修改品牌色彩
编辑 `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#你的主色',
      secondary: '#你的辅助色',
      'primary-light': '#你的浅色',
    }
  }
}
```

同时更新 `app/globals.css`:
```css
:root {
  --primary: #你的主色;
  --secondary: #你的辅助色;
  --primary-light: #你的浅色;
}
```

### 添加新页面
1. 在 `app/` 目录下创建新文件夹
2. 添加 `page.tsx` 文件
3. 在 `components/Navigation.tsx` 中添加导航链接

### 修改动画效果
编辑相关组件中的 Framer Motion 配置:
```javascript
const variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 } // 修改动画时长
  }
}
```

## 🔧 开发指南

### 代码规范
- 使用 TypeScript 进行类型检查
- 遵循 ESLint 配置的代码规范
- 组件命名使用 PascalCase
- 文件名使用 kebab-case

### 组件开发
```typescript
'use client' // 客户端组件

import { motion } from 'framer-motion'
import { ComponentProps } from './types'

export default function ComponentName({ prop1, prop2 }: ComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="custom-class"
    >
      {/* 组件内容 */}
    </motion.div>
  )
}
```

### 样式开发
- 优先使用 Tailwind CSS 原子类
- 复杂样式使用 `@layer components` 定义
- 响应式设计使用 `sm:` `md:` `lg:` `xl:` 前缀

## 🐛 常见问题

### Q: 动画效果不生效？
A: 确保组件使用了 `'use client'` 指令，Framer Motion 需要在客户端运行。

### Q: 样式不生效？
A: 检查 Tailwind CSS 的 purge 配置，确保相关文件路径被包含。

### Q: 部署后字体显示异常？
A: Next.js 13+ 使用 `next/font` 优化字体加载，确保正确导入字体。

### Q: 图标不显示？
A: 检查 Lucide React 的导入路径和组件名称是否正确。

## 📈 性能优化

### 已实现的优化
- **图片懒加载**: Next.js Image 组件自动优化
- **代码分割**: 页面级别的自动代码分割
- **字体优化**: next/font 字体加载优化
- **CSS 优化**: Tailwind CSS 的 purge 功能

### 进一步优化建议
- 添加 PWA 支持
- 实现页面预加载
- 使用 CDN 加速静态资源
- 添加缓存策略

## 📞 联系方式

- **公司**: 智耕科技
- **官网**: [https://zhigeng.tech](https://zhigeng.tech)
- **邮箱**: contact@zhigeng.tech
- **电话**: +86 400-123-4567
- **地址**: 深圳市南山区科技园

## 📄 许可证

© 2024 智耕科技. 保留所有权利.

---

<div align="center">
  <p>如果这个项目对您有帮助，请给它一个 ⭐️</p>
  <p>Built with ❤️ by 智耕科技团队</p>
</div> 