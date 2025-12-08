import React, { useState } from 'react'
import './NextJsComparison.css'

/**
 * React vs Next.js 对比组件
 * 
 * 展示相同功能在 React 和 Next.js 中的不同实现方式
 */
export default function NextJsComparison() {
  const [activeComparison, setActiveComparison] = useState('blog-list')

  const comparisons = {
    'blog-list': {
      title: '博客列表页面',
      description: '展示文章列表',
      react: {
        title: 'React 实现 (客户端渲染)',
        code: `// React 组件
import { useState, useEffect } from 'react'

export default function BlogList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    // 在客户端获取数据
    fetch('https://api.example.com/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])
  
  if (loading) return <div>加载中...</div>
  if (error) return <div>错误: {error}</div>
  
  return (
    <div>
      <h1>博客文章</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  )
}`,
        notes: [
          '数据在浏览器中获取',
          '首次渲染时显示空白或加载状态',
          'SEO 不友好（爬虫看不到内容）',
          '需要手动处理加载和错误状态',
          '客户端 JavaScript 包含数据获取逻辑',
        ],
      },
      nextjs: {
        title: 'Next.js 实现 (静态生成)',
        code: `// Next.js 页面组件 (Pages Router)
export default function BlogList({ posts }) {
  return (
    <div>
      <h1>博客文章</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  )
}

// 在构建时获取数据
export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts')
  const posts = await res.json()
  
  return {
    props: { posts },
    revalidate: 60, // 每60秒重新生成
  }
}

// 或者使用 App Router (Next.js 13+)
async function getPosts() {
  const res = await fetch('https://api.example.com/posts', {
    next: { revalidate: 60 }
  })
  return res.json()
}

export default async function BlogList() {
  const posts = await getPosts()
  
  return (
    <div>
      <h1>博客文章</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  )
}`,
        notes: [
          '数据在服务器/构建时获取',
          '首次渲染就显示完整内容',
          'SEO 友好（爬虫可以看到内容）',
          '无需处理加载状态',
          '更小的客户端 JavaScript 包',
          '支持 ISR（增量静态再生成）',
        ],
      },
    },
    'dynamic-page': {
      title: '动态页面（文章详情）',
      description: '根据 URL 参数显示不同内容',
      react: {
        title: 'React + React Router',
        code: `// React Router 配置
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/blog/:id" element={<BlogPost />} />
      </Routes>
    </BrowserRouter>
  )
}

// BlogPost 组件
import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function BlogPost() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetch(\`https://api.example.com/posts/\${id}\`)
      .then(res => res.json())
      .then(data => {
        setPost(data)
        setLoading(false)
      })
  }, [id])
  
  if (loading) return <div>加载中...</div>
  if (!post) return <div>文章不存在</div>
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  )
}`,
        notes: [
          '需要安装和配置 React Router',
          '使用 useParams 获取路由参数',
          '客户端路由切换',
          'SEO 困难（需要额外配置）',
          '每次切换路由都要重新获取数据',
        ],
      },
      nextjs: {
        title: 'Next.js 文件系统路由',
        code: `// pages/blog/[id].js
// 文件路径自动成为路由

export default function BlogPost({ post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  )
}

// 生成静态路径
export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts')
  const posts = await res.json()
  
  const paths = posts.map(post => ({
    params: { id: post.id.toString() }
  }))
  
  return {
    paths,
    fallback: 'blocking', // 或 true, false
  }
}

// 获取页面数据
export async function getStaticProps({ params }) {
  const res = await fetch(\`https://api.example.com/posts/\${params.id}\`)
  const post = await res.json()
  
  if (!post) {
    return { notFound: true }
  }
  
  return {
    props: { post },
    revalidate: 60,
  }
}`,
        notes: [
          '无需安装路由库',
          '文件系统即路由',
          '可以预生成所有动态页面',
          'SEO 完美支持',
          '支持 fallback 模式（按需生成）',
          '自动代码分割',
        ],
      },
    },
    'api-endpoint': {
      title: 'API 端点',
      description: '创建后端 API',
      react: {
        title: 'React + Express (单独后端)',
        code: `// 需要单独的 Express 服务器
// server.js
const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

// API 端点
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await db.posts.findAll()
    res.json({ posts })
  } catch (error) {
    res.status(500).json({ error: '服务器错误' })
  }
})

app.post('/api/posts', async (req, res) => {
  try {
    const { title, content } = req.body
    const post = await db.posts.create({ title, content })
    res.status(201).json({ post })
  } catch (error) {
    res.status(500).json({ error: '创建失败' })
  }
})

app.listen(3001, () => {
  console.log('API server running on port 3001')
})

// React 客户端调用
fetch('http://localhost:3001/api/posts')
  .then(res => res.json())
  .then(data => console.log(data))`,
        notes: [
          '需要单独的后端服务器',
          '需要处理 CORS',
          '前后端分离部署',
          '更复杂的开发和部署流程',
          '需要管理两个项目',
        ],
      },
      nextjs: {
        title: 'Next.js API 路由',
        code: `// pages/api/posts.js
// 在同一项目中创建 API

export default async function handler(req, res) {
  switch (req.method) {
    case 'GET':
      try {
        const posts = await db.posts.findAll()
        res.status(200).json({ posts })
      } catch (error) {
        res.status(500).json({ error: '服务器错误' })
      }
      break
      
    case 'POST':
      try {
        const { title, content } = req.body
        const post = await db.posts.create({ title, content })
        res.status(201).json({ post })
      } catch (error) {
        res.status(500).json({ error: '创建失败' })
      }
      break
      
    default:
      res.status(405).json({ error: 'Method not allowed' })
  }
}

// 在页面中调用（同域，无 CORS 问题）
fetch('/api/posts')
  .then(res => res.json())
  .then(data => console.log(data))

// 或使用 App Router 的 Route Handlers
// app/api/posts/route.js
export async function GET() {
  const posts = await db.posts.findAll()
  return Response.json({ posts })
}

export async function POST(request) {
  const body = await request.json()
  const post = await db.posts.create(body)
  return Response.json({ post }, { status: 201 })
}`,
        notes: [
          '无需单独的后端服务器',
          '同域请求，无 CORS 问题',
          '统一部署',
          '简化的开发流程',
          '单一项目管理',
          '支持 Serverless 部署',
        ],
      },
    },
    'seo': {
      title: 'SEO 优化',
      description: '搜索引擎优化',
      react: {
        title: 'React (需要额外配置)',
        code: `// 使用 react-helmet 或 react-helmet-async
import { Helmet } from 'react-helmet-async'

export default function BlogPost({ post }) {
  return (
    <>
      <Helmet>
        <title>{post.title} - 我的博客</title>
        <meta name="description" content={post.excerpt} />
        
        {/* Open Graph */}
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
      </Helmet>
      
      <article>
        <h1>{post.title}</h1>
        <div>{post.content}</div>
      </article>
    </>
  )
}

// 问题：
// 1. 爬虫可能看不到动态内容
// 2. 需要服务端渲染（SSR）才能完美支持
// 3. 需要额外的预渲染服务（如 prerender.io）`,
        notes: [
          '需要安装额外的库',
          '客户端渲染对 SEO 不友好',
          '爬虫可能看不到内容',
          '需要预渲染服务',
          '或需要配置 SSR（复杂）',
        ],
      },
      nextjs: {
        title: 'Next.js (开箱即用)',
        code: `// Pages Router - 使用 Head 组件
import Head from 'next/head'

export default function BlogPost({ post }) {
  return (
    <>
      <Head>
        <title>{post.title} - 我的博客</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
      </Head>
      
      <article>
        <h1>{post.title}</h1>
        <div>{post.content}</div>
      </article>
    </>
  )
}

// App Router - 使用 Metadata API
export async function generateMetadata({ params }) {
  const post = await getPost(params.id)
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  }
}

export default async function BlogPost({ params }) {
  const post = await getPost(params.id)
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  )
}`,
        notes: [
          '服务器端渲染，爬虫能看到内容',
          '内置 SEO 支持',
          '自动生成 sitemap',
          '静态生成最佳性能',
          '完美的社交媒体分享',
          'Metadata API 类型安全',
        ],
      },
    },
    'image': {
      title: '图片优化',
      description: '优化图片加载',
      react: {
        title: 'React (手动优化)',
        code: `// 需要手动处理图片优化
export default function Gallery() {
  return (
    <div>
      {/* 普通 img 标签 */}
      <img 
        src="/images/photo.jpg" 
        alt="照片"
        width="800"
        height="600"
      />
      
      {/* 需要手动实现懒加载 */}
      <img 
        src="/images/photo.jpg" 
        loading="lazy"
        alt="照片"
      />
      
      {/* 响应式图片需要手动处理 */}
      <picture>
        <source 
          media="(min-width: 800px)" 
          srcSet="/images/photo-large.jpg"
        />
        <source 
          media="(min-width: 400px)" 
          srcSet="/images/photo-medium.jpg"
        />
        <img src="/images/photo-small.jpg" alt="照片" />
      </picture>
    </div>
  )
}

// 问题：
// 1. 需要手动准备多种尺寸
// 2. 没有自动格式转换（WebP, AVIF）
// 3. 没有自动优化
// 4. 布局偏移（CLS）问题`,
        notes: [
          '需要手动准备多种尺寸',
          '没有自动格式转换',
          '没有自动压缩',
          '可能导致布局偏移',
          '需要手动实现懒加载',
          '没有占位符',
        ],
      },
      nextjs: {
        title: 'Next.js Image 组件',
        code: `// Next.js 的 Image 组件
import Image from 'next/image'

export default function Gallery() {
  return (
    <div>
      {/* 自动优化 */}
      <Image
        src="/images/photo.jpg"
        alt="照片"
        width={800}
        height={600}
        priority // 优先加载（禁用懒加载）
      />
      
      {/* 自动懒加载 */}
      <Image
        src="/images/photo.jpg"
        alt="照片"
        width={800}
        height={600}
        // 默认懒加载
      />
      
      {/* 响应式图片 */}
      <Image
        src="/images/photo.jpg"
        alt="照片"
        fill // 填充父容器
        style={{ objectFit: 'cover' }}
      />
      
      {/* 外部图片 */}
      <Image
        src="https://example.com/photo.jpg"
        alt="照片"
        width={800}
        height={600}
        loader={({ src, width }) => {
          return \`\${src}?w=\${width}\`
        }}
      />
      
      {/* 占位符 */}
      <Image
        src="/images/photo.jpg"
        alt="照片"
        width={800}
        height={600}
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,..."
      />
    </div>
  )
}`,
        notes: [
          '自动生成多种尺寸',
          '自动转换为现代格式（WebP, AVIF）',
          '自动压缩和优化',
          '防止布局偏移（CLS）',
          '自动懒加载',
          '内置占位符',
          '响应式图片',
        ],
      },
    },
  }

  return (
    <div className="nextjs-comparison">
      <div className="comparison-header">
        <h2>⚖️ React vs Next.js 对比</h2>
        <p className="comparison-description">
          通过实际代码示例，直观理解 React 和 Next.js 的区别
        </p>
      </div>

      <div className="comparison-tabs">
        {Object.keys(comparisons).map((key) => (
          <button
            key={key}
            onClick={() => setActiveComparison(key)}
            className={activeComparison === key ? 'active' : ''}
          >
            {comparisons[key].title}
          </button>
        ))}
      </div>

      <div className="comparison-content">
        <div className="comparison-intro">
          <h3>{comparisons[activeComparison].title}</h3>
          <p>{comparisons[activeComparison].description}</p>
        </div>

        <div className="side-by-side">
          {/* React 实现 */}
          <div className="implementation react-impl">
            <div className="impl-header react">
              <h4>⚛️ {comparisons[activeComparison].react.title}</h4>
            </div>
            
            <div className="code-block">
              <pre>
                <code>{comparisons[activeComparison].react.code}</code>
              </pre>
            </div>
            
            <div className="impl-notes">
              <h5>特点：</h5>
              <ul>
                {comparisons[activeComparison].react.notes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Next.js 实现 */}
          <div className="implementation nextjs-impl">
            <div className="impl-header nextjs">
              <h4>▲ {comparisons[activeComparison].nextjs.title}</h4>
            </div>
            
            <div className="code-block">
              <pre>
                <code>{comparisons[activeComparison].nextjs.code}</code>
              </pre>
            </div>
            
            <div className="impl-notes">
              <h5>优势：</h5>
              <ul>
                {comparisons[activeComparison].nextjs.notes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="summary">
        <h3>📝 总结</h3>
        <div className="summary-grid">
          <div className="summary-card">
            <h4>React 适合</h4>
            <ul>
              <li>纯客户端应用</li>
              <li>不需要 SEO 的应用</li>
              <li>内部管理系统</li>
              <li>学习 React 基础</li>
            </ul>
          </div>
          
          <div className="summary-card nextjs">
            <h4>Next.js 适合</h4>
            <ul>
              <li>需要 SEO 的网站</li>
              <li>电商网站</li>
              <li>博客和内容网站</li>
              <li>企业官网</li>
              <li>全栈应用</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

