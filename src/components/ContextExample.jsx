import React, { createContext, useContext, useState } from 'react'
import './ContextExample.css'

/**
 * Context API 示例组件 - 学习全局状态管理
 * 
 * 这个组件演示了：
 * 1. 创建 Context
 * 2. 使用 Provider 提供值
 * 3. 使用 useContext Hook 消费值
 * 4. 跨组件传递数据（避免 Props 层层传递）
 */

// 1. 创建 Context
const ThemeContext = createContext()
const UserContext = createContext()

// 2. Provider 组件
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: '张三',
    role: '开发者',
  })

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

// 3. 消费 Context 的子组件
function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div className="theme-button">
      <p>当前主题：<strong>{theme === 'light' ? '浅色' : '深色'}</strong></p>
      <button onClick={toggleTheme} className={`btn-theme ${theme}`}>
        切换主题
      </button>
    </div>
  )
}

function ThemeDisplay() {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`theme-display ${theme}`}>
      <h3>主题显示区域</h3>
      <p>这个区域会根据主题改变样式</p>
    </div>
  )
}

function UserInfo() {
  const { user, setUser } = useContext(UserContext)

  return (
    <div className="user-info">
      <h3>用户信息</h3>
      <p>姓名：{user.name}</p>
      <p>角色：{user.role}</p>
      <button
        onClick={() => setUser({ ...user, name: '李四' })}
        className="btn-update"
      >
        更新用户名
      </button>
    </div>
  )
}

function NestedComponent() {
  // 可以嵌套多层，仍然可以访问 Context
  return (
    <div className="nested">
      <h4>嵌套组件（无需传递 Props）</h4>
      <ThemeButton />
      <UserInfo />
    </div>
  )
}

// 4. 主组件
function ContextExample() {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="context-example">
          <h2>Context API 示例</h2>

          <div className="context-section">
            <h3>1. 主题 Context</h3>
            <ThemeButton />
            <ThemeDisplay />
          </div>

          <div className="context-section">
            <h3>2. 用户 Context</h3>
            <UserInfo />
          </div>

          <div className="context-section">
            <h3>3. 嵌套组件示例</h3>
            <NestedComponent />
          </div>

          <div className="context-info">
            <h3>💡 Context API 知识点：</h3>
            <ul>
              <li><strong>解决 Props 层层传递</strong>：避免通过多层组件传递数据</li>
              <li><strong>全局状态管理</strong>：在多个组件间共享状态</li>
              <li><strong>createContext</strong>：创建 Context</li>
              <li><strong>Provider</strong>：提供值给子组件</li>
              <li><strong>useContext</strong>：在子组件中消费 Context</li>
              <li><strong>适用场景</strong>：主题、用户信息、语言等全局数据</li>
            </ul>
          </div>
        </div>
      </UserProvider>
    </ThemeProvider>
  )
}

export default ContextExample




