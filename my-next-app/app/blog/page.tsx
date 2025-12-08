import Link from 'next/link'
import { getPosts } from '../lib/posts'

// 这个页面使用静态生成 (SSG)
// 在构建时生成 HTML
export const revalidate = 60 // ISR: 每60秒重新验证一次

export default async function BlogPage() {
  // 在服务器端获取数据
  const posts = await getPosts()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 mb-4 inline-block"
          >
            ← 返回首页
          </Link>
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            📝 博客系统示例
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            学习静态生成（SSG）和增量静态再生成（ISR）
          </p>
        </div>

        {/* Explanation */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-3 text-blue-900 dark:text-blue-100">
            💡 这个页面是如何工作的？
          </h2>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                使用 <code className="bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded">generateStaticParams()</code> 预生成所有文章页面
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                设置 <code className="bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded">revalidate = 60</code> 启用 ISR（每60秒重新生成）
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                首次访问看到缓存的静态 HTML，60秒后再访问会触发后台重新生成
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                查看 <code className="bg-blue-100 dark:bg-blue-900 px-2 py-0.5 rounded">app/blog/page.tsx</code> 了解实现细节
              </span>
            </li>
          </ul>
        </div>

        {/* Posts Grid */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 group"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 text-sm rounded-full">
                    {post.category}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>作者：{post.author}</span>
                  <span>{post.date}</span>
                </div>
              </div>

              <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-600">
                <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:translate-x-2 transition-transform inline-block">
                  阅读全文 →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h3 className="font-bold mb-2 text-gray-900 dark:text-white">
            🎓 学习要点
          </h3>
          <ul className="space-y-1 text-gray-700 dark:text-gray-300 text-sm">
            <li>• 这些文章在构建时就已经生成为静态 HTML</li>
            <li>• 每个文章页面都是独立的静态页面</li>
            <li>• ISR 确保内容可以定期更新，无需重新构建</li>
            <li>• 点击任意文章查看动态路由的实现</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

