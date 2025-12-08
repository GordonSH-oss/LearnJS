import Link from 'next/link'
import { getProducts, getCategories } from '../lib/products'
import ProductsClient from './ProductsClient'

// 这个页面使用服务端渲染 (SSR)
// 每次请求时都会重新渲染
export const dynamic = 'force-dynamic'

interface ProductsPageProps {
  searchParams: {
    search?: string
    category?: string
    sortBy?: 'price' | 'rating' | 'name'
    order?: 'asc' | 'desc'
  }
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  // 在服务器端获取数据（每次请求都会执行）
  const products = await getProducts(searchParams)
  const categories = getCategories()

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
            🛍️ 产品列表示例
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            学习服务端渲染（SSR）和实时数据获取
          </p>
        </div>

        {/* Explanation */}
        <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-3 text-purple-900 dark:text-purple-100">
            💡 这个页面是如何工作的？
          </h2>
          <ul className="space-y-2 text-purple-800 dark:text-purple-200">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                设置 <code className="bg-purple-100 dark:bg-purple-900 px-2 py-0.5 rounded">dynamic = 'force-dynamic'</code> 强制使用 SSR
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                使用 <code className="bg-purple-100 dark:bg-purple-900 px-2 py-0.5 rounded">searchParams</code> 获取 URL 查询参数
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                每次访问都会在服务器端重新获取数据，确保数据始终是最新的
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                适合需要实时数据、用户特定内容的场景
              </span>
            </li>
          </ul>
        </div>

        {/* Client Component for Filters */}
        <ProductsClient
          products={products}
          categories={categories}
          currentSearch={searchParams.search || ''}
          currentCategory={searchParams.category || 'all'}
          currentSortBy={searchParams.sortBy || 'name'}
          currentOrder={searchParams.order || 'asc'}
        />

        {/* Info Box */}
        <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h3 className="font-bold mb-2 text-gray-900 dark:text-white">
            🎓 学习要点
          </h3>
          <ul className="space-y-1 text-gray-700 dark:text-gray-300 text-sm">
            <li>• 这个页面每次访问都会重新渲染（SSR）</li>
            <li>• URL 查询参数改变时，页面会重新获取数据</li>
            <li>• 搜索、筛选、排序都会触发服务器端渲染</li>
            <li>• 查看 app/products/page.tsx 了解实现</li>
            <li>• 尝试修改 URL 参数：?category=教程&sortBy=price&order=desc</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

