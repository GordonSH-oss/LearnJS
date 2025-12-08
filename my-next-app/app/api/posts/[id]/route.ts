// API 路由: GET/PUT/DELETE /api/posts/[id]
// 操作单个文章

import { NextResponse } from 'next/server'

// 模拟数据库
const posts = new Map([
  [
    '1',
    {
      id: 1,
      title: 'Next.js 入门指南',
      content: '学习如何使用 Next.js',
      createdAt: new Date().toISOString(),
    },
  ],
  [
    '2',
    {
      id: 2,
      title: 'React Server Components',
      content: '理解服务器组件',
      createdAt: new Date().toISOString(),
    },
  ],
])

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const post = posts.get(params.id)

  if (!post) {
    return NextResponse.json(
      {
        success: false,
        error: '文章不存在',
      },
      { status: 404 }
    )
  }

  return NextResponse.json({
    success: true,
    data: post,
  })
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const post = posts.get(params.id)

    if (!post) {
      return NextResponse.json(
        {
          success: false,
          error: '文章不存在',
        },
        { status: 404 }
      )
    }

    const body = await request.json()

    // 更新文章
    const updatedPost = {
      ...post,
      title: body.title || post.title,
      content: body.content || post.content,
      updatedAt: new Date().toISOString(),
    }

    posts.set(params.id, updatedPost)

    return NextResponse.json({
      success: true,
      data: updatedPost,
      message: '文章更新成功',
    })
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

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const post = posts.get(params.id)

  if (!post) {
    return NextResponse.json(
      {
        success: false,
        error: '文章不存在',
      },
      { status: 404 }
    )
  }

  posts.delete(params.id)

  return NextResponse.json({
    success: true,
    message: '文章删除成功',
  })
}

