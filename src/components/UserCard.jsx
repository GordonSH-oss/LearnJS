import React, { useState, useEffect } from 'react'
import './UserCard.css'

/**
 * 用户卡片组件 - 学习 useEffect Hook 和条件渲染
 * 
 * 这个组件演示了：
 * 1. useEffect Hook 的使用
 * 2. 条件渲染
 * 3. 异步数据加载
 * 4. 加载状态的处理
 */
function UserCard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // 模拟获取用户数据
  const fetchUser = async () => {
    setLoading(true)
    // 模拟 API 请求延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟用户数据
    const mockUser = {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com',
      avatar: '👤',
      bio: '这是一个 React 学习者',
      joinDate: '2024-01-01',
    }
    
    setUser(mockUser)
    setLoading(false)
  }

  // useEffect 在组件挂载时执行
  useEffect(() => {
    fetchUser()
  }, []) // 空依赖数组表示只在组件挂载时执行一次

  // 刷新用户数据
  const handleRefresh = () => {
    fetchUser()
  }

  return (
    <div className="user-card-container">
      <h2>用户卡片示例</h2>
      
      {loading ? (
        <div className="loading">
          <p>加载中...</p>
        </div>
      ) : user ? (
        <div className="user-card">
          <div className="user-avatar">{user.avatar}</div>
          <h3 className="user-name">{user.name}</h3>
          <p className="user-email">{user.email}</p>
          <p className="user-bio">{user.bio}</p>
          <div className="user-info">
            <span>加入日期：{user.joinDate}</span>
          </div>
          <button onClick={handleRefresh} className="btn btn-refresh">
            刷新数据
          </button>
        </div>
      ) : (
        <div className="error">
          <p>无法加载用户数据</p>
        </div>
      )}

      <div className="user-card-info">
        <p>💡 这个组件演示了：</p>
        <ul>
          <li>useEffect Hook 的使用</li>
          <li>条件渲染（loading、user、error 状态）</li>
          <li>异步数据加载</li>
        </ul>
      </div>
    </div>
  )
}

export default UserCard

