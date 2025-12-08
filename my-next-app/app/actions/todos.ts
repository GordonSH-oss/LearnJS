'use server'

import { revalidatePath } from 'next/cache'

// 模拟数据库
const todos: Array<{ id: number; text: string; completed: boolean }> = []

// Server Action: 创建待办事项
export async function createTodo(formData: FormData) {
  const text = formData.get('text') as string

  // 验证
  if (!text || text.trim().length === 0) {
    return {
      error: '待办事项不能为空',
    }
  }

  // 模拟延迟
  await new Promise((resolve) => setTimeout(resolve, 500))

  // 创建待办事项
  const newTodo = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  }

  todos.push(newTodo)

  // 重新验证页面
  revalidatePath('/forms')

  return {
    success: true,
    data: newTodo,
  }
}

// Server Action: 切换完成状态
export async function toggleTodo(id: number) {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const todo = todos.find((t) => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }

  revalidatePath('/forms')

  return { success: true }
}

// Server Action: 删除待办事项
export async function deleteTodo(id: number) {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const index = todos.findIndex((t) => t.id === id)
  if (index !== -1) {
    todos.splice(index, 1)
  }

  revalidatePath('/forms')

  return { success: true }
}

// 获取所有待办事项
export async function getTodos() {
  return [...todos]
}

// Server Action: 发送反馈
export async function submitFeedback(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const message = formData.get('message') as string

  // 验证
  if (!name || !email || !message) {
    return {
      error: '所有字段都是必填的',
    }
  }

  if (!email.includes('@')) {
    return {
      error: '请输入有效的邮箱地址',
    }
  }

  // 模拟发送
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return {
    success: true,
    message: '反馈已提交，感谢您的宝贵意见！',
  }
}

