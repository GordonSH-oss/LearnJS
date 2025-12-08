# Next.js 路由系统详解

## 概述

Next.js 提供了两种路由系统：
1. **Pages Router** - 传统路由系统（Next.js 12 及更早版本）
2. **App Router** - 新路由系统（Next.js 13+，基于 React Server Components）

## Pages Router（传统路由）

### 1. 基础路由

文件系统直接映射为路由：

```
pages/
├── index.js          → /
├── about.js          → /about
├── contact.js        → /contact
└── blog/
    ├── index.js      → /blog
    └── post.js       → /blog/post
```

**示例：创建 About 页面**

```javascript
// pages/about.js
export default function About() {
  return (
    <div>
      <h1>关于我们</h1>
      <p>这是关于页面</p>
    </div>
  )
}
```

### 2. 动态路由

使用方括号 `[param]` 创建动态路由：

```
pages/
├── blog/
│   └── [id].js       → /blog/1, /blog/2, /blog/abc
├── user/
│   └── [username]/
│       └── profile.js → /user/john/profile
```

**示例：博客详情页**

```javascript
// pages/blog/[id].js
import { useRouter } from 'next/router'

export default function BlogPost() {
  const router = useRouter()
  const { id } = router.query
  
  return (
    <div>
      <h1>博客文章 #{id}</h1>
    </div>
  )
}
```

### 3. 捕获所有路由

使用 `[...param]` 捕获多层路径：

```
pages/
└── docs/
    └── [...slug].js  → /docs/a, /docs/a/b, /docs/a/b/c
```

**示例：文档路由**

```javascript
// pages/docs/[...slug].js
import { useRouter } from 'next/router'

export default function Docs() {
  const router = useRouter()
  const { slug } = router.query
  // slug 是数组: ['a', 'b', 'c'] for /docs/a/b/c
  
  return (
    <div>
      <h1>文档路径: {slug?.join(' / ')}</h1>
    </div>
  )
}
```

### 4. 可选捕获所有路由

使用 `[[...param]]` 使捕获路由变为可选：

```
pages/
└── shop/
    └── [[...category]].js  → /shop, /shop/clothes, /shop/clothes/mens
```

```javascript
// pages/shop/[[...category]].js
export default function Shop({ category }) {
  if (!category) {
    return <h1>所有商品</h1>
  }
  
  return <h1>分类: {category.join(' > ')}</h1>
}
```

### 5. 路由导航

**使用 Link 组件**

```javascript
import Link from 'next/link'

export default function Nav() {
  return (
    <nav>
      <Link href="/">首页</Link>
      <Link href="/about">关于</Link>
      <Link href="/blog/123">博客 #123</Link>
      
      {/* 带查询参数 */}
      <Link href={{ pathname: '/blog', query: { page: 2 } }}>
        博客第2页
      </Link>
    </nav>
  )
}
```

**编程式导航**

```javascript
import { useRouter } from 'next/router'

export default function LoginButton() {
  const router = useRouter()
  
  const handleLogin = async () => {
    // 登录逻辑...
    await login()
    
    // 导航到首页
    router.push('/')
    
    // 或者替换历史记录（不能后退）
    router.replace('/dashboard')
    
    // 返回上一页
    router.back()
  }
  
  return <button onClick={handleLogin}>登录</button>
}
```

### 6. 浅层路由（Shallow Routing）

更新 URL 但不重新运行 `getServerSideProps` 或 `getStaticProps`：

```javascript
import { useRouter } from 'next/router'

export default function Page() {
  const router = useRouter()
  
  const updateQuery = () => {
    // 只更新 URL，不触发数据重新获取
    router.push('/?counter=10', undefined, { shallow: true })
  }
  
  return <button onClick={updateQuery}>更新计数</button>
}
```

## App Router（新路由系统）

### 1. 文件约定

App Router 使用特殊的文件名约定：

```
app/
├── layout.js         # 布局（必需）
├── page.js           # 页面
├── loading.js        # 加载状态
├── error.js          # 错误处理
├── not-found.js      # 404 页面
└── template.js       # 模板（每次导航都重新渲染）
```

### 2. 基础路由结构

```
app/
├── layout.js         → 根布局
├── page.js           → / (首页)
├── about/
│   └── page.js       → /about
└── blog/
    ├── page.js       → /blog
    └── [id]/
        └── page.js   → /blog/[id]
```

### 3. Layout（布局）

布局在导航时保持状态，不会重新渲染：

```javascript
// app/layout.js (根布局，必需)
export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <header>
          <nav>全局导航</nav>
        </header>
        {children}
        <footer>全局页脚</footer>
      </body>
    </html>
  )
}
```

**嵌套布局**

```javascript
// app/blog/layout.js
export default function BlogLayout({ children }) {
  return (
    <div>
      <aside>博客侧边栏</aside>
      <main>{children}</main>
    </div>
  )
}
```

### 4. Page（页面）

```javascript
// app/page.js
export default function HomePage() {
  return <h1>首页</h1>
}

// app/blog/page.js
export default function BlogPage() {
  return <h1>博客列表</h1>
}

// app/blog/[id]/page.js
export default function BlogPost({ params }) {
  return <h1>博客文章 #{params.id}</h1>
}
```

### 5. Loading（加载状态）

自动创建 Suspense 边界：

```javascript
// app/blog/loading.js
export default function Loading() {
  return (
    <div>
      <p>加载中...</p>
      <div className="spinner" />
    </div>
  )
}
```

### 6. Error（错误处理）

必须是客户端组件：

```javascript
// app/blog/error.js
'use client'

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>出错了！</h2>
      <p>{error.message}</p>
      <button onClick={reset}>重试</button>
    </div>
  )
}
```

### 7. Not Found（404 页面）

```javascript
// app/not-found.js
export default function NotFound() {
  return (
    <div>
      <h2>404 - 页面未找到</h2>
      <p>抱歉，您访问的页面不存在</p>
    </div>
  )
}

// 在页面中触发 404
// app/blog/[id]/page.js
import { notFound } from 'next/navigation'

export default async function BlogPost({ params }) {
  const post = await getPost(params.id)
  
  if (!post) {
    notFound() // 显示 404 页面
  }
  
  return <article>{post.content}</article>
}
```

### 8. 路由组

使用括号 `(name)` 创建路由组（不影响 URL）：

```
app/
├── (marketing)/
│   ├── layout.js     # 营销页面布局
│   ├── about/
│   │   └── page.js   → /about
│   └── contact/
│       └── page.js   → /contact
└── (shop)/
    ├── layout.js     # 商店页面布局
    ├── products/
    │   └── page.js   → /products
    └── cart/
        └── page.js   → /cart
```

### 9. 平行路由

同时渲染多个页面：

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
    <>
      {children}
      <section>{team}</section>
      <section>{analytics}</section>
    </>
  )
}
```

### 10. 拦截路由

拦截其他路由的导航：

```
app/
├── feed/
│   └── page.js
├── photo/
│   └── [id]/
│       └── page.js       → /photo/123
└── (..)photo/
    └── [id]/
        └── page.js       # 从 /feed 访问时显示此页面
```

拦截约定：
- `(.)` - 匹配同级
- `(..)` - 匹配上一级
- `(..)(..)` - 匹配上两级
- `(...)` - 匹配根目录

### 11. 导航

**Link 组件**

```javascript
import Link from 'next/link'

export default function Nav() {
  return (
    <nav>
      <Link href="/">首页</Link>
      <Link href="/about">关于</Link>
      
      {/* 预取行为 */}
      <Link href="/dashboard" prefetch={false}>
        仪表盘（不预取）
      </Link>
    </nav>
  )
}
```

**useRouter Hook**

```javascript
'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()
  
  return (
    <>
      <button onClick={() => router.push('/dashboard')}>
        前进
      </button>
      <button onClick={() => router.back()}>
        后退
      </button>
      <button onClick={() => router.refresh()}>
        刷新
      </button>
    </>
  )
}
```

**usePathname 和 useSearchParams**

```javascript
'use client'

import { usePathname, useSearchParams } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  return (
    <nav>
      <p>当前路径: {pathname}</p>
      <p>查询参数: {searchParams.get('query')}</p>
    </nav>
  )
}
```

## 路由最佳实践

### 1. 选择合适的路由系统

- **新项目**: 优先使用 App Router
- **现有项目**: 可以逐步迁移到 App Router
- **简单项目**: Pages Router 足够

### 2. 合理使用布局

```javascript
// 共享布局减少重复代码
// app/(dashboard)/layout.js
export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard">
      <Sidebar />
      <main>{children}</main>
    </div>
  )
}
```

### 3. 优化导航性能

```javascript
// 关键页面启用预取
<Link href="/important" prefetch={true}>
  重要页面
</Link>

// 非关键页面禁用预取
<Link href="/rarely-visited" prefetch={false}>
  不常访问的页面
</Link>
```

### 4. 正确处理加载和错误状态

```javascript
// 每个重要路由都应该有 loading.js 和 error.js
app/
└── dashboard/
    ├── layout.js
    ├── page.js
    ├── loading.js    ✓
    └── error.js      ✓
```

### 5. 使用路由组组织代码

```javascript
// 按功能而非 URL 组织代码
app/
├── (auth)/
│   ├── login/
│   └── register/
└── (dashboard)/
    ├── profile/
    └── settings/
```

## 总结

| 特性 | Pages Router | App Router |
|------|--------------|------------|
| **文件位置** | pages/ | app/ |
| **路由文件** | index.js, about.js | page.js |
| **布局** | _app.js | layout.js |
| **加载状态** | 手动实现 | loading.js |
| **错误处理** | _error.js | error.js |
| **数据获取** | getServerSideProps | Server Components |
| **客户端组件** | 默认 | 需要 'use client' |
| **嵌套布局** | 需手动实现 | 原生支持 |

掌握 Next.js 路由系统是构建高效应用的基础！🎯

