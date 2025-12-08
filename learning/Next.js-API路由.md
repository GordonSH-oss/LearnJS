# Next.js API 路由详解

## 概述

Next.js 允许你在同一个项目中创建 API 端点，无需单独的后端服务器。API 路由提供了构建全栈应用的能力。

## Pages Router API 路由

### 1. 基础 API 路由

在 `pages/api` 目录下的文件会被映射为 API 端点。

```
pages/
└── api/
    ├── hello.js        → /api/hello
    ├── users.js        → /api/users
    └── posts/
        ├── index.js    → /api/posts
        └── [id].js     → /api/posts/:id
```

**创建第一个 API**

```javascript
// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js!' })
}
```

### 2. 处理不同的 HTTP 方法

```javascript
// pages/api/users.js
export default function handler(req, res) {
  const { method } = req
  
  switch (method) {
    case 'GET':
      // 获取用户列表
      return res.status(200).json({ users: [] })
      
    case 'POST':
      // 创建新用户
      const { name, email } = req.body
      return res.status(201).json({ 
        message: 'User created',
        user: { name, email }
      })
      
    case 'PUT':
      // 更新用户
      return res.status(200).json({ message: 'User updated' })
      
    case 'DELETE':
      // 删除用户
      return res.status(200).json({ message: 'User deleted' })
      
    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE'])
      return res.status(405).end(`Method ${method} Not Allowed`)
  }
}
```

### 3. 动态 API 路由

```javascript
// pages/api/posts/[id].js
export default function handler(req, res) {
  const {
    query: { id },
    method,
  } = req
  
  switch (method) {
    case 'GET':
      // 获取单个文章
      return res.status(200).json({
        id,
        title: `文章 ${id}`,
        content: '文章内容...'
      })
      
    case 'PUT':
      // 更新文章
      const { title, content } = req.body
      return res.status(200).json({
        id,
        title,
        content,
        updated: true
      })
      
    case 'DELETE':
      // 删除文章
      return res.status(200).json({
        id,
        deleted: true
      })
      
    default:
      return res.status(405).json({ error: 'Method not allowed' })
  }
}
```

### 4. 捕获所有路由

```javascript
// pages/api/[...path].js
export default function handler(req, res) {
  const { path } = req.query
  // path 是数组，如 ['api', 'v1', 'users']
  
  res.status(200).json({
    message: 'Catch-all route',
    path: path.join('/')
  })
}
```

### 5. 请求对象 (req)

```javascript
export default function handler(req, res) {
  // HTTP 方法
  console.log(req.method) // GET, POST, PUT, DELETE, etc.
  
  // URL 查询参数
  console.log(req.query) // { id: '123', page: '2' }
  
  // 请求体（需要 body parser）
  console.log(req.body) // { name: 'John', age: 30 }
  
  // Cookies
  console.log(req.cookies) // { token: 'abc123' }
  
  // Headers
  console.log(req.headers) // { 'content-type': 'application/json', ... }
  
  res.status(200).json({ received: true })
}
```

### 6. 响应对象 (res)

```javascript
export default function handler(req, res) {
  // 设置状态码
  res.status(200)
  res.status(201)
  res.status(400)
  res.status(404)
  res.status(500)
  
  // 返回 JSON
  res.json({ message: 'Success' })
  
  // 返回文本
  res.send('Hello World')
  
  // 结束响应
  res.end()
  
  // 设置响应头
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 's-maxage=86400')
  
  // 重定向
  res.redirect(307, '/new-url')
  
  // 设置 Cookie
  res.setHeader('Set-Cookie', 'token=abc123; Path=/; HttpOnly')
}
```

### 7. 中间件模式

```javascript
// lib/middleware/cors.js
export function cors(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return true
  }
  return false
}

// lib/middleware/auth.js
export function authenticate(req) {
  const token = req.headers.authorization?.split(' ')[1]
  
  if (!token) {
    throw new Error('No token provided')
  }
  
  // 验证 token
  const user = verifyToken(token)
  return user
}

// pages/api/protected.js
import { cors } from '@/lib/middleware/cors'
import { authenticate } from '@/lib/middleware/auth'

export default async function handler(req, res) {
  // CORS 中间件
  if (cors(req, res)) return
  
  try {
    // 认证中间件
    const user = authenticate(req)
    
    // 处理请求
    res.status(200).json({
      message: 'Protected data',
      user,
    })
  } catch (error) {
    res.status(401).json({ error: error.message })
  }
}
```

### 8. 错误处理

```javascript
// pages/api/users/[id].js
export default async function handler(req, res) {
  const { id } = req.query
  
  try {
    // 验证输入
    if (!id || isNaN(id)) {
      return res.status(400).json({
        error: 'Invalid user ID',
      })
    }
    
    // 查询数据库
    const user = await db.users.findById(id)
    
    // 检查是否存在
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
      })
    }
    
    // 返回数据
    res.status(200).json({ user })
    
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: error.message,
    })
  }
}
```

### 9. 文件上传

```javascript
// pages/api/upload.js
import formidable from 'formidable'
import fs from 'fs'

// 禁用默认的 body parser
export const config = {
  api: {
    bodyParser: false,
  },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  
  const form = formidable({
    uploadDir: './public/uploads',
    keepExtensions: true,
  })
  
  form.parse(req, (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: 'Upload failed' })
    }
    
    res.status(200).json({
      message: 'File uploaded',
      file: files.file,
    })
  })
}
```

### 10. 数据库连接

```javascript
// lib/db.js
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
const options = {}

let client
let clientPromise

if (!process.env.MONGODB_URI) {
  throw new Error('Please add your Mongo URI to .env.local')
}

if (process.env.NODE_ENV === 'development') {
  // 开发环境：使用全局变量避免热重载时创建太多连接
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  // 生产环境：每次创建新连接
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

export default clientPromise

// pages/api/posts.js
import clientPromise from '@/lib/db'

export default async function handler(req, res) {
  const client = await clientPromise
  const db = client.db('blog')
  
  switch (req.method) {
    case 'GET':
      const posts = await db.collection('posts').find({}).toArray()
      return res.status(200).json({ posts })
      
    case 'POST':
      const { title, content } = req.body
      const result = await db.collection('posts').insertOne({
        title,
        content,
        createdAt: new Date(),
      })
      return res.status(201).json({ id: result.insertedId })
      
    default:
      return res.status(405).json({ error: 'Method not allowed' })
  }
}
```

## App Router API 路由 (Route Handlers)

### 1. 基础路由处理器

在 `app` 目录中使用 `route.js` 文件：

```
app/
└── api/
    ├── hello/
    │   └── route.js    → /api/hello
    └── users/
        ├── route.js    → /api/users
        └── [id]/
            └── route.js → /api/users/:id
```

```javascript
// app/api/hello/route.js
export async function GET(request) {
  return Response.json({ message: 'Hello from App Router!' })
}

export async function POST(request) {
  const body = await request.json()
  return Response.json({ received: body }, { status: 201 })
}
```

### 2. 所有 HTTP 方法

```javascript
// app/api/users/route.js
export async function GET(request) {
  return Response.json({ users: [] })
}

export async function POST(request) {
  const body = await request.json()
  return Response.json({ created: true, user: body })
}

export async function PUT(request) {
  const body = await request.json()
  return Response.json({ updated: true, user: body })
}

export async function DELETE(request) {
  return Response.json({ deleted: true })
}

export async function PATCH(request) {
  const body = await request.json()
  return Response.json({ patched: true, user: body })
}
```

### 3. 动态路由

```javascript
// app/api/users/[id]/route.js
export async function GET(request, { params }) {
  const { id } = params
  
  // 获取用户
  const user = await db.users.findById(id)
  
  if (!user) {
    return Response.json(
      { error: 'User not found' },
      { status: 404 }
    )
  }
  
  return Response.json({ user })
}
```

### 4. 请求对象

```javascript
// app/api/example/route.js
export async function POST(request) {
  // URL 和搜索参数
  const url = new URL(request.url)
  const searchParams = url.searchParams
  const query = searchParams.get('query')
  
  // Headers
  const authorization = request.headers.get('authorization')
  
  // Cookies
  const { cookies } = request
  const token = cookies.get('token')
  
  // 请求体
  const body = await request.json()
  // 或
  const formData = await request.formData()
  // 或
  const text = await request.text()
  
  return Response.json({ received: true })
}
```

### 5. 响应选项

```javascript
// app/api/example/route.js
export async function GET(request) {
  // 基础响应
  return Response.json({ message: 'Hello' })
  
  // 带状态码
  return Response.json(
    { error: 'Not found' },
    { status: 404 }
  )
  
  // 带自定义头
  return Response.json(
    { data: 'value' },
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 's-maxage=86400',
      },
    }
  )
  
  // 设置 Cookie
  return Response.json(
    { message: 'Success' },
    {
      headers: {
        'Set-Cookie': 'token=abc123; Path=/; HttpOnly; Secure',
      },
    }
  )
  
  // 重定向
  return Response.redirect('https://example.com', 307)
}
```

### 6. 错误处理

```javascript
// app/api/users/[id]/route.js
export async function GET(request, { params }) {
  try {
    const { id } = params
    
    if (!id) {
      return Response.json(
        { error: 'ID is required' },
        { status: 400 }
      )
    }
    
    const user = await db.users.findById(id)
    
    if (!user) {
      return Response.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }
    
    return Response.json({ user })
    
  } catch (error) {
    console.error('API Error:', error)
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

### 7. 中间件

```javascript
// middleware.js (项目根目录)
import { NextResponse } from 'next/server'

export function middleware(request) {
  // 检查认证
  const token = request.cookies.get('token')
  
  if (!token && request.nextUrl.pathname.startsWith('/api/protected')) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }
  
  // 添加自定义头
  const response = NextResponse.next()
  response.headers.set('X-Custom-Header', 'value')
  
  return response
}

export const config = {
  matcher: '/api/:path*',
}
```

### 8. Streaming 响应

```javascript
// app/api/stream/route.js
export async function GET(request) {
  const encoder = new TextEncoder()
  
  const stream = new ReadableStream({
    async start(controller) {
      // 发送数据块
      controller.enqueue(encoder.encode('数据块 1\n'))
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      controller.enqueue(encoder.encode('数据块 2\n'))
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      controller.enqueue(encoder.encode('数据块 3\n'))
      controller.close()
    },
  })
  
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain',
      'Transfer-Encoding': 'chunked',
    },
  })
}
```

## 实用示例

### 1. RESTful CRUD API

```javascript
// app/api/posts/route.js
import { db } from '@/lib/db'

// GET /api/posts - 获取所有文章
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '10')
  const skip = (page - 1) * limit
  
  const posts = await db.posts.find()
    .skip(skip)
    .limit(limit)
    .toArray()
  
  const total = await db.posts.countDocuments()
  
  return Response.json({
    posts,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  })
}

// POST /api/posts - 创建文章
export async function POST(request) {
  const body = await request.json()
  const { title, content, author } = body
  
  // 验证
  if (!title || !content) {
    return Response.json(
      { error: 'Title and content are required' },
      { status: 400 }
    )
  }
  
  // 创建
  const post = await db.posts.insertOne({
    title,
    content,
    author,
    createdAt: new Date(),
    updatedAt: new Date(),
  })
  
  return Response.json(
    { id: post.insertedId },
    { status: 201 }
  )
}

// app/api/posts/[id]/route.js
// GET /api/posts/:id - 获取单个文章
export async function GET(request, { params }) {
  const post = await db.posts.findOne({ _id: params.id })
  
  if (!post) {
    return Response.json(
      { error: 'Post not found' },
      { status: 404 }
    )
  }
  
  return Response.json({ post })
}

// PUT /api/posts/:id - 更新文章
export async function PUT(request, { params }) {
  const body = await request.json()
  const { title, content } = body
  
  const result = await db.posts.updateOne(
    { _id: params.id },
    {
      $set: {
        title,
        content,
        updatedAt: new Date(),
      },
    }
  )
  
  if (result.matchedCount === 0) {
    return Response.json(
      { error: 'Post not found' },
      { status: 404 }
    )
  }
  
  return Response.json({ updated: true })
}

// DELETE /api/posts/:id - 删除文章
export async function DELETE(request, { params }) {
  const result = await db.posts.deleteOne({ _id: params.id })
  
  if (result.deletedCount === 0) {
    return Response.json(
      { error: 'Post not found' },
      { status: 404 }
    )
  }
  
  return Response.json({ deleted: true })
}
```

### 2. 认证 API

```javascript
// app/api/auth/login/route.js
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from '@/lib/db'

export async function POST(request) {
  const { email, password } = await request.json()
  
  // 查找用户
  const user = await db.users.findOne({ email })
  
  if (!user) {
    return Response.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    )
  }
  
  // 验证密码
  const isValid = await bcrypt.compare(password, user.password)
  
  if (!isValid) {
    return Response.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    )
  }
  
  // 生成 token
  const token = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
  
  return Response.json(
    { user: { id: user._id, email: user.email }, token },
    {
      headers: {
        'Set-Cookie': `token=${token}; Path=/; HttpOnly; Secure; Max-Age=604800`,
      },
    }
  )
}

// app/api/auth/register/route.js
export async function POST(request) {
  const { email, password, name } = await request.json()
  
  // 检查用户是否已存在
  const exists = await db.users.findOne({ email })
  
  if (exists) {
    return Response.json(
      { error: 'User already exists' },
      { status: 400 }
    )
  }
  
  // 哈希密码
  const hashedPassword = await bcrypt.hash(password, 10)
  
  // 创建用户
  const result = await db.users.insertOne({
    email,
    password: hashedPassword,
    name,
    createdAt: new Date(),
  })
  
  return Response.json(
    { id: result.insertedId },
    { status: 201 }
  )
}
```

## 最佳实践

### 1. 统一错误响应格式

```javascript
// lib/api-response.js
export function success(data, status = 200) {
  return Response.json({ success: true, data }, { status })
}

export function error(message, status = 400, errors = null) {
  return Response.json(
    { success: false, error: message, errors },
    { status }
  )
}

// 使用
import { success, error } from '@/lib/api-response'

export async function GET(request) {
  try {
    const data = await fetchData()
    return success(data)
  } catch (err) {
    return error('Failed to fetch data', 500)
  }
}
```

### 2. 请求验证

```javascript
// lib/validate.js
import { z } from 'zod'

export function validate(schema, data) {
  try {
    return { success: true, data: schema.parse(data) }
  } catch (error) {
    return { success: false, errors: error.errors }
  }
}

// 使用
import { validate } from '@/lib/validate'
import { z } from 'zod'

const userSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  age: z.number().min(18),
})

export async function POST(request) {
  const body = await request.json()
  const validation = validate(userSchema, body)
  
  if (!validation.success) {
    return Response.json(
      { error: 'Validation failed', errors: validation.errors },
      { status: 400 }
    )
  }
  
  // 处理验证通过的数据
  const user = await createUser(validation.data)
  return Response.json({ user })
}
```

### 3. 限流

```javascript
// lib/rate-limit.js
import { LRUCache } from 'lru-cache'

const rateLimit = new LRUCache({
  max: 500,
  ttl: 60000, // 1分钟
})

export function checkRateLimit(identifier) {
  const tokenCount = rateLimit.get(identifier) || 0
  
  if (tokenCount > 10) {
    return false
  }
  
  rateLimit.set(identifier, tokenCount + 1)
  return true
}

// 使用
export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown'
  
  if (!checkRateLimit(ip)) {
    return Response.json(
      { error: 'Too many requests' },
      { status: 429 }
    )
  }
  
  // 处理请求...
}
```

掌握 API 路由，你就能构建完整的全栈应用！🚀

