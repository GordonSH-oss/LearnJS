// API 路由: GET /api/posts
// 获取所有文章列表

import { NextResponse } from 'next/server'

const posts = [
  {
    id: 1,
    title: 'Next.js 入门指南',
    content: '学习如何使用 Next.js',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'React Server Components',
    content: '理解服务器组件',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'API 路由最佳实践',
    content: '如何设计 RESTful API',
    createdAt: new Date().toISOString(),
  },
]

export async function GET() {
  // 模拟延迟
  await new Promise((resolve) => setTimeout(resolve, 500))

  return NextResponse.json({
    success: true,
    data: posts,
    total: posts.length,
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // 验证
    if (!body.title || !body.content) {
      return NextResponse.json(
        {
          success: false,
          error: '标题和内容不能为空',
        },
        { status: 400 }
      )
    }

    // 创建新文章
    const newPost = {
      id: posts.length + 1,
      title: body.title,
      content: body.content,
      createdAt: new Date().toISOString(),
    }

    posts.push(newPost)

    return NextResponse.json(
      {
        success: true,
        data: newPost,
        message: '文章创建成功',
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: '请求处理失败',
      },
      { status: 500 }
    )
  }
}

