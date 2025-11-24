import React, { useState } from 'react'
import './Counter.css'

/**
 * 计数器组件 - 学习 useState Hook
 * 
 * 这个组件演示了：
 * 1. 如何使用 useState 管理状态
 * 2. 如何更新状态
 * 3. 事件处理函数的使用
 */
function Counter() {
  // useState 返回一个数组：[当前值, 更新函数]
  const [count, setCount] = useState(0)

  // 增加计数
  const increment = () => {
    setCount(count + 1)
  }

  // 减少计数
  const decrement = () => {
    setCount(count - 1)
  }

  // 重置计数
  const reset = () => {
    setCount(0)
  }

  return (
    <div className="counter-container">
      <h2>计数器示例</h2>
      <div className="counter-display">
        <span className="count-value">{count}</span>
      </div>
      <div className="counter-buttons">
        <button onClick={decrement} className="btn btn-decrement">
          - 减少
        </button>
        <button onClick={reset} className="btn btn-reset">
          重置
        </button>
        <button onClick={increment} className="btn btn-increment">
          + 增加
        </button>
      </div>
      <div className="counter-info">
        <p>💡 提示：点击按钮来改变计数器的值</p>
        <p>当前状态值：{count}</p>
      </div>
    </div>
  )
}

export default Counter

