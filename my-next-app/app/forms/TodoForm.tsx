'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { createTodo } from '../actions/todos'

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {pending ? '添加中...' : '添加'}
    </button>
  )
}

export default function TodoForm() {
  const [state, formAction] = useFormState(createTodo, null)

  return (
    <form action={formAction} className="space-y-3">
      {state?.error && (
        <div className="px-4 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-200 text-sm">
          {state.error}
        </div>
      )}

      {state?.success && (
        <div className="px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-200 text-sm">
          待办事项已添加！
        </div>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          name="text"
          placeholder="输入待办事项..."
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />
        <SubmitButton />
      </div>
    </form>
  )
}

