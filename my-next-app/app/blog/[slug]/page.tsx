import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPosts, getPostBySlug } from '@/app/lib/posts'
import ReactMarkdown from 'react-markdown'

// 生成静态路径
// 这个函数告诉 Next.js 需要预生成哪些页面
export async function generateStaticParams() {
  const posts = await getPosts()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

// 生成动态元数据（SEO）
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    return {
      title: '文章未找到',
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}

// 页面组件
export default async function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const post = await getPostBySlug(params.slug)

  // 如果文章不存在，显示 404
  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <article className="container mx-auto px-4 py-12 max-w-3xl">
        {/* Navigation */}
        <Link
          href="/blog"
          className="text-blue-600 hover:text-blue-700 dark:text-blue-400 mb-6 inline-block"
        >
          ← 返回博客列表
        </Link>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 text-sm rounded-full">
              {post.category}
            </span>
            <span className="text-gray-500 dark:text-gray-400 text-sm">
              {post.readTime}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
            <span>作者：{post.author}</span>
            <span>•</span>
            <time>{post.date}</time>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none bg-white dark:bg-gray-800 rounded-lg p-8 shadow-md">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {/* Explanation Box */}
        <div className="mt-12 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-3 text-green-900 dark:text-green-100">
            ✨ 这个页面的特殊之处
          </h2>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                使用 <code className="bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">generateStaticParams()</code> 预生成所有文章页面
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                使用 <code className="bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">generateMetadata()</code> 动态生成 SEO 元数据
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                动态路由：<code className="bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">/blog/[slug]</code>
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                如果文章不存在，使用 <code className="bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">notFound()</code> 显示 404
              </span>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <Link
            href="/blog"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            查看更多文章
          </Link>
        </div>
      </article>
    </div>
  )
}

