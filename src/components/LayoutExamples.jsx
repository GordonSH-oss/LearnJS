import React from 'react'
import './LayoutExamples.css'

/**
 * 布局示例组件 - 展示各种布局技巧
 * 
 * 这个组件演示了：
 * 1. Flexbox 布局
 * 2. Grid 布局
 * 3. 居中布局
 * 4. 响应式布局
 */
function LayoutExamples() {
  return (
    <div className="layout-examples">
      <h1>CSS 布局示例</h1>

      {/* 1. Flexbox 横向布局 */}
      <section className="example-section">
        <h2>1. Flexbox 横向布局</h2>
        <div className="flex-row">
          <div className="box">Box 1</div>
          <div className="box">Box 2</div>
          <div className="box">Box 3</div>
        </div>
      </section>

      {/* 2. Flexbox 纵向布局 */}
      <section className="example-section">
        <h2>2. Flexbox 纵向布局</h2>
        <div className="flex-column">
          <div className="box">Box 1</div>
          <div className="box">Box 2</div>
          <div className="box">Box 3</div>
        </div>
      </section>

      {/* 3. Flexbox 居中 */}
      <section className="example-section">
        <h2>3. Flexbox 完全居中</h2>
        <div className="flex-center">
          <div className="box">居中内容</div>
        </div>
      </section>

      {/* 4. Flexbox 两端对齐 */}
      <section className="example-section">
        <h2>4. Flexbox 两端对齐</h2>
        <div className="flex-between">
          <div className="box">左侧</div>
          <div className="box">右侧</div>
        </div>
      </section>

      {/* 5. Grid 网格布局 */}
      <section className="example-section">
        <h2>5. Grid 网格布局</h2>
        <div className="grid-container">
          <div className="box">1</div>
          <div className="box">2</div>
          <div className="box">3</div>
          <div className="box">4</div>
          <div className="box">5</div>
          <div className="box">6</div>
        </div>
      </section>

      {/* 6. Grid 响应式网格 */}
      <section className="example-section">
        <h2>6. Grid 响应式网格（自适应列数）</h2>
        <div className="grid-responsive">
          <div className="box">Card 1</div>
          <div className="box">Card 2</div>
          <div className="box">Card 3</div>
          <div className="box">Card 4</div>
          <div className="box">Card 5</div>
          <div className="box">Card 6</div>
        </div>
      </section>

      {/* 7. 两栏布局 */}
      <section className="example-section">
        <h2>7. 两栏布局（Flexbox）</h2>
        <div className="two-column">
          <aside className="sidebar">侧边栏<br/>200px</aside>
          <main className="main-content">主内容区域<br/>占据剩余空间</main>
        </div>
      </section>

      {/* 8. 三栏布局 */}
      <section className="example-section">
        <h2>8. 三栏布局（Grid）</h2>
        <div className="three-column">
          <div className="left">左侧<br/>200px</div>
          <div className="center">中间<br/>自适应</div>
          <div className="right">右侧<br/>200px</div>
        </div>
      </section>

      {/* 9. 固定定位 */}
      <section className="example-section">
        <h2>9. 固定定位（Fixed）</h2>
        <div className="fixed-demo">
          <div className="fixed-box">固定定位元素（滚动页面时保持位置）</div>
        </div>
      </section>

      {/* 10. 粘性定位 */}
      <section className="example-section">
        <h2>10. 粘性定位（Sticky）</h2>
        <div className="sticky-container">
          <div className="sticky-header">粘性头部（滚动到顶部时固定）</div>
          <div className="sticky-content">
            <p>内容 1</p>
            <p>内容 2</p>
            <p>内容 3</p>
            <p>内容 4</p>
            <p>内容 5</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LayoutExamples

