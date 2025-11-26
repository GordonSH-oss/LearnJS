import React from 'react'
import useCounter from '../hooks/useCounter'
import './CustomHookExample.css'

/**
 * 自定义 Hook 示例组件
 * 
 * 这个组件演示了：
 * 1. 如何使用自定义 Hook
 * 2. 如何在多个组件中复用逻辑
 * 3. 自定义 Hook 的优势
 */

function Counter1() {
  const { count, increment, decrement, reset } = useCounter(0, 1)

  return (
    <div className="counter-item">
      <h3>计数器 1（步长：1）</h3>
      <div className="counter-display">
        <button onClick={decrement}>-</button>
        <span>{count}</span>
        <button onClick={increment}>+</button>
      </div>
      <button onClick={reset} className="btn-reset">重置</button>
    </div>
  )
}

function Counter2() {
  const { count, increment, decrement, reset } = useCounter(10, 5)

  return (
    <div className="counter-item">
      <h3>计数器 2（初始值：10，步长：5）</h3>
      <div className="counter-display">
        <button onClick={decrement}>-</button>
        <span>{count}</span>
        <button onClick={increment}>+</button>
      </div>
      <button onClick={reset} className="btn-reset">重置</button>
    </div>
  )
}

function CustomHookExample() {
  return (
    <div className="custom-hook-example">
      <h2>自定义 Hook 示例</h2>

      <div className="hook-section">
        <h3>使用同一个自定义 Hook，但配置不同</h3>
        <div className="counters-container">
          <Counter1 />
          <Counter2 />
        </div>
      </div>

      <div className="hook-info">
        <h3>💡 自定义 Hook 知识点：</h3>
        <ul>
          <li><strong>命名规则</strong>：必须以 "use" 开头（如 useCounter）</li>
          <li><strong>复用逻辑</strong>：可以在多个组件中复用相同的状态逻辑</li>
          <li><strong>提取逻辑</strong>：将组件逻辑提取到可复用的函数中</li>
          <li><strong>可以调用其他 Hook</strong>：自定义 Hook 内部可以使用 useState、useEffect 等</li>
          <li><strong>返回任意值</strong>：可以返回状态、函数、对象等</li>
          <li><strong>优势</strong>：减少代码重复，提高可维护性</li>
        </ul>
      </div>
    </div>
  )
}

export default CustomHookExample




