# Next.js 实用示例代码集合

本文档包含各种 Next.js 开发中的实用代码示例。

## 1. 创建 Next.js 项目

### 使用 create-next-app

```bash
# 创建新项目（交互式）
npx create-next-app@latest my-next-app

# 使用特定模板
npx create-next-app@latest my-next-app --typescript
npx create-next-app@latest my-next-app --tailwind
npx create-next-app@latest my-next-app --app --typescript --tailwind

# 进入项目并启动
cd my-next-app
npm run dev
```

### 项目配置选项

```
✔ Would you like to use TypeScript? … Yes
✔ Would you like to use ESLint? … Yes
✔ Would you like to use Tailwind CSS? … Yes
✔ Would you like to use `src/` directory? … No
✔ Would you like to use App Router? … Yes
✔ Would you like to customize the default import alias? … No
```

## 2. Pages Router 示例

### 简单博客系统

```javascript
// pages/index.js - 首页
import Link from 'next/link'

export default function Home({ posts }) {
  return (
    <div>
      <h1>博客首页</h1>
      <div className="posts">
        {posts.map(post => (
          <article key={post.id}>
            <h2>
              <Link href={`/blog/${post.id}`}>
                {post.title}
              </Link>
            </h2>
            <p>{post.excerpt}</p>
            <time>{post.date}</time>
          </article>
        ))}
      </div>
    </div>
  )
}

export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts')
  const posts = await res.json()
  
  return {
    props: { posts },
    revalidate: 60, // ISR: 每60秒重新生成
  }
}
```

```javascript
// pages/blog/[id].js - 博客详情页
import { useRouter } from 'next/router'
import Head from 'next/head'

export default function BlogPost({ post }) {
  const router = useRouter()
  
  if (router.isFallback) {
    return <div>加载中...</div>
  }
  
  return (
    <>
      <Head>
        <title>{post.title} - 我的博客</title>
        <meta name="description" content={post.excerpt} />
      </Head>
      
      <article>
        <h1>{post.title}</h1>
        <time>{post.date}</time>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </>
  )
}

export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts')
  const posts = await res.json()
  
  const paths = posts.map(post => ({
    params: { id: post.id.toString() }
  }))
  
  return {
    paths,
    fallback: true, // 或 'blocking'
  }
}

export async function getStaticProps({ params }) {
  const res = await fetch(`https://api.example.com/posts/${params.id}`)
  const post = await res.json()
  
  if (!post) {
    return {
      notFound: true,
    }
  }
  
  return {
    props: { post },
    revalidate: 60,
  }
}
```

### 用户认证示例

```javascript
// pages/api/auth/login.js
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  
  const { email, password } = req.body
  
  // 查找用户（这里简化，实际应该查数据库）
  const user = await findUserByEmail(email)
  
  if (!user) {
    return res.status(401).json({ error: '邮箱或密码错误' })
  }
  
  // 验证密码
  const isValid = await bcrypt.compare(password, user.password)
  
  if (!isValid) {
    return res.status(401).json({ error: '邮箱或密码错误' })
  }
  
  // 生成 JWT
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
  
  res.status(200).json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    token,
  })
}
```

```javascript
// pages/dashboard.js - 受保护的页面
export default function Dashboard({ user }) {
  return (
    <div>
      <h1>欢迎，{user.name}！</h1>
      <p>这是您的仪表盘</p>
    </div>
  )
}

export async function getServerSideProps({ req, res }) {
  // 从 cookie 获取 token
  const token = req.cookies.token
  
  if (!token) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
  
  // 验证 token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await getUserById(decoded.userId)
    
    return {
      props: { user },
    }
  } catch (error) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
}
```

### 表单提交示例

```javascript
// pages/contact.js
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('')
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('发送中...')
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      if (res.ok) {
        setStatus('发送成功！')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('发送失败，请重试')
      }
    } catch (error) {
      setStatus('发送失败，请重试')
    }
  }
  
  return (
    <div>
      <h1>联系我们</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="姓名"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="邮箱"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <textarea
          placeholder="留言"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
        />
        <button type="submit">发送</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  )
}
```

```javascript
// pages/api/contact.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  
  const { name, email, message } = req.body
  
  // 验证
  if (!name || !email || !message) {
    return res.status(400).json({ error: '所有字段都是必填的' })
  }
  
  // 发送邮件（示例）
  try {
    await sendEmail({
      to: 'admin@example.com',
      subject: `来自 ${name} 的新留言`,
      text: `邮箱: ${email}\n\n${message}`,
    })
    
    res.status(200).json({ message: '发送成功' })
  } catch (error) {
    res.status(500).json({ error: '发送失败' })
  }
}
```

## 3. App Router 示例

### 博客应用（App Router）

```javascript
// app/layout.js - 根布局
import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: {
    default: '我的博客',
    template: '%s | 我的博客',
  },
  description: '分享技术文章和生活随笔',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <header>
          <nav>
            <Link href="/">首页</Link>
            <Link href="/blog">博客</Link>
            <Link href="/about">关于</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>&copy; 2024 我的博客</p>
        </footer>
      </body>
    </html>
  )
}
```

```javascript
// app/page.js - 首页
import Link from 'next/link'

async function getFeaturedPosts() {
  const res = await fetch('https://api.example.com/posts/featured', {
    next: { revalidate: 300 }, // 5分钟重新验证
  })
  return res.json()
}

export default async function HomePage() {
  const posts = await getFeaturedPosts()
  
  return (
    <div>
      <h1>欢迎来到我的博客</h1>
      <section>
        <h2>精选文章</h2>
        <div className="posts-grid">
          {posts.map(post => (
            <article key={post.id}>
              <img src={post.coverImage} alt={post.title} />
              <h3>
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
```

```javascript
// app/blog/page.js - 博客列表
import { Suspense } from 'react'
import PostsList from './_components/posts-list'
import PostsLoading from './_components/posts-loading'

export const metadata = {
  title: '博客',
  description: '浏览所有文章',
}

export default function BlogPage() {
  return (
    <div>
      <h1>博客文章</h1>
      <Suspense fallback={<PostsLoading />}>
        <PostsList />
      </Suspense>
    </div>
  )
}
```

```javascript
// app/blog/_components/posts-list.js
async function getPosts() {
  const res = await fetch('https://api.example.com/posts')
  return res.json()
}

export default async function PostsList() {
  const posts = await getPosts()
  
  return (
    <div className="posts">
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <time>{post.date}</time>
          <p>{post.excerpt}</p>
          <a href={`/blog/${post.slug}`}>阅读更多 →</a>
        </article>
      ))}
    </div>
  )
}
```

```javascript
// app/blog/[slug]/page.js - 博客详情
import { notFound } from 'next/navigation'

async function getPost(slug) {
  const res = await fetch(`https://api.example.com/posts/${slug}`, {
    next: { revalidate: 60 },
  })
  
  if (!res.ok) return null
  return res.json()
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug)
  
  if (!post) return {}
  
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
  const post = await getPost(params.slug)
  
  if (!post) {
    notFound()
  }
  
  return (
    <article>
      <header>
        <h1>{post.title}</h1>
        <time>{post.date}</time>
        <p>作者：{post.author}</p>
      </header>
      <img src={post.coverImage} alt={post.title} />
      <div 
        className="content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  )
}
```

### 电商产品列表（带搜索和筛选）

```javascript
// app/products/page.js
import { Suspense } from 'react'
import ProductsList from './_components/products-list'
import SearchBar from './_components/search-bar'
import Filters from './_components/filters'

export default function ProductsPage({ searchParams }) {
  const query = searchParams.q || ''
  const category = searchParams.category || ''
  
  return (
    <div>
      <h1>产品列表</h1>
      <SearchBar />
      <div className="layout">
        <aside>
          <Filters />
        </aside>
        <main>
          <Suspense fallback={<div>加载中...</div>}>
            <ProductsList query={query} category={category} />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
```

```javascript
// app/products/_components/search-bar.js
'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  
  const handleSubmit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams(searchParams)
    if (query) {
      params.set('q', query)
    } else {
      params.delete('q')
    }
    router.push(`/products?${params.toString()}`)
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="search"
        placeholder="搜索产品..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">搜索</button>
    </form>
  )
}
```

```javascript
// app/products/_components/products-list.js
async function getProducts(query, category) {
  const params = new URLSearchParams()
  if (query) params.set('q', query)
  if (category) params.set('category', category)
  
  const res = await fetch(
    `https://api.example.com/products?${params.toString()}`,
    { cache: 'no-store' } // 动态数据
  )
  return res.json()
}

export default async function ProductsList({ query, category }) {
  const products = await getProducts(query, category)
  
  if (products.length === 0) {
    return <p>没有找到产品</p>
  }
  
  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p className="price">¥{product.price}</p>
          <button>加入购物车</button>
        </div>
      ))}
    </div>
  )
}
```

### Server Actions 示例（表单处理）

```javascript
// app/actions.js
'use server'

import { revalidatePath } from 'next/cache'

export async function createPost(formData) {
  const title = formData.get('title')
  const content = formData.get('content')
  
  // 验证
  if (!title || !content) {
    return { error: '标题和内容不能为空' }
  }
  
  // 保存到数据库
  try {
    const post = await db.posts.create({
      title,
      content,
      createdAt: new Date(),
    })
    
    // 重新验证路径
    revalidatePath('/blog')
    
    return { success: true, postId: post.id }
  } catch (error) {
    return { error: '创建失败' }
  }
}

export async function deletePost(postId) {
  try {
    await db.posts.delete(postId)
    revalidatePath('/blog')
    return { success: true }
  } catch (error) {
    return { error: '删除失败' }
  }
}
```

```javascript
// app/blog/new/page.js
import { createPost } from '@/app/actions'
import { redirect } from 'next/navigation'

export default function NewPost() {
  async function handleSubmit(formData) {
    'use server'
    
    const result = await createPost(formData)
    
    if (result.success) {
      redirect(`/blog/${result.postId}`)
    }
  }
  
  return (
    <form action={handleSubmit}>
      <h1>新建文章</h1>
      <input
        type="text"
        name="title"
        placeholder="标题"
        required
      />
      <textarea
        name="content"
        placeholder="内容"
        required
      />
      <button type="submit">发布</button>
    </form>
  )
}
```

### 使用 Streaming 的仪表盘

```javascript
// app/dashboard/page.js
import { Suspense } from 'react'

async function Revenue() {
  const data = await fetchRevenue()
  return <RevenueChart data={data} />
}

async function Sales() {
  const data = await fetchSales()
  return <SalesChart data={data} />
}

async function Users() {
  const data = await fetchUsers()
  return <UsersTable data={data} />
}

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1>仪表盘</h1>
      
      <div className="grid">
        <Suspense fallback={<ChartSkeleton />}>
          <Revenue />
        </Suspense>
        
        <Suspense fallback={<ChartSkeleton />}>
          <Sales />
        </Suspense>
        
        <Suspense fallback={<TableSkeleton />}>
          <Users />
        </Suspense>
      </div>
    </div>
  )
}
```

## 4. 常用工具函数

### 环境变量配置

```javascript
// .env.local
DATABASE_URL=postgresql://localhost:5432/mydb
NEXT_PUBLIC_API_URL=https://api.example.com
JWT_SECRET=your-secret-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000

// 使用环境变量
// 服务器端
const dbUrl = process.env.DATABASE_URL

// 客户端（必须以 NEXT_PUBLIC_ 开头）
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

### Next.js 配置文件

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // 图片域名白名单
  images: {
    domains: ['example.com', 'cdn.example.com'],
  },
  
  // 重定向
  async redirects() {
    return [
      {
        source: '/old-blog/:slug',
        destination: '/blog/:slug',
        permanent: true,
      },
    ]
  },
  
  // 重写
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://api.example.com/:path*',
      },
    ]
  },
  
  // 自定义 headers
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

这些示例涵盖了 Next.js 开发中的大部分常见场景，可以直接在项目中使用或根据需求修改！🚀

