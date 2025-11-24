import React, { useState } from 'react'
import './TodoList.css'

/**
 * 待办事项列表组件 - 学习列表渲染和状态管理
 * 
 * 这个组件演示了：
 * 1. 如何管理数组状态
 * 2. 如何渲染列表（map 方法）
 * 3. 如何添加和删除列表项
 * 4. 如何给列表项添加 key 属性
 */
function TodoList() {
  // 待办事项列表状态
  const [todos, setTodos] = useState([
    { id: 1, text: '学习 React 基础', completed: false },
    { id: 2, text: '练习组件开发', completed: false },
  ])
  
  // 输入框的值
  const [inputValue, setInputValue] = useState('')

  // 添加新的待办事项
  const addTodo = () => {
    if (inputValue.trim() === '') {
      alert('请输入待办事项！')
      return
    }

    const newTodo = {
      id: Date.now(), // 使用时间戳作为唯一 ID
      text: inputValue,
      completed: false,
    }

    // 使用函数式更新，确保获取最新的状态
    setTodos([...todos, newTodo])
    setInputValue('') // 清空输入框
  }

  // 切换待办事项的完成状态
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // 删除待办事项
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // 计算未完成的待办事项数量
  const incompleteCount = todos.filter(todo => !todo.completed).length

  return (
    <div className="todo-container">
      <h2>待办事项列表</h2>
      
      <div className="todo-input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="输入新的待办事项..."
          className="todo-input"
        />
        <button onClick={addTodo} className="btn btn-add">
          添加
        </button>
      </div>

      <div className="todo-stats">
        <p>总计：{todos.length} 项 | 未完成：{incompleteCount} 项</p>
      </div>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <li className="todo-empty">暂无待办事项，添加一个吧！</li>
        ) : (
          todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="todo-checkbox"
              />
              <span className="todo-text">{todo.text}</span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="btn btn-delete"
              >
                删除
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}

export default TodoList

