# Next.js 学习指南

## 什么是 Next.js？

Next.js 是一个基于 React 的全栈框架，由 Vercel 开发和维护。它提供了许多开箱即用的功能，让构建生产级 React 应用变得更加简单高效。

## 为什么选择 Next.js？

### 1. **服务端渲染 (SSR)**
- 提升首屏加载速度
- 改善 SEO（搜索引擎优化）
- 更好的用户体验

### 2. **静态站点生成 (SSG)**
- 构建时预渲染页面
- 极快的页面加载速度
- 降低服务器负载

### 3. **文件系统路由**
- 基于文件结构自动生成路由
- 无需手动配置路由
- 支持动态路由

### 4. **API 路由**
- 内置 API 支持
- 无需单独的后端服务器
- 轻松构建全栈应用

### 5. **自动代码分割**
- 按需加载代码
- 减少初始加载体积
- 提升应用性能

### 6. **内置优化**
- 图片优化
- 字体优化
- 自动压缩和打包

## Next.js vs React

| 特性 | React | Next.js |
|------|-------|---------|
| **类型** | UI 库 | 全栈框架 |
| **路由** | 需要 React Router | 内置文件系统路由 |
| **渲染方式** | 客户端渲染 (CSR) | SSR/SSG/CSR 混合 |
| **SEO** | 需要额外配置 | 开箱即用 |
| **API 开发** | 需要独立后端 | 内置 API 路由 |
| **构建工具** | 需要配置 Webpack/Vite | 零配置开箱即用 |
| **学习曲线** | 较简单 | 需要理解更多概念 |

## 核心概念

### 1. 页面 (Pages)

在 Next.js 中，每个文件都是一个页面：

```
pages/
├── index.js          → 对应路由: /
├── about.js          → 对应路由: /about
└── blog/
    ├── index.js      → 对应路由: /blog
    └── [id].js       → 对应路由: /blog/:id (动态路由)
```

### 2. App Router vs Pages Router

Next.js 13 引入了新的 App Router（基于 React Server Components）：

```
app/
├── layout.js         → 根布局
├── page.js           → 首页 /
├── about/
│   └── page.js       → /about
└── blog/
    ├── page.js       → /blog
    └── [id]/
        └── page.js   → /blog/:id
```

### 3. 渲染策略

#### 服务端渲染 (SSR)
```javascript
// 每次请求时在服务器端渲染
export async function getServerSideProps() {
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  
  return {
    props: { data }
  }
}
```

#### 静态站点生成 (SSG)
```javascript
// 构建时生成静态页面
export async function getStaticProps() {
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  
  return {
    props: { data },
    revalidate: 60 // ISR: 每60秒重新生成
  }
}
```

#### 客户端渲染 (CSR)
```javascript
// 在客户端使用 useEffect 获取数据
import { useState, useEffect } from 'react'

export default function Page() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(res => res.json())
      .then(setData)
  }, [])
  
  return <div>{data && data.title}</div>
}
```

### 4. 数据获取

Next.js 提供了多种数据获取方法：

- `getServerSideProps` - 每次请求时获取数据（SSR）
- `getStaticProps` - 构建时获取数据（SSG）
- `getStaticPaths` - 预生成动态路由路径
- `useEffect` + `fetch` - 客户端获取数据
- React Server Components - App Router 中的新方式

### 5. 图片优化

```javascript
import Image from 'next/image'

export default function Page() {
  return (
    <Image
      src="/profile.jpg"
      alt="个人照片"
      width={500}
      height={500}
      priority // 优先加载
    />
  )
}
```

### 6. 链接导航

```javascript
import Link from 'next/link'

export default function Nav() {
  return (
    <nav>
      <Link href="/">首页</Link>
      <Link href="/about">关于</Link>
      <Link href="/blog/123">博客详情</Link>
    </nav>
  )
}
```

### 7. API 路由

```javascript
// pages/api/hello.js
export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json({ message: 'Hello Next.js!' })
  }
}
```

## 学习路径

### 第一阶段：基础入门
1. ✅ **理解 Next.js 是什么**
   - 阅读官方文档
   - 了解与 React 的区别
   
2. ✅ **创建第一个 Next.js 项目**
   ```bash
   npx create-next-app@latest my-next-app
   cd my-next-app
   npm run dev
   ```

3. ✅ **学习文件系统路由**
   - 创建页面
   - 理解嵌套路由
   - 使用动态路由

### 第二阶段：核心概念
4. ✅ **掌握数据获取方法**
   - getStaticProps
   - getServerSideProps
   - getStaticPaths
   
5. ✅ **学习渲染策略**
   - 何时使用 SSR
   - 何时使用 SSG
   - 何时使用 CSR
   - 理解 ISR（增量静态再生成）

6. ✅ **使用内置组件**
   - Image 组件
   - Link 组件
   - Head 组件（SEO）

### 第三阶段：进阶功能
7. ✅ **API 路由开发**
   - 创建 RESTful API
   - 处理不同 HTTP 方法
   - 中间件使用

8. ✅ **样式解决方案**
   - CSS Modules
   - Tailwind CSS
   - styled-jsx

9. ✅ **环境变量和配置**
   - .env.local
   - next.config.js
   - 公开和私有变量

### 第四阶段：App Router（Next.js 13+）
10. ✅ **理解 App Router**
    - React Server Components
    - 服务端和客户端组件
    - Streaming 和 Suspense

11. ✅ **新的数据获取方式**
    - Server Components 中直接 fetch
    - 客户端组件中使用 hooks

12. ✅ **布局和模板**
    - layout.js
    - template.js
    - loading.js
    - error.js

### 第五阶段：生产优化
13. ✅ **性能优化**
    - 代码分割
    - 懒加载
    - 预加载

14. ✅ **SEO 优化**
    - 元数据配置
    - sitemap.xml
    - robots.txt

15. ✅ **部署**
    - Vercel 部署
    - 其他平台部署
    - 环境配置

## 实用示例

查看 `learning` 目录下的其他 Next.js 相关文档：

- `Next.js路由系统.md` - 详细的路由配置
- `Next.js数据获取.md` - 各种数据获取方法
- `Next.js-API路由.md` - API 开发指南
- `Next.js-App-Router.md` - 新版路由系统

## 推荐资源

### 官方资源
- [Next.js 官方文档](https://nextjs.org/docs) - 最权威的学习资料
- [Next.js 学习课程](https://nextjs.org/learn) - 官方互动教程
- [Next.js GitHub](https://github.com/vercel/next.js) - 源码和示例

### 社区资源
- [Next.js 中文文档](https://www.nextjs.cn/)
- [Vercel 官网](https://vercel.com/)
- [Next.js 示例库](https://github.com/vercel/next.js/tree/canary/examples)

## 常见问题

### 1. 何时使用 SSR vs SSG？

**使用 SSR 当：**
- 数据需要实时更新
- 内容因用户而异（个性化）
- 依赖请求时的信息（cookies、headers）

**使用 SSG 当：**
- 数据变化不频繁
- 可以预先生成所有页面
- 需要最佳性能

### 2. Pages Router 和 App Router 该选哪个？

- **新项目**：推荐使用 App Router（Next.js 13+）
- **现有项目**：可以继续使用 Pages Router，或逐步迁移
- **学习建议**：先学 Pages Router 基础，再学 App Router

### 3. Next.js 适合什么类型的项目？

✅ **适合：**
- 电商网站
- 博客和内容网站
- 企业官网
- SaaS 应用
- 需要 SEO 的项目

❌ **可能不适合：**
- 纯客户端应用（可以用，但 React 就够了）
- 实时性要求极高的应用（如聊天应用）

## 下一步

1. 创建一个 Next.js 项目并运行
2. 尝试创建几个不同的页面
3. 实现一个简单的博客系统（列表页 + 详情页）
4. 添加 API 路由实现数据 CRUD
5. 部署到 Vercel

祝你学习愉快！🚀

