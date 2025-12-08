import React, { useState } from 'react'
import './NextJsExamples.css'

/**
 * Next.js 代码示例组件
 * 
 * 这个组件展示了 Next.js 中常见的代码模式和概念
 * 注意：这些是示例代码，在纯 React 项目中无法直接运行
 * 但可以帮助你理解 Next.js 的代码结构
 */
export default function NextJsExamples() {
  const [activeTab, setActiveTab] = useState('pages-router')

  const examples = {
    'pages-router': {
      title: 'Pages Router 示例',
      description: '传统的 Next.js 路由系统',
      code: `// pages/blog/[id].js
// 这是一个动态路由页面

export default function BlogPost({ post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <time>{post.date}</time>
      <div>{post.content}</div>
    </article>
  )
}

// getStaticProps - 静态生成 (SSG)
// 在构建时运行，生成静态 HTML
export async function getStaticProps({ params }) {
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`)
  const post = await res.json()
  
  return {
    props: { post },
    revalidate: 60, // ISR: 每60秒重新生成
  }
}

// getStaticPaths - 预生成路径
// 指定哪些动态路由需要预先生成
export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts')
  const posts = await res.json()
  
  const paths = posts.map(post => ({
    params: { id: post.id.toString() }
  }))
  
  return {
    paths,
    fallback: 'blocking', // 其他路径在首次请求时生成
  }
}`,
    },
    'ssr': {
      title: '服务端渲染 (SSR)',
      description: '每次请求时在服务器端获取数据',
      code: `// pages/dashboard.js
// 服务端渲染示例

export default function Dashboard({ user, stats }) {
  return (
    <div>
      <h1>欢迎，{user.name}！</h1>
      <div className="stats">
        <div>访问次数：{stats.visits}</div>
        <div>文章数：{stats.posts}</div>
      </div>
    </div>
  )
}

// getServerSideProps - 每次请求时运行
// 适用于需要实时数据的页面
export async function getServerSideProps({ req, res }) {
  // 从 cookie 获取认证信息
  const token = req.cookies.token
  
  if (!token) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
  
  // 获取用户数据
  const userRes = await fetch('https://api.example.com/user', {
    headers: { Authorization: \`Bearer \${token}\` },
  })
  const user = await userRes.json()
  
  // 获取统计数据
  const statsRes = await fetch(\`https://api.example.com/stats/\${user.id}\`)
  const stats = await statsRes.json()
  
  // 设置缓存头
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )
  
  return {
    props: { user, stats },
  }
}`,
    },
    'api-routes': {
      title: 'API 路由',
      description: '创建后端 API 端点',
      code: `// pages/api/posts/[id].js
// Next.js API 路由示例

export default async function handler(req, res) {
  const { id } = req.query
  const { method } = req
  
  switch (method) {
    case 'GET':
      // 获取文章
      try {
        const post = await db.posts.findById(id)
        
        if (!post) {
          return res.status(404).json({ error: '文章不存在' })
        }
        
        res.status(200).json({ post })
      } catch (error) {
        res.status(500).json({ error: '服务器错误' })
      }
      break
      
    case 'PUT':
      // 更新文章
      try {
        const { title, content } = req.body
        
        const updatedPost = await db.posts.update(id, {
          title,
          content,
          updatedAt: new Date(),
        })
        
        res.status(200).json({ post: updatedPost })
      } catch (error) {
        res.status(500).json({ error: '更新失败' })
      }
      break
      
    case 'DELETE':
      // 删除文章
      try {
        await db.posts.delete(id)
        res.status(200).json({ message: '删除成功' })
      } catch (error) {
        res.status(500).json({ error: '删除失败' })
      }
      break
      
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
      res.status(405).end(\`Method \${method} Not Allowed\`)
  }
}`,
    },
    'app-router': {
      title: 'App Router (Server Component)',
      description: 'Next.js 13+ 新路由系统',
      code: `// app/blog/[slug]/page.js
// Server Component - 默认在服务器端运行

import { notFound } from 'next/navigation'

// 获取文章数据的函数
async function getPost(slug) {
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`, {
    // 缓存策略
    next: { revalidate: 60 }, // 60秒后重新验证
    // cache: 'no-store', // 不缓存（动态数据）
    // cache: 'force-cache', // 永久缓存（静态数据）
  })
  
  if (!res.ok) return null
  return res.json()
}

// 生成动态元数据（SEO）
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

// 页面组件 - Server Component
export default async function BlogPost({ params }) {
  // 在 Server Component 中可以直接使用 async/await
  const post = await getPost(params.slug)
  
  if (!post) {
    notFound() // 触发 404 页面
  }
  
  return (
    <article>
      <header>
        <h1>{post.title}</h1>
        <time>{post.date}</time>
      </header>
      <img src={post.coverImage} alt={post.title} />
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  )
}`,
    },
    'client-component': {
      title: 'App Router (Client Component)',
      description: '需要交互性的客户端组件',
      code: `// app/components/LikeButton.jsx
// Client Component - 需要用户交互

'use client' // 声明这是客户端组件

import { useState } from 'react'

export default function LikeButton({ postId, initialLikes }) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  const handleLike = async () => {
    if (isLoading) return
    
    setIsLoading(true)
    
    try {
      const res = await fetch(\`/api/posts/\${postId}/like\`, {
        method: 'POST',
      })
      
      if (res.ok) {
        setLikes(likes + (isLiked ? -1 : 1))
        setIsLiked(!isLiked)
      }
    } catch (error) {
      console.error('点赞失败:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <button
      onClick={handleLike}
      disabled={isLoading}
      className={\`like-button \${isLiked ? 'liked' : ''}\`}
    >
      {isLiked ? '❤️' : '🤍'} {likes}
    </button>
  )
}

// 在 Server Component 中使用
// app/blog/[slug]/page.js
import LikeButton from '@/components/LikeButton'

export default async function BlogPost({ params }) {
  const post = await getPost(params.slug)
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
      
      {/* Server Component 中嵌入 Client Component */}
      <LikeButton postId={post.id} initialLikes={post.likes} />
    </article>
  )
}`,
    },
    'streaming': {
      title: 'Streaming & Suspense',
      description: '流式渲染提升用户体验',
      code: `// app/dashboard/page.js
// 使用 Streaming 和 Suspense 优化加载体验

import { Suspense } from 'react'

// 慢速组件 1 - 获取收入数据
async function Revenue() {
  const data = await fetchRevenue() // 可能需要 2 秒
  return <RevenueChart data={data} />
}

// 慢速组件 2 - 获取销售数据
async function Sales() {
  const data = await fetchSales() // 可能需要 3 秒
  return <SalesChart data={data} />
}

// 快速组件 - 获取用户数据
async function Users() {
  const data = await fetchUsers() // 只需 0.5 秒
  return <UsersTable data={data} />
}

// 页面组件
export default function Dashboard() {
  return (
    <div className="dashboard">
      <h1>仪表盘</h1>
      
      <div className="grid">
        {/* 各组件独立加载，不会互相阻塞 */}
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

// 加载占位符
function ChartSkeleton() {
  return <div className="skeleton chart-skeleton" />
}

function TableSkeleton() {
  return <div className="skeleton table-skeleton" />
}`,
    },
    'server-actions': {
      title: 'Server Actions',
      description: 'Next.js 14+ 服务器操作',
      code: `// app/actions.js
// Server Actions - 服务器端函数

'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// 创建文章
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
    
    // 重新验证页面缓存
    revalidatePath('/blog')
    
    // 重定向到新文章
    redirect(\`/blog/\${post.id}\`)
  } catch (error) {
    return { error: '创建失败' }
  }
}

// app/blog/new/page.js
// 使用 Server Action 的表单

import { createPost } from '@/app/actions'

export default function NewPost() {
  return (
    <form action={createPost}>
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

// 或者在 Client Component 中使用
'use client'

import { createPost } from '@/app/actions'
import { useFormState } from 'react-dom'

export default function NewPostForm() {
  const [state, formAction] = useFormState(createPost, null)
  
  return (
    <form action={formAction}>
      {state?.error && <p className="error">{state.error}</p>}
      
      <input type="text" name="title" placeholder="标题" />
      <textarea name="content" placeholder="内容" />
      <button type="submit">发布</button>
    </form>
  )
}`,
    },
  }

  return (
    <div className="nextjs-examples">
      <div className="examples-header">
        <h2>🚀 Next.js 代码示例</h2>
        <p className="examples-description">
          以下是 Next.js 中常见的代码模式。这些代码在纯 React 项目中无法运行，
          但可以帮助你理解 Next.js 的工作方式。
        </p>
      </div>

      <div className="examples-tabs">
        {Object.keys(examples).map((key) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={activeTab === key ? 'active' : ''}
          >
            {examples[key].title}
          </button>
        ))}
      </div>

      <div className="example-content">
        <div className="example-header">
          <h3>{examples[activeTab].title}</h3>
          <p>{examples[activeTab].description}</p>
        </div>

        <div className="code-block">
          <pre>
            <code>{examples[activeTab].code}</code>
          </pre>
        </div>

        <div className="example-notes">
          <h4>💡 说明：</h4>
          {activeTab === 'pages-router' && (
            <ul>
              <li><strong>getStaticProps</strong>：在构建时获取数据，生成静态 HTML</li>
              <li><strong>getStaticPaths</strong>：指定需要预生成的动态路由</li>
              <li><strong>revalidate</strong>：启用 ISR（增量静态再生成）</li>
              <li>适合博客、文档等内容不常变化的网站</li>
            </ul>
          )}
          {activeTab === 'ssr' && (
            <ul>
              <li><strong>getServerSideProps</strong>：每次请求时在服务器端运行</li>
              <li>可以访问 <code>req</code> 和 <code>res</code> 对象</li>
              <li>适合需要实时数据或用户特定数据的页面</li>
              <li>可以进行认证检查和重定向</li>
            </ul>
          )}
          {activeTab === 'api-routes' && (
            <ul>
              <li>在 <code>pages/api/</code> 目录下创建 API 端点</li>
              <li>支持所有 HTTP 方法（GET, POST, PUT, DELETE 等）</li>
              <li>可以访问数据库、处理认证等</li>
              <li>无需单独的后端服务器</li>
            </ul>
          )}
          {activeTab === 'app-router' && (
            <ul>
              <li><strong>Server Component</strong>：默认在服务器端运行</li>
              <li>可以直接使用 <code>async/await</code> 获取数据</li>
              <li>通过 <code>next</code> 选项控制缓存策略</li>
              <li>自动生成 SEO 友好的元数据</li>
            </ul>
          )}
          {activeTab === 'client-component' && (
            <ul>
              <li>使用 <code>'use client'</code> 声明客户端组件</li>
              <li>可以使用 React Hooks（useState, useEffect 等）</li>
              <li>可以添加交互性（onClick, onChange 等）</li>
              <li>Server Components 可以嵌入 Client Components</li>
            </ul>
          )}
          {activeTab === 'streaming' && (
            <ul>
              <li>使用 <code>Suspense</code> 实现流式渲染</li>
              <li>慢速组件不会阻塞快速组件的渲染</li>
              <li>提供更好的用户体验</li>
              <li>每个 Suspense 边界可以有独立的加载状态</li>
            </ul>
          )}
          {activeTab === 'server-actions' && (
            <ul>
              <li><strong>Server Actions</strong>：在服务器端执行的函数</li>
              <li>使用 <code>'use server'</code> 声明</li>
              <li>可以直接在表单中使用（无需 API 路由）</li>
              <li>支持 <code>revalidatePath</code> 和 <code>redirect</code></li>
            </ul>
          )}
        </div>
      </div>

      <div className="comparison-section">
        <h3>🆚 Next.js vs React 对比</h3>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>特性</th>
              <th>React (当前项目)</th>
              <th>Next.js</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>渲染方式</td>
              <td>客户端渲染 (CSR)</td>
              <td>SSR / SSG / ISR 混合</td>
            </tr>
            <tr>
              <td>路由</td>
              <td>需要 React Router</td>
              <td>文件系统路由（内置）</td>
            </tr>
            <tr>
              <td>数据获取</td>
              <td>useEffect + fetch</td>
              <td>getStaticProps / getServerSideProps</td>
            </tr>
            <tr>
              <td>API 开发</td>
              <td>需要单独后端</td>
              <td>内置 API 路由</td>
            </tr>
            <tr>
              <td>SEO</td>
              <td>需要额外配置</td>
              <td>开箱即用</td>
            </tr>
            <tr>
              <td>图片优化</td>
              <td>手动处理</td>
              <td>Image 组件自动优化</td>
            </tr>
            <tr>
              <td>学习曲线</td>
              <td>相对简单</td>
              <td>需要理解更多概念</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="next-steps">
        <h3>📚 下一步学习</h3>
        <div className="steps-grid">
          <div className="step-card">
            <h4>1. 阅读文档</h4>
            <p>查看 <code>learning/</code> 目录下的 Next.js 学习文档</p>
          </div>
          <div className="step-card">
            <h4>2. 创建项目</h4>
            <p>运行 <code>npx create-next-app@latest</code> 创建 Next.js 项目</p>
          </div>
          <div className="step-card">
            <h4>3. 动手实践</h4>
            <p>尝试实现一个简单的博客系统</p>
          </div>
          <div className="step-card">
            <h4>4. 深入理解</h4>
            <p>对比 React 和 Next.js 的区别</p>
          </div>
        </div>
      </div>
    </div>
  )
}

