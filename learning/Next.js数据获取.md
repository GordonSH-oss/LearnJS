# Next.js 数据获取详解

## 概述

Next.js 提供了多种数据获取方法，适用于不同的渲染策略和使用场景。

## Pages Router 数据获取

### 1. getStaticProps - 静态站点生成 (SSG)

在**构建时**获取数据，生成静态 HTML。

**使用场景：**
- 数据可以在构建时获取
- 数据不经常变化
- SEO 友好且需要快速加载
- 不需要用户特定数据

```javascript
// pages/blog.js
export default function Blog({ posts }) {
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

// 在构建时运行
export async function getStaticProps() {
  // 从 API、数据库或文件系统获取数据
  const res = await fetch('https://api.example.com/posts')
  const posts = await res.json()
  
  return {
    props: {
      posts, // 传递给页面组件
    },
    // 可选：增量静态再生成（ISR）
    revalidate: 60, // 每60秒重新生成一次
  }
}
```

**返回值选项：**

```javascript
export async function getStaticProps(context) {
  return {
    props: {}, // 传递给页面的数据
    revalidate: 10, // ISR：秒数，false 或不设置表示不重新生成
    notFound: true, // 返回 404 页面
    redirect: {
      destination: '/other-page',
      permanent: false,
    },
  }
}
```

**context 参数：**

```javascript
export async function getStaticProps(context) {
  const {
    params,      // 动态路由参数
    preview,     // 预览模式
    previewData, // 预览数据
    locale,      // 当前语言
    locales,     // 所有可用语言
    defaultLocale, // 默认语言
  } = context
  
  // ...
}
```

### 2. getStaticPaths - 动态路由预生成

指定哪些动态路由需要预生成。

```javascript
// pages/blog/[id].js
export default function BlogPost({ post }) {
  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  )
}

// 指定要预生成的路径
export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts')
  const posts = await res.json()
  
  // 生成路径数组
  const paths = posts.map(post => ({
    params: { id: post.id.toString() }
  }))
  
  return {
    paths, // 预生成这些路径
    fallback: false, // 其他路径返回 404
    // fallback: true, // 其他路径在首次请求时生成
    // fallback: 'blocking', // 其他路径在服务器端生成，阻塞直到完成
  }
}

export async function getStaticProps({ params }) {
  const res = await fetch(`https://api.example.com/posts/${params.id}`)
  const post = await res.json()
  
  return {
    props: { post },
    revalidate: 60,
  }
}
```

**fallback 选项说明：**

```javascript
// fallback: false
// - 只有 paths 中的路径可访问
// - 其他路径返回 404
// - 适用于路径数量少且固定的情况

// fallback: true
// - paths 中的路径立即可用（构建时生成）
// - 其他路径首次访问时，显示 fallback UI，然后生成并缓存
// - 适用于路径数量巨大的情况
export default function Post({ post }) {
  const router = useRouter()
  
  // 如果页面还在生成，显示加载状态
  if (router.isFallback) {
    return <div>加载中...</div>
  }
  
  return <article>{post.title}</article>
}

// fallback: 'blocking'
// - 类似 true，但不显示 fallback UI
// - 用户等待直到页面生成完成
// - 更好的 SEO（搜索引擎爬虫不会看到加载状态）
```

### 3. getServerSideProps - 服务端渲染 (SSR)

在**每次请求时**在服务器端获取数据。

**使用场景：**
- 数据频繁变化
- 需要请求时的信息（cookies, headers）
- 用户特定的数据
- 需要实时数据

```javascript
// pages/dashboard.js
export default function Dashboard({ user, stats }) {
  return (
    <div>
      <h1>欢迎，{user.name}！</h1>
      <div>访问次数：{stats.visits}</div>
    </div>
  )
}

// 每次请求时运行
export async function getServerSideProps(context) {
  const { req, res, params, query } = context
  
  // 从 cookies 获取用户信息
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
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  const user = await userRes.json()
  
  // 获取统计数据
  const statsRes = await fetch(`https://api.example.com/stats/${user.id}`)
  const stats = await statsRes.json()
  
  return {
    props: {
      user,
      stats,
    },
  }
}
```

**context 参数：**

```javascript
export async function getServerSideProps(context) {
  const {
    req,       // HTTP 请求对象
    res,       // HTTP 响应对象
    params,    // 路由参数
    query,     // 查询字符串
    preview,   // 预览模式
    previewData, // 预览数据
    resolvedUrl, // 请求的完整路径
    locale,    // 当前语言
    locales,   // 所有可用语言
    defaultLocale, // 默认语言
  } = context
  
  // ...
}
```

**设置缓存头：**

```javascript
export async function getServerSideProps({ req, res }) {
  // 设置缓存
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )
  
  const data = await fetchData()
  
  return {
    props: { data },
  }
}
```

### 4. 客户端数据获取

使用 React Hooks 在客户端获取数据。

**使用场景：**
- 数据不需要 SEO
- 用户交互后获取数据
- 实时更新的数据
- 私有的用户数据

```javascript
import { useState, useEffect } from 'react'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    fetch('/api/profile')
      .then(res => res.json())
      .then(data => {
        setProfile(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err)
        setLoading(false)
      })
  }, [])
  
  if (loading) return <div>加载中...</div>
  if (error) return <div>错误: {error.message}</div>
  
  return (
    <div>
      <h1>{profile.name}</h1>
      <p>{profile.bio}</p>
    </div>
  )
}
```

**使用 SWR（推荐）：**

```bash
npm install swr
```

```javascript
import useSWR from 'swr'

const fetcher = url => fetch(url).then(res => res.json())

export default function Profile() {
  const { data, error, isLoading } = useSWR('/api/profile', fetcher)
  
  if (isLoading) return <div>加载中...</div>
  if (error) return <div>加载失败</div>
  
  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.bio}</p>
    </div>
  )
}
```

**SWR 高级用法：**

```javascript
import useSWR from 'swr'

export default function Posts() {
  const { data, error, isLoading, mutate } = useSWR(
    '/api/posts',
    fetcher,
    {
      refreshInterval: 3000, // 每3秒自动刷新
      revalidateOnFocus: true, // 窗口聚焦时重新验证
      revalidateOnReconnect: true, // 网络恢复时重新验证
    }
  )
  
  const addPost = async (newPost) => {
    // 乐观更新
    mutate([...data, newPost], false)
    
    // 发送请求
    await fetch('/api/posts', {
      method: 'POST',
      body: JSON.stringify(newPost),
    })
    
    // 重新验证
    mutate()
  }
  
  return (
    <div>
      {data?.map(post => (
        <article key={post.id}>{post.title}</article>
      ))}
      <button onClick={() => addPost({ title: '新文章' })}>
        添加文章
      </button>
    </div>
  )
}
```

## App Router 数据获取

### 1. Server Components 数据获取

在服务器组件中直接使用 async/await：

```javascript
// app/blog/page.js
async function getPosts() {
  const res = await fetch('https://api.example.com/posts', {
    // 默认缓存行为
    cache: 'force-cache', // 相当于 getStaticProps
    
    // 或不缓存
    // cache: 'no-store', // 相当于 getServerSideProps
    
    // 或时间重新验证
    // next: { revalidate: 60 }, // 相当于 ISR
  })
  
  if (!res.ok) {
    throw new Error('Failed to fetch posts')
  }
  
  return res.json()
}

export default async function BlogPage() {
  const posts = await getPosts()
  
  return (
    <div>
      <h1>博客文章</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
        </article>
      ))}
    </div>
  )
}
```

**缓存选项：**

```javascript
// 1. 静态数据（默认）- 构建时缓存
fetch('https://api.example.com/posts', {
  cache: 'force-cache'
})

// 2. 动态数据 - 每次请求都获取
fetch('https://api.example.com/posts', {
  cache: 'no-store'
})

// 3. 增量静态再生成 - 定期重新验证
fetch('https://api.example.com/posts', {
  next: { revalidate: 60 } // 60秒
})

// 4. 标签重新验证
fetch('https://api.example.com/posts', {
  next: { tags: ['posts'] }
})
// 在需要时手动重新验证：
// revalidateTag('posts')
```

### 2. 并行数据获取

```javascript
// app/dashboard/page.js
async function getUser() {
  const res = await fetch('https://api.example.com/user')
  return res.json()
}

async function getPosts() {
  const res = await fetch('https://api.example.com/posts')
  return res.json()
}

async function getComments() {
  const res = await fetch('https://api.example.com/comments')
  return res.json()
}

export default async function Dashboard() {
  // 并行获取
  const [user, posts, comments] = await Promise.all([
    getUser(),
    getPosts(),
    getComments(),
  ])
  
  return (
    <div>
      <h1>欢迎，{user.name}！</h1>
      <PostsList posts={posts} />
      <CommentsList comments={comments} />
    </div>
  )
}
```

### 3. 顺序数据获取

```javascript
// app/artist/[username]/page.js
async function getArtist(username) {
  const res = await fetch(`https://api.example.com/artist/${username}`)
  return res.json()
}

async function getArtistAlbums(artistId) {
  const res = await fetch(`https://api.example.com/artist/${artistId}/albums`)
  return res.json()
}

export default async function ArtistPage({ params }) {
  // 先获取艺术家信息
  const artist = await getArtist(params.username)
  
  // 然后获取专辑列表（依赖艺术家 ID）
  const albums = await getArtistAlbums(artist.id)
  
  return (
    <div>
      <h1>{artist.name}</h1>
      <AlbumsList albums={albums} />
    </div>
  )
}
```

### 4. Streaming 和 Suspense

```javascript
// app/dashboard/page.js
import { Suspense } from 'react'

async function RecentPosts() {
  const posts = await getPosts()
  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}

async function RecentComments() {
  const comments = await getComments()
  return (
    <ul>
      {comments.map(comment => (
        <li key={comment.id}>{comment.text}</li>
      ))}
    </ul>
  )
}

export default function Dashboard() {
  return (
    <div>
      <h1>仪表盘</h1>
      
      <Suspense fallback={<div>加载文章中...</div>}>
        <RecentPosts />
      </Suspense>
      
      <Suspense fallback={<div>加载评论中...</div>}>
        <RecentComments />
      </Suspense>
    </div>
  )
}
```

### 5. 客户端组件数据获取

```javascript
// app/profile/page.js
'use client'

import { useState, useEffect } from 'react'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  
  useEffect(() => {
    fetch('/api/profile')
      .then(res => res.json())
      .then(setProfile)
  }, [])
  
  if (!profile) return <div>加载中...</div>
  
  return <div>{profile.name}</div>
}
```

### 6. 手动重新验证

```javascript
// app/actions.js
'use server'

import { revalidatePath, revalidateTag } from 'next/cache'

export async function createPost(data) {
  // 创建文章
  await db.posts.create(data)
  
  // 重新验证特定路径
  revalidatePath('/blog')
  
  // 或重新验证特定标签
  revalidateTag('posts')
}
```

```javascript
// app/blog/new/page.js
'use client'

import { createPost } from '../actions'

export default function NewPost() {
  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    await createPost({
      title: formData.get('title'),
      content: formData.get('content'),
    })
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="标题" />
      <textarea name="content" placeholder="内容" />
      <button type="submit">发布</button>
    </form>
  )
}
```

## 数据获取最佳实践

### 1. 选择正确的方法

```javascript
// ✅ 静态数据 - 使用 SSG
export async function getStaticProps() {
  const posts = await db.posts.findAll()
  return { props: { posts }, revalidate: 3600 }
}

// ✅ 动态数据 - 使用 SSR
export async function getServerSideProps({ req }) {
  const session = await getSession(req)
  const data = await fetchUserData(session.userId)
  return { props: { data } }
}

// ✅ 客户端数据 - 使用 SWR
const { data } = useSWR('/api/data', fetcher)
```

### 2. 错误处理

```javascript
// Pages Router
export async function getStaticProps() {
  try {
    const data = await fetchData()
    return { props: { data } }
  } catch (error) {
    return {
      notFound: true, // 显示 404
      // 或
      redirect: {
        destination: '/error',
        permanent: false,
      },
    }
  }
}

// App Router
async function getData() {
  try {
    const res = await fetch('...')
    if (!res.ok) throw new Error('Failed to fetch')
    return res.json()
  } catch (error) {
    // 抛出错误，由 error.js 处理
    throw error
  }
}
```

### 3. 缓存策略

```javascript
// 静态内容（如博客文章）
fetch('...', { cache: 'force-cache' })

// 用户特定数据（如个人资料）
fetch('...', { cache: 'no-store' })

// 定期更新的内容（如新闻）
fetch('...', { next: { revalidate: 300 } }) // 5分钟

// 按需重新验证的内容（如产品）
fetch('...', { next: { tags: ['products'] } })
```

### 4. 性能优化

```javascript
// ✅ 并行获取独立数据
const [user, posts] = await Promise.all([
  getUser(),
  getPosts(),
])

// ❌ 避免瀑布式请求
const user = await getUser()
const posts = await getPosts() // 等待上一个完成

// ✅ 使用 Streaming
<Suspense fallback={<Loading />}>
  <SlowComponent />
</Suspense>
```

## 总结对比表

| 方法 | 运行时机 | 使用场景 | 缓存 |
|------|----------|----------|------|
| getStaticProps | 构建时 | 静态内容 | 是 |
| getStaticPaths | 构建时 | 动态路由预生成 | 是 |
| getServerSideProps | 每次请求 | 动态/用户特定数据 | 否* |
| 客户端获取 | 浏览器中 | 交互后/实时数据 | SWR可缓存 |
| Server Components | 服务器端 | 混合渲染 | 可配置 |

*可以通过设置响应头实现

掌握这些数据获取方法，你就能构建高性能的 Next.js 应用！🚀

