import Link from 'next/link'
import TodoForm from './TodoForm'
import FeedbackForm from './FeedbackForm'
import { getTodos } from '../actions/todos'

export default async function FormsPage() {
  const todos = await getTodos()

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
            📋 Server Actions 表单示例
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            学习使用 Server Actions 处理表单提交
          </p>
        </div>

        {/* Explanation */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-3 text-yellow-900 dark:text-yellow-100">
            💡 Server Actions 说明
          </h2>
          <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                使用 <code className="bg-yellow-100 dark:bg-yellow-900 px-2 py-0.5 rounded">'use server'</code> 声明服务器函数
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                在表单的 <code className="bg-yellow-100 dark:bg-yellow-900 px-2 py-0.5 rounded">action</code> 属性中直接使用
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>
                使用 <code className="bg-yellow-100 dark:bg-yellow-900 px-2 py-0.5 rounded">revalidatePath()</code> 重新验证页面数据
              </span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>无需创建 API 路由，直接调用服务器函数</span>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Todo List */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                待办事项列表
              </h2>
              
              <TodoForm />

              {/* Todos List */}
              <div className="mt-6 space-y-2">
                {todos.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                    还没有待办事项，添加一个吧！
                  </p>
                ) : (
                  todos.map((todo) => (
                    <div
                      key={todo.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <form action={async () => {
                        'use server'
                        const { toggleTodo } = await import('../actions/todos')
                        await toggleTodo(todo.id)
                      }}>
                        <button
                          type="submit"
                          className="flex-shrink-0"
                        >
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            todo.completed
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-300 dark:border-gray-600'
                          }`}>
                            {todo.completed && (
                              <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={3}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                        </button>
                      </form>

                      <span
                        className={`flex-1 ${
                          todo.completed
                            ? 'line-through text-gray-500 dark:text-gray-400'
                            : 'text-gray-900 dark:text-white'
                        }`}
                      >
                        {todo.text}
                      </span>

                      <form action={async () => {
                        'use server'
                        const { deleteTodo } = await import('../actions/todos')
                        await deleteTodo(todo.id)
                      }}>
                        <button
                          type="submit"
                          className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </form>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Code Example */}
            <div className="bg-gray-900 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold mb-3 text-white">
                📝 Server Action 代码示例
              </h3>
              <pre className="text-sm text-green-400 overflow-auto">
{`'use server'

import { revalidatePath } from 'next/cache'

export async function createTodo(formData: FormData) {
  const text = formData.get('text')
  
  // 保存到数据库
  await db.todos.create({ text })
  
  // 重新验证页面
  revalidatePath('/forms')
  
  return { success: true }
}`}
              </pre>
            </div>
          </div>

          {/* Right Column - Feedback Form */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                反馈表单
              </h2>
              
              <FeedbackForm />
            </div>

            {/* Info Box */}
            <div className="mt-6 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <h3 className="font-bold mb-3 text-blue-900 dark:text-blue-100">
                🎓 学习要点
              </h3>
              <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Server Actions 在服务器端执行</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>可以直接访问数据库和后端资源</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>自动处理序列化和反序列化</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>支持渐进式增强（无 JS 也能工作）</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>使用 useFormState 处理加载和错误状态</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>查看 app/actions/todos.ts 了解实现</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

