import React, { useRef, useState, useEffect } from 'react'
import './RefExample.css'

/**
 * useRef 示例组件 - 学习 DOM 引用和值保存
 * 
 * 这个组件演示了：
 * 1. useRef 获取 DOM 元素引用
 * 2. useRef 保存不触发重新渲染的值
 * 3. 聚焦输入框
 * 4. 访问子组件的方法（forwardRef）
 */

function RefExample() {
  const [count, setCount] = useState(0)
  const inputRef = useRef(null)
  const countRef = useRef(0)
  const prevCountRef = useRef()

  // 聚焦输入框
  const handleFocus = () => {
    inputRef.current?.focus()
  }

  // 获取输入框的值（不触发重新渲染）
  const handleGetValue = () => {
    alert(`输入框的值：${inputRef.current?.value}`)
  }

  // 使用 ref 保存不触发渲染的值
  const handleIncrement = () => {
    countRef.current += 1
    setCount(count + 1)
    console.log('countRef.current:', countRef.current)
  }

  // 保存上一次的值
  useEffect(() => {
    prevCountRef.current = count
  })

  return (
    <div className="ref-example">
      <h2>useRef 示例</h2>

      <div className="ref-section">
        <h3>1. 获取 DOM 元素引用</h3>
        <div className="ref-demo">
          <input
            ref={inputRef}
            type="text"
            placeholder="点击按钮聚焦我"
            className="ref-input"
          />
          <div className="ref-buttons">
            <button onClick={handleFocus} className="btn-ref">
              聚焦输入框
            </button>
            <button onClick={handleGetValue} className="btn-ref">
              获取输入框值
            </button>
          </div>
        </div>
      </div>

      <div className="ref-section">
        <h3>2. 保存不触发重新渲染的值</h3>
        <div className="ref-demo">
          <p>当前 count（会触发渲染）：<strong>{count}</strong></p>
          <p>countRef.current（不触发渲染）：<strong>{countRef.current}</strong></p>
          <p>上一次 count：<strong>{prevCountRef.current ?? '无'}</strong></p>
          <button onClick={handleIncrement} className="btn-ref">
            增加计数
          </button>
          <p className="ref-note">
            💡 countRef.current 的值会变化，但不会触发组件重新渲染
          </p>
        </div>
      </div>

      <div className="ref-section">
        <h3>3. 自动聚焦示例</h3>
        <AutoFocusInput />
      </div>

      <div className="ref-info">
        <h3>💡 useRef 知识点：</h3>
        <ul>
          <li><strong>获取 DOM 引用</strong>：通过 ref 属性访问 DOM 元素</li>
          <li><strong>保存值</strong>：ref.current 可以保存任何值</li>
          <li><strong>不触发渲染</strong>：修改 ref.current 不会触发组件重新渲染</li>
          <li><strong>持久化</strong>：ref 在组件重新渲染时保持不变</li>
          <li><strong>常见用途</strong>：聚焦、滚动、保存定时器 ID、保存上一次的值</li>
        </ul>
      </div>
    </div>
  )
}

// 自动聚焦的输入框组件
function AutoFocusInput() {
  const inputRef = useRef(null)

  useEffect(() => {
    // 组件挂载时自动聚焦
    inputRef.current?.focus()
  }, [])

  return (
    <div className="auto-focus-demo">
      <input
        ref={inputRef}
        type="text"
        placeholder="这个输入框会自动聚焦"
        className="ref-input"
      />
      <p className="ref-note">组件挂载时自动聚焦</p>
    </div>
  )
}

export default RefExample




