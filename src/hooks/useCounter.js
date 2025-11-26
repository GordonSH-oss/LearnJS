/**
 * 自定义 Hook：useCounter
 * 
 * 这个自定义 Hook 演示了：
 * 1. 如何创建自定义 Hook
 * 2. 如何复用状态逻辑
 * 3. Hook 的命名规则（必须以 use 开头）
 */

import { useState } from 'react'

function useCounter(initialValue = 0, step = 1) {
  const [count, setCount] = useState(initialValue)

  const increment = () => {
    setCount(prev => prev + step)
  }

  const decrement = () => {
    setCount(prev => prev - step)
  }

  const reset = () => {
    setCount(initialValue)
  }

  return {
    count,
    increment,
    decrement,
    reset,
  }
}

export default useCounter




