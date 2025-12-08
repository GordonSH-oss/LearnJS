'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ApiDemoPage() {
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({ title: '', content: '' })

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/posts')
      const data = await res.json()
      setResponse(data)
    } catch (error) {
      setResponse({ error: '请求失败' })
    } finally {
      setLoading(false)
    }
  }

  const createPost = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      setResponse(data)
      if (data.success) {
        setFormData({ title: '', content: '' })
      }
    } catch (error) {
      setResponse({ error: '请求失败' })
    } finally {
      setLoading(false)
    }
  }

  const getPostById = async (id: number) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/posts/${id}`)
      const data = await res.json()
      setResponse(data)
    } catch (error) {
      setResponse({ error: '请求失败' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 mb-4 inline-block"
          >
            ← 返回首页
          </Link>
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            🔌 API 路由示例
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            学习创建和使用 Next.js API 路由
          </p>
        </div>

        {/* Explanation */}
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-3 text-green-900 dark:text-green-100">
            💡 API 路由说明
          </h2>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                <code className="bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">
                  app/api/posts/route.ts
                </code> - 处理 GET 和 POST 请求
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                <code className="bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">
                  app/api/posts/[id]/route.ts
                </code> - 处理单个资源的 GET、PUT、DELETE
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                使用 <code className="bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">NextResponse</code> 返回 JSON 响应
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>支持错误处理和状态码管理</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - API Actions */}
          <div className="space-y-6">
            {/* GET All Posts */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                GET /api/posts
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                获取所有文章列表
              </p>
              <button
                onClick={fetchPosts}
                disabled={loading}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? '请求中...' : '发送请求'}
              </button>
            </div>

            {/* POST Create Post */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                POST /api/posts
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                创建新文章
              </p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="标题"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <textarea
                  placeholder="内容"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                  onClick={createPost}
                  disabled={loading || !formData.title || !formData.content}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? '创建中...' : '创建文章'}
                </button>
              </div>
            </div>

            {/* GET Single Post */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                GET /api/posts/[id]
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                获取单个文章
              </p>
              <div className="flex gap-2">
                {[1, 2, 3].map((id) => (
                  <button
                    key={id}
                    onClick={() => getPostById(id)}
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    文章 {id}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Response */}
          <div>
            <div className="bg-gray-900 rounded-lg shadow-md p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-4 text-white flex items-center justify-between">
                API 响应
                {response && (
                  <button
                    onClick={() => setResponse(null)}
                    className="text-sm px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded transition-colors"
                  >
                    清空
                  </button>
                )}
              </h3>
              {loading ? (
                <div className="text-gray-400 text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-600 border-t-white"></div>
                  <p className="mt-4">请求中...</p>
                </div>
              ) : response ? (
                <pre className="text-sm text-green-400 overflow-auto max-h-[600px] bg-gray-800 p-4 rounded">
                  {JSON.stringify(response, null, 2)}
                </pre>
              ) : (
                <div className="text-gray-400 text-center py-12">
                  点击左侧按钮发送 API 请求
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h3 className="font-bold mb-2 text-gray-900 dark:text-white">
            🎓 学习要点
          </h3>
          <ul className="space-y-1 text-gray-700 dark:text-gray-300 text-sm">
            <li>• API 路由文件放在 app/api/ 目录下</li>
            <li>• 使用 route.ts 文件导出 HTTP 方法函数</li>
            <li>• 支持 GET、POST、PUT、DELETE 等方法</li>
            <li>• 使用 NextResponse.json() 返回 JSON</li>
            <li>• 可以设置状态码和响应头</li>
            <li>• 适合创建 RESTful API</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

