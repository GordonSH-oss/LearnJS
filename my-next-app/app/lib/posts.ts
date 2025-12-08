// 模拟的博客数据
export interface Post {
  id: number
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  author: string
  category: string
  readTime: string
}

const posts: Post[] = [
  {
    id: 1,
    slug: 'getting-started-with-nextjs',
    title: 'Getting Started with Next.js',
    excerpt: '学习如何创建你的第一个 Next.js 应用',
    content: `
# Getting Started with Next.js

Next.js 是一个强大的 React 框架，提供了开箱即用的服务端渲染、静态生成等功能。

## 为什么选择 Next.js？

1. **性能优异** - 自动代码分割和优化
2. **SEO 友好** - 服务端渲染提升搜索引擎可见性
3. **开发体验** - 热重载、TypeScript 支持
4. **零配置** - 无需复杂的 Webpack 配置

## 创建项目

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

就这么简单！你的 Next.js 应用已经运行在 http://localhost:3000
    `,
    date: '2024-01-15',
    author: 'Next.js 学习者',
    category: '入门教程',
    readTime: '5 分钟',
  },
  {
    id: 2,
    slug: 'understanding-ssg-and-ssr',
    title: 'Understanding SSG and SSR',
    excerpt: '深入理解静态生成和服务端渲染的区别',
    content: `
# Understanding SSG and SSR

在 Next.js 中，有多种渲染策略可供选择。

## 静态生成 (SSG)

静态生成在**构建时**生成 HTML。适用于：
- 博客文章
- 营销页面
- 帮助文档

\`\`\`typescript
export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}
\`\`\`

## 服务端渲染 (SSR)

服务端渲染在**每次请求时**生成 HTML。适用于：
- 用户个性化页面
- 实时数据展示
- 需要请求上下文的页面

两者各有优劣，选择合适的策略很重要！
    `,
    date: '2024-01-20',
    author: 'Next.js 学习者',
    category: '核心概念',
    readTime: '8 分钟',
  },
  {
    id: 3,
    slug: 'nextjs-app-router-guide',
    title: 'Next.js App Router 完全指南',
    excerpt: '全面了解 Next.js 13+ 的 App Router',
    content: `
# Next.js App Router 完全指南

App Router 是 Next.js 13 引入的新特性，基于 React Server Components。

## 核心概念

### Server Components
默认情况下，所有组件都是 Server Components：
- 在服务器上渲染
- 可以直接访问后端资源
- 不包含在客户端 JavaScript 包中

### Client Components
使用 \`'use client'\` 声明的组件：
- 可以使用 React Hooks
- 可以添加交互性
- 在客户端运行

## 文件约定

- \`page.tsx\` - 页面
- \`layout.tsx\` - 布局
- \`loading.tsx\` - 加载状态
- \`error.tsx\` - 错误处理
- \`not-found.tsx\` - 404 页面

这些约定让项目结构更清晰！
    `,
    date: '2024-02-01',
    author: 'Next.js 学习者',
    category: 'App Router',
    readTime: '12 分钟',
  },
  {
    id: 4,
    slug: 'server-actions-tutorial',
    title: 'Server Actions 教程',
    excerpt: '使用 Server Actions 简化表单处理',
    content: `
# Server Actions 教程

Server Actions 让你可以在 Server Components 中直接处理表单提交。

## 创建 Server Action

\`\`\`typescript
'use server'

export async function createPost(formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')
  
  // 保存到数据库
  await db.posts.create({ title, content })
  
  // 重新验证页面
  revalidatePath('/blog')
}
\`\`\`

## 在表单中使用

\`\`\`typescript
<form action={createPost}>
  <input name="title" />
  <textarea name="content" />
  <button type="submit">提交</button>
</form>
\`\`\`

无需 API 路由，直接调用服务器函数！
    `,
    date: '2024-02-10',
    author: 'Next.js 学习者',
    category: 'Server Actions',
    readTime: '10 分钟',
  },
  {
    id: 5,
    slug: 'optimizing-nextjs-performance',
    title: '优化 Next.js 性能',
    excerpt: '提升应用性能的最佳实践',
    content: `
# 优化 Next.js 性能

性能优化是构建优秀应用的关键。

## 图片优化

使用 Next.js Image 组件：
\`\`\`typescript
import Image from 'next/image'

<Image
  src="/photo.jpg"
  width={800}
  height={600}
  alt="照片"
  priority
/>
\`\`\`

## 代码分割

Next.js 自动进行代码分割，但你可以手动优化：

\`\`\`typescript
import dynamic from 'next/dynamic'

const DynamicComponent = dynamic(() => import('./Heavy'))
\`\`\`

## 缓存策略

合理使用缓存：
- \`force-cache\` - 静态数据
- \`no-store\` - 动态数据
- \`revalidate\` - 定期更新

性能优化是持续的过程！
    `,
    date: '2024-02-15',
    author: 'Next.js 学习者',
    category: '性能优化',
    readTime: '15 分钟',
  },
]

// 模拟 API 延迟
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// 获取所有文章
export async function getPosts(): Promise<Post[]> {
  await delay(100) // 模拟网络延迟
  return posts
}

// 根据 slug 获取单篇文章
export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  await delay(100)
  return posts.find((post) => post.slug === slug)
}

// 获取特定分类的文章
export async function getPostsByCategory(category: string): Promise<Post[]> {
  await delay(100)
  return posts.filter((post) => post.category === category)
}

// 获取最新文章
export async function getRecentPosts(limit: number = 3): Promise<Post[]> {
  await delay(100)
  return posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

