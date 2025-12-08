import React, { useState } from 'react'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import UserCard from './components/UserCard'
import PropsExample from './components/PropsExample'
import FormExample from './components/FormExample'
import RefExample from './components/RefExample'
import ContextExample from './components/ContextExample'
import CustomHookExample from './components/CustomHookExample'
import ImageAnnotationExample from './components/ImageAnnotationExample'
import ImageAnnotationEditorExample from './components/ImageAnnotationEditorExample'
import NextJsExamples from './components/NextJsExamples'
import NextJsComparison from './components/NextJsComparison'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 React 学习项目</h1>
        <nav className="nav">
          <button 
            onClick={() => setCurrentView('home')}
            className={currentView === 'home' ? 'active' : ''}
          >
            首页
          </button>
          <button 
            onClick={() => setCurrentView('counter')}
            className={currentView === 'counter' ? 'active' : ''}
          >
            计数器示例
          </button>
          <button 
            onClick={() => setCurrentView('todo')}
            className={currentView === 'todo' ? 'active' : ''}
          >
            待办事项
          </button>
          <button 
            onClick={() => setCurrentView('user')}
            className={currentView === 'user' ? 'active' : ''}
          >
            用户卡片
          </button>
          <button 
            onClick={() => setCurrentView('props')}
            className={currentView === 'props' ? 'active' : ''}
          >
            Props 传递
          </button>
          <button 
            onClick={() => setCurrentView('form')}
            className={currentView === 'form' ? 'active' : ''}
          >
            表单处理
          </button>
          <button 
            onClick={() => setCurrentView('ref')}
            className={currentView === 'ref' ? 'active' : ''}
          >
            useRef
          </button>
          <button 
            onClick={() => setCurrentView('context')}
            className={currentView === 'context' ? 'active' : ''}
          >
            Context API
          </button>
          <button 
            onClick={() => setCurrentView('custom-hook')}
            className={currentView === 'custom-hook' ? 'active' : ''}
          >
            自定义 Hook
          </button>
          <button 
            onClick={() => setCurrentView('image-annotation')}
            className={currentView === 'image-annotation' ? 'active' : ''}
          >
            图片标注
          </button>
          <button 
            onClick={() => setCurrentView('image-annotation-editor')}
            className={currentView === 'image-annotation-editor' ? 'active' : ''}
          >
            图片标注编辑器
          </button>
          <button 
            onClick={() => setCurrentView('nextjs')}
            className={currentView === 'nextjs' ? 'active' : ''}
          >
            Next.js 示例
          </button>
          <button 
            onClick={() => setCurrentView('nextjs-comparison')}
            className={currentView === 'nextjs-comparison' ? 'active' : ''}
          >
            React vs Next.js
          </button>
        </nav>
      </header>

      <main className="app-main">
        {currentView === 'home' && (
          <div className="home">
            <h2>欢迎来到 React 学习项目！</h2>
            <div className="feature-list">
              <div className="feature-card">
                <h3>📦 组件化开发</h3>
                <p>学习如何创建和使用 React 组件</p>
              </div>
              <div className="feature-card">
                <h3>🔄 状态管理</h3>
                <p>使用 useState Hook 管理组件状态</p>
              </div>
              <div className="feature-card">
                <h3>🎨 事件处理</h3>
                <p>学习如何处理用户交互事件</p>
              </div>
              <div className="feature-card">
                <h3>📝 列表渲染</h3>
                <p>学习如何渲染动态列表数据</p>
              </div>
              <div className="feature-card">
                <h3>🔗 Props 传递</h3>
                <p>学习组件间数据传递和通信</p>
              </div>
              <div className="feature-card">
                <h3>📋 表单处理</h3>
                <p>学习受控组件和表单验证</p>
              </div>
              <div className="feature-card">
                <h3>🎯 useRef Hook</h3>
                <p>学习 DOM 引用和值保存</p>
              </div>
              <div className="feature-card">
                <h3>🌐 Context API</h3>
                <p>学习全局状态管理</p>
              </div>
              <div className="feature-card">
                <h3>🪝 自定义 Hook</h3>
                <p>学习逻辑复用和代码组织</p>
              </div>
              <div className="feature-card">
                <h3>📝 图片标注</h3>
                <p>在图片上添加箭头、文字和超链接</p>
              </div>
              <div className="feature-card">
                <h3>🚀 Next.js 示例</h3>
                <p>学习 Next.js 代码模式和最佳实践</p>
              </div>
              <div className="feature-card">
                <h3>⚖️ React vs Next.js</h3>
                <p>对比相同功能在两个框架中的实现</p>
              </div>
            </div>
          </div>
        )}
        
        {currentView === 'counter' && <Counter />}
        {currentView === 'todo' && <TodoList />}
        {currentView === 'user' && <UserCard />}
        {currentView === 'props' && <PropsExample />}
        {currentView === 'form' && <FormExample />}
        {currentView === 'ref' && <RefExample />}
        {currentView === 'context' && <ContextExample />}
        {currentView === 'custom-hook' && <CustomHookExample />}
        {currentView === 'image-annotation' && <ImageAnnotationExample />}
        {currentView === 'image-annotation-editor' && <ImageAnnotationEditorExample />}
        {currentView === 'nextjs' && <NextJsExamples />}
        {currentView === 'nextjs-comparison' && <NextJsComparison />}
      </main>
    </div>
  )
}

export default App

