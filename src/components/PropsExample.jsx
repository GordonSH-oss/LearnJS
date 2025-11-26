import React, { useState } from 'react'
import './PropsExample.css'

/**
 * Props 示例组件 - 学习组件间数据传递
 * 
 * 这个组件演示了：
 * 1. Props 的传递和接收
 * 2. 父子组件通信
 * 3. 函数作为 Props 传递
 * 4. Props 的类型和默认值
 */

// 子组件：接收 Props
function UserCard({ name, age, email, onUpdate }) {
  return (
    <div className="user-card-props">
      <h3>用户信息卡片</h3>
      <p><strong>姓名：</strong>{name}</p>
      <p><strong>年龄：</strong>{age}</p>
      <p><strong>邮箱：</strong>{email}</p>
      <button onClick={() => onUpdate(name)} className="btn-update">
        更新父组件状态
      </button>
    </div>
  )
}

// 子组件：接收函数作为 Props
function Counter({ count, onIncrement, onDecrement }) {
  return (
    <div className="counter-props">
      <h3>计数器（通过 Props 控制）</h3>
      <div className="counter-display">
        <button onClick={onDecrement} className="btn-counter">-</button>
        <span className="count-value">{count}</span>
        <button onClick={onIncrement} className="btn-counter">+</button>
      </div>
    </div>
  )
}

// 主组件：传递 Props
function PropsExample() {
  const [userName, setUserName] = useState('张三')
  const [userAge, setUserAge] = useState(25)
  const [userEmail, setUserEmail] = useState('zhangsan@example.com')
  const [count, setCount] = useState(0)

  const handleUpdate = (name) => {
    alert(`从子组件接收到：${name}`)
    setUserName(name + '（已更新）')
  }

  return (
    <div className="props-example">
      <h2>Props 示例</h2>
      
      <div className="props-section">
        <h3>1. 传递数据给子组件</h3>
        <div className="props-controls">
          <div className="input-group">
            <label>姓名：</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="props-input"
            />
          </div>
          <div className="input-group">
            <label>年龄：</label>
            <input
              type="number"
              value={userAge}
              onChange={(e) => setUserAge(Number(e.target.value))}
              className="props-input"
            />
          </div>
          <div className="input-group">
            <label>邮箱：</label>
            <input
              type="email"
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              className="props-input"
            />
          </div>
        </div>
        
        <UserCard
          name={userName}
          age={userAge}
          email={userEmail}
          onUpdate={handleUpdate}
        />
      </div>

      <div className="props-section">
        <h3>2. 传递函数给子组件（子组件可以更新父组件状态）</h3>
        <Counter
          count={count}
          onIncrement={() => setCount(count + 1)}
          onDecrement={() => setCount(count - 1)}
        />
      </div>

      <div className="props-info">
        <h3>💡 Props 知识点：</h3>
        <ul>
          <li><strong>Props 是只读的</strong>：子组件不能直接修改 Props</li>
          <li><strong>数据向下流动</strong>：数据从父组件流向子组件</li>
          <li><strong>函数向上通信</strong>：子组件通过调用父组件传递的函数来更新父组件状态</li>
          <li><strong>Props 可以是任何类型</strong>：字符串、数字、对象、数组、函数等</li>
        </ul>
      </div>
    </div>
  )
}

export default PropsExample




