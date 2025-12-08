# Next.js App Router 详解

## 概述

App Router 是 Next.js 13 引入的新路由系统，基于 React Server Components。它提供了更强大的布局系统、更好的数据获取方式和改进的用户体验。

## 核心概念

### 1. Server Components vs Client Components

**Server Components（默认）**
- 在服务器上渲染
- 可以直接访问后端资源（数据库、文件系统）
- 不包含在客户端 JavaScript 包中
- 可以使用 async/await

```javascript
// app/page.js（Server Component）
async function getData() {
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return <div>{data.title}</div>
}
```

**Client Components**
- 在客户端渲染（也会在服务器预渲染）
- 可以使用 React Hooks（useState, useEffect 等）
- 可以使用浏览器 API
- 需要添加 `'use client'` 指令

```javascript
// app/counter.js（Client Component）
'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  
  return (
    <button onClick={() => setCount(count + 1)}>
      点击次数: {count}
    </button>
  )
}
```

### 2. 何时使用 Server Components vs Client Components

| 需求 | Server | Client |
|------|--------|--------|
| 获取数据 | ✅ | ❌ |
| 访问后端资源 | ✅ | ❌ |
| 保护敏感信息（API 密钥等） | ✅ | ❌ |
| 减少客户端 JavaScript | ✅ | ❌ |
| 添加交互性（onClick, onChange） | ❌ | ✅ |
| 使用 State 和 Lifecycle | ❌ | ✅ |
| 使用浏览器 API | ❌ | ✅ |
| 使用自定义 Hooks | ❌ | ✅ |

### 3. 组件组合

```javascript
// app/page.js（Server Component）
import ClientButton from './client-button'

async function getData() {
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  
  return (
    <div>
      <h1>{data.title}</h1>
      {/* Server Component 中使用 Client Component */}
      <ClientButton />
    </div>
  )
}
```

```javascript
// app/client-button.js（Client Component）
'use client'

import { useState } from 'react'

export default function ClientButton() {
  const [liked, setLiked] = useState(false)
  
  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? '❤️' : '🤍'}
    </button>
  )
}
```

## 文件约定

### 1. layout.js - 布局

布局在导航时保持状态，不重新渲染。

```javascript
// app/layout.js（根布局，必需）
export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <head>
        <title>我的网站</title>
      </head>
      <body>
        <header>
          <nav>导航栏</nav>
        </header>
        <main>{children}</main>
        <footer>页脚</footer>
      </body>
    </html>
  )
}
```

**嵌套布局**

```javascript
// app/dashboard/layout.js
export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <nav>仪表盘导航</nav>
      </aside>
      <main className="content">
        {children}
      </main>
    </div>
  )
}
```

### 2. page.js - 页面

```javascript
// app/page.js（首页）
export default function HomePage() {
  return <h1>欢迎来到首页</h1>
}

// app/about/page.js（关于页面）
export default function AboutPage() {
  return <h1>关于我们</h1>
}

// app/blog/[slug]/page.js（动态页面）
export default function BlogPost({ params }) {
  return <h1>文章: {params.slug}</h1>
}
```

### 3. loading.js - 加载状态

自动创建 Suspense 边界。

```javascript
// app/dashboard/loading.js
export default function Loading() {
  return (
    <div className="loading">
      <div className="spinner"></div>
      <p>加载中...</p>
    </div>
  )
}
```

**骨架屏示例**

```javascript
// app/blog/loading.js
export default function BlogLoading() {
  return (
    <div className="blog-skeleton">
      <div className="skeleton-header"></div>
      <div className="skeleton-content">
        <div className="skeleton-line"></div>
        <div className="skeleton-line"></div>
        <div className="skeleton-line"></div>
      </div>
    </div>
  )
}
```

### 4. error.js - 错误处理

必须是 Client Component。

```javascript
// app/dashboard/error.js
'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }) {
  useEffect(() => {
    // 记录错误到错误报告服务
    console.error('Dashboard error:', error)
  }, [error])
  
  return (
    <div className="error-container">
      <h2>出错了！</h2>
      <p>{error.message}</p>
      <button onClick={reset}>重试</button>
    </div>
  )
}
```

**全局错误处理**

```javascript
// app/global-error.js
'use client'

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <h2>应用出错了！</h2>
        <p>{error.message}</p>
        <button onClick={reset}>重试</button>
      </body>
    </html>
  )
}
```

### 5. not-found.js - 404 页面

```javascript
// app/not-found.js
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>页面未找到</h2>
      <p>抱歉，您访问的页面不存在。</p>
      <Link href="/">返回首页</Link>
    </div>
  )
}
```

**触发 404**

```javascript
// app/blog/[id]/page.js
import { notFound } from 'next/navigation'

async function getPost(id) {
  const res = await fetch(`https://api.example.com/posts/${id}`)
  if (!res.ok) return null
  return res.json()
}

export default async function BlogPost({ params }) {
  const post = await getPost(params.id)
  
  if (!post) {
    notFound() // 触发 404
  }
  
  return <article>{post.content}</article>
}
```

### 6. template.js - 模板

类似 layout，但每次导航都重新渲染。

```javascript
// app/template.js
export default function Template({ children }) {
  return (
    <div className="template-wrapper">
      {children}
    </div>
  )
}
```

**Layout vs Template**

```javascript
// Layout - 保持状态，不重新渲染
// app/layout.js
export default function Layout({ children }) {
  return (
    <div>
      <AnimatedSidebar /> {/* 导航时保持动画状态 */}
      {children}
    </div>
  )
}

// Template - 每次导航都重新渲染
// app/template.js
export default function Template({ children }) {
  return (
    <div>
      <PageTransition /> {/* 每次导航都触发新动画 */}
      {children}
    </div>
  )
}
```

### 7. default.js - 默认页面

用于平行路由的回退。

```javascript
// app/@modal/default.js
export default function Default() {
  return null
}
```

## 高级功能

### 1. 路由组 (Route Groups)

使用括号创建路由组，不影响 URL。

```
app/
├── (marketing)/
│   ├── layout.js
│   ├── about/
│   │   └── page.js     → /about
│   └── contact/
│       └── page.js     → /contact
└── (shop)/
    ├── layout.js
    ├── products/
    │   └── page.js     → /products
    └── cart/
        └── page.js     → /cart
```

```javascript
// app/(marketing)/layout.js
export default function MarketingLayout({ children }) {
  return (
    <div className="marketing">
      <nav>营销页面导航</nav>
      {children}
    </div>
  )
}

// app/(shop)/layout.js
export default function ShopLayout({ children }) {
  return (
    <div className="shop">
      <nav>商店导航</nav>
      <ShoppingCart />
      {children}
    </div>
  )
}
```

### 2. 平行路由 (Parallel Routes)

同时渲染多个页面。

```
app/
├── layout.js
├── page.js
├── @team/
│   └── page.js
└── @analytics/
    └── page.js
```

```javascript
// app/layout.js
export default function Layout({ children, team, analytics }) {
  return (
    <div>
      <div>{children}</div>
      <div className="dashboard">
        <section>{team}</section>
        <section>{analytics}</section>
      </div>
    </div>
  )
}
```

**条件渲染平行路由**

```javascript
// app/layout.js
export default function Layout({ children, admin, user }) {
  const isAdmin = checkIsAdmin()
  
  return (
    <div>
      {children}
      {isAdmin ? admin : user}
    </div>
  )
}
```

### 3. 拦截路由 (Intercepting Routes)

拦截其他路由的导航。

```
app/
├── feed/
│   └── page.js
├── photo/
│   └── [id]/
│       └── page.js         → /photo/123（直接访问）
└── (..)photo/
    └── [id]/
        └── page.js         → 从 /feed 访问时（模态框）
```

**拦截约定：**
- `(.)` - 匹配同级
- `(..)` - 匹配上一级
- `(..)(..)` - 匹配上两级
- `(...)` - 匹配根目录

```javascript
// app/feed/page.js
import Link from 'next/link'

export default function Feed() {
  return (
    <div>
      {photos.map(photo => (
        <Link key={photo.id} href={`/photo/${photo.id}`}>
          <img src={photo.url} alt={photo.title} />
        </Link>
      ))}
    </div>
  )
}

// app/(..)photo/[id]/page.js（拦截路由，显示模态框）
import Modal from '@/components/modal'

export default function PhotoModal({ params }) {
  return (
    <Modal>
      <img src={`/photos/${params.id}`} />
    </Modal>
  )
}

// app/photo/[id]/page.js（直接访问时的完整页面）
export default function PhotoPage({ params }) {
  return (
    <div className="photo-page">
      <img src={`/photos/${params.id}`} />
      <h1>照片详情</h1>
    </div>
  )
}
```

### 4. 私有文件夹

使用下划线 `_` 前缀创建私有文件夹。

```
app/
├── _lib/           # 私有，不会成为路由
│   └── utils.js
├── _components/    # 私有，不会成为路由
│   └── button.js
└── dashboard/
    └── page.js     → /dashboard
```

## 数据获取

### 1. Server Components 中获取数据

```javascript
// app/blog/page.js
async function getPosts() {
  const res = await fetch('https://api.example.com/posts', {
    // 静态生成（默认）
    cache: 'force-cache',
    
    // 或每次请求都获取
    // cache: 'no-store',
    
    // 或增量静态再生成
    // next: { revalidate: 60 },
  })
  return res.json()
}

export default async function BlogPage() {
  const posts = await getPosts()
  
  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
        </article>
      ))}
    </div>
  )
}
```

### 2. 并行数据获取

```javascript
// app/page.js
async function getUser() {
  const res = await fetch('https://api.example.com/user')
  return res.json()
}

async function getPosts() {
  const res = await fetch('https://api.example.com/posts')
  return res.json()
}

export default async function Page() {
  // 并行获取
  const [user, posts] = await Promise.all([
    getUser(),
    getPosts(),
  ])
  
  return (
    <div>
      <h1>欢迎，{user.name}！</h1>
      <PostsList posts={posts} />
    </div>
  )
}
```

### 3. Streaming 和 Suspense

```javascript
// app/dashboard/page.js
import { Suspense } from 'react'

async function RecentSales() {
  const sales = await getSales()
  return <SalesChart data={sales} />
}

async function RecentUsers() {
  const users = await getUsers()
  return <UsersList users={users} />
}

export default function Dashboard() {
  return (
    <div>
      <h1>仪表盘</h1>
      
      {/* 并行流式传输 */}
      <div className="grid">
        <Suspense fallback={<ChartSkeleton />}>
          <RecentSales />
        </Suspense>
        
        <Suspense fallback={<ListSkeleton />}>
          <RecentUsers />
        </Suspense>
      </div>
    </div>
  )
}
```

## 元数据和 SEO

### 1. 静态元数据

```javascript
// app/page.js
export const metadata = {
  title: '首页',
  description: '欢迎来到我的网站',
  keywords: ['Next.js', 'React', '博客'],
  authors: [{ name: '作者名' }],
  openGraph: {
    title: '首页',
    description: '欢迎来到我的网站',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: '首页',
    description: '欢迎来到我的网站',
    images: ['/twitter-image.jpg'],
  },
}

export default function Page() {
  return <h1>首页</h1>
}
```

### 2. 动态元数据

```javascript
// app/blog/[id]/page.js
export async function generateMetadata({ params }) {
  const post = await getPost(params.id)
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  }
}

export default async function BlogPost({ params }) {
  const post = await getPost(params.id)
  return <article>{post.content}</article>
}
```

### 3. 继承和合并元数据

```javascript
// app/layout.js（根布局）
export const metadata = {
  title: {
    default: '我的网站',
    template: '%s | 我的网站', // %s 会被子页面的 title 替换
  },
  description: '默认描述',
}

// app/blog/page.js
export const metadata = {
  title: '博客', // 最终显示: "博客 | 我的网站"
  description: '我的博客文章',
}
```

## 导航

### 1. Link 组件

```javascript
import Link from 'next/link'

export default function Nav() {
  return (
    <nav>
      <Link href="/">首页</Link>
      <Link href="/about">关于</Link>
      
      {/* 预取控制 */}
      <Link href="/dashboard" prefetch={false}>
        仪表盘
      </Link>
      
      {/* 滚动控制 */}
      <Link href="/blog#comments" scroll={false}>
        评论
      </Link>
    </nav>
  )
}
```

### 2. useRouter Hook

```javascript
'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()
  
  return (
    <>
      <button onClick={() => router.push('/dashboard')}>
        前往仪表盘
      </button>
      <button onClick={() => router.back()}>
        返回
      </button>
      <button onClick={() => router.refresh()}>
        刷新
      </button>
    </>
  )
}
```

### 3. usePathname 和 useSearchParams

```javascript
'use client'

import { usePathname, useSearchParams } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  return (
    <nav>
      <p>当前路径: {pathname}</p>
      <p>查询参数: {searchParams.get('page')}</p>
      
      <Link 
        href="/"
        className={pathname === '/' ? 'active' : ''}
      >
        首页
      </Link>
    </nav>
  )
}
```

## 最佳实践

### 1. 组件组织

```
app/
├── _components/       # 共享组件
│   ├── button.tsx
│   └── card.tsx
├── _lib/              # 工具函数
│   ├── db.ts
│   └── utils.ts
├── (marketing)/       # 路由组
│   ├── layout.tsx
│   └── page.tsx
└── dashboard/
    ├── _components/   # 仪表盘专用组件
    ├── layout.tsx
    └── page.tsx
```

### 2. 数据获取策略

```javascript
// ✅ 默认使用静态生成
async function getData() {
  return await fetch('...', { cache: 'force-cache' })
}

// ✅ 需要实时数据时使用动态渲染
async function getRealTimeData() {
  return await fetch('...', { cache: 'no-store' })
}

// ✅ 使用 ISR 平衡性能和新鲜度
async function getNewsData() {
  return await fetch('...', { next: { revalidate: 60 } })
}
```

### 3. 错误边界

```javascript
// 为重要路由添加错误处理
app/
├── dashboard/
│   ├── error.tsx       ✓
│   ├── loading.tsx     ✓
│   └── page.tsx
```

App Router 为 Next.js 应用提供了更强大和灵活的架构！🚀

