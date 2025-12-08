import Link from 'next/link'

export default function Home() {
  const examples = [
    {
      title: '📝 博客系统',
      description: '学习静态生成（SSG）和增量静态再生成（ISR）',
      href: '/blog',
      topics: ['getStaticProps', 'getStaticPaths', 'ISR', '动态路由'],
    },
    {
      title: '🛍️ 产品列表',
      description: '学习服务端渲染（SSR）和数据获取',
      href: '/products',
      topics: ['getServerSideProps', 'SSR', '实时数据', '搜索和筛选'],
    },
    {
      title: '🔌 API 路由',
      description: '学习创建和使用 API 端点',
      href: '/api-demo',
      topics: ['API Routes', 'RESTful', 'CRUD 操作', '错误处理'],
    },
    {
      title: '📋 表单处理',
      description: '学习 Server Actions 和表单提交',
      href: '/forms',
      topics: ['Server Actions', '表单验证', 'revalidatePath', '乐观更新'],
    },
    {
      title: '⚡ Streaming 示例',
      description: '学习流式渲染和 Suspense',
      href: '/streaming',
      topics: ['Streaming', 'Suspense', '并行数据获取', '加载状态'],
    },
    {
      title: '🎨 图片优化',
      description: '学习 Next.js Image 组件',
      href: '/images',
      topics: ['Image 组件', '自动优化', '响应式图片', '占位符'],
    },
    {
      title: '🔐 认证示例',
      description: '学习用户认证和授权',
      href: '/auth',
      topics: ['登录/注册', 'Session', '受保护路由', 'Middleware'],
    },
    {
      title: '📊 仪表盘',
      description: '学习并行路由和复杂布局',
      href: '/dashboard',
      topics: ['并行路由', '布局', 'Loading', 'Error Boundaries'],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Next.js 学习项目
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            通过实际案例学习 Next.js 核心功能
          </p>
          <div className="mt-6 flex gap-4 justify-center">
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-80 transition-opacity"
            >
              官方文档
            </a>
            <a
              href="https://github.com/vercel/next.js/tree/canary/examples"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border-2 border-black dark:border-white text-black dark:text-white rounded-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
            >
              示例库
            </a>
          </div>
        </header>

        {/* Examples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {examples.map((example) => (
            <Link
              key={example.href}
              href={example.href}
              className="group block p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:scale-105"
            >
              <div className="mb-4">
                <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {example.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {example.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {example.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 text-xs rounded-full"
                  >
                    {topic}
                  </span>
                ))}
              </div>
              
              <div className="mt-4 flex items-center text-blue-600 dark:text-blue-400 group-hover:translate-x-2 transition-transform">
                <span className="text-sm font-medium">查看示例</span>
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Learning Path */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
            🎓 学习路径建议
          </h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                1
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 text-gray-800 dark:text-white">
                  从基础开始
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  先学习<strong>博客系统</strong>，理解静态生成和 ISR
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                2
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 text-gray-800 dark:text-white">
                  理解服务端渲染
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  学习<strong>产品列表</strong>，掌握 SSR 和实时数据
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                3
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 text-gray-800 dark:text-white">
                  掌握 API 开发
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  学习<strong>API 路由</strong>和<strong>表单处理</strong>
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                4
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 text-gray-800 dark:text-white">
                  优化用户体验
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  学习<strong>Streaming</strong>、<strong>图片优化</strong>和<strong>仪表盘</strong>
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4">
                5
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 text-gray-800 dark:text-white">
                  实现完整功能
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  学习<strong>认证示例</strong>，构建完整的应用
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">📖 学习文档</h3>
            <p className="text-blue-100 mb-4 text-sm">
              查看 learning/ 目录下的详细文档
            </p>
            <ul className="space-y-2 text-sm">
              <li>• Next.js 学习指南</li>
              <li>• 路由系统详解</li>
              <li>• 数据获取方法</li>
              <li>• API 路由开发</li>
            </ul>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">💻 代码示例</h3>
            <p className="text-purple-100 mb-4 text-sm">
              每个案例都包含完整的代码
            </p>
            <ul className="space-y-2 text-sm">
              <li>• Server Components</li>
              <li>• Client Components</li>
              <li>• API Routes</li>
              <li>• Server Actions</li>
            </ul>
          </div>
          
          <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">🚀 最佳实践</h3>
            <p className="text-pink-100 mb-4 text-sm">
              学习生产级代码规范
            </p>
            <ul className="space-y-2 text-sm">
              <li>• 错误处理</li>
              <li>• 加载状态</li>
              <li>• SEO 优化</li>
              <li>• 性能优化</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
