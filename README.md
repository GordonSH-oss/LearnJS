# React & Next.js 学习项目

这是一个用于学习 React 和 Next.js 的项目，包含了多个实用的示例组件和详细的学习文档。

## 📚 学习内容

### React 核心概念

这个项目涵盖了以下 React 核心概念：

1. **组件化开发** - 学习如何创建和使用 React 组件
2. **JSX 语法** - 学习如何在 JavaScript 中编写类似 HTML 的代码
3. **状态管理** - 使用 `useState` Hook 管理组件状态
4. **副作用处理** - 使用 `useEffect` Hook 处理副作用
5. **事件处理** - 学习如何处理用户交互事件
6. **列表渲染** - 学习如何使用 `map` 方法渲染动态列表
7. **条件渲染** - 学习如何根据条件显示不同的内容
8. **Props 传递** - 学习如何在组件间传递数据

### Next.js 学习资源

`learning/` 目录下包含了完整的 Next.js 学习文档：

1. **Next.js学习内容总结.md** - 📌 **从这里开始！** 学习资源总览和路径指引
2. **Next.js学习指南.md** - Next.js 基础介绍和学习路径
3. **Next.js路由系统.md** - Pages Router 和 App Router 详解
4. **Next.js数据获取.md** - SSG、SSR、ISR 等数据获取方法
5. **Next.js-API路由.md** - 创建和管理 API 端点
6. **Next.js-App-Router.md** - 新版 App Router 完整指南
7. **Next.js实用示例.md** - 实际项目代码示例
8. **Next.js组件示例说明.md** - React 项目中的 Next.js 示例组件说明

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

然后在浏览器中打开显示的本地地址（通常是 `http://localhost:5173`）

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
learn-js/
├── src/                     # React 应用源代码
│   ├── components/          # React 组件
│   │   ├── Counter.jsx      # 计数器组件 - 学习 useState
│   │   ├── TodoList.jsx     # 待办事项组件 - 学习列表渲染
│   │   ├── UserCard.jsx     # 用户卡片组件 - 学习 useEffect
│   │   └── ...              # 其他示例组件
│   ├── hooks/               # 自定义 Hooks
│   ├── App.jsx              # 主应用组件
│   ├── main.jsx             # 应用入口文件
│   ├── App.css              # 应用样式
│   └── index.css            # 全局样式
├── learning/                # 学习文档目录
│   ├── Next.js学习指南.md
│   ├── Next.js路由系统.md
│   ├── Next.js数据获取.md
│   ├── Next.js-API路由.md
│   ├── Next.js-App-Router.md
│   ├── Next.js实用示例.md
│   └── ...                  # 其他学习文档
├── index.html               # HTML 入口文件
├── vite.config.js           # Vite 配置文件
├── package.json             # 项目配置和依赖
└── README.md                # 项目说明
```

## 🎯 示例组件说明

### 1. Counter（计数器）
- **学习重点**: `useState` Hook
- **功能**: 增加、减少、重置计数器
- **知识点**: 状态管理、事件处理

### 2. TodoList（待办事项）
- **学习重点**: 列表渲染、数组状态管理
- **功能**: 添加、删除、切换完成状态的待办事项
- **知识点**: `map` 方法、key 属性、数组更新

### 3. UserCard（用户卡片）
- **学习重点**: `useEffect` Hook、条件渲染
- **功能**: 显示用户信息，支持刷新数据
- **知识点**: 副作用处理、异步操作、加载状态

## 💡 学习建议

1. **从简单开始**: 先理解 Counter 组件，掌握 `useState` 的基本用法
2. **逐步深入**: 然后学习 TodoList，理解列表渲染和数组操作
3. **掌握副作用**: 最后学习 UserCard，理解 `useEffect` 的使用场景
4. **动手实践**: 尝试修改代码，添加新功能，加深理解
5. **阅读文档**: 遇到问题查阅 [React 官方文档](https://react.dev)

## 🛠️ 技术栈

### React 部分
- **React 18** - UI 框架
- **Vite** - 构建工具
- **JavaScript (ES6+)** - 编程语言

### Next.js 学习资源
- 详细的 Next.js 学习文档
- Pages Router 和 App Router 完整指南
- 数据获取方法详解
- API 路由开发指南
- 实用代码示例

## 📖 下一步学习

### React 进阶
掌握了 React 基础后，你可以继续学习：

- React Router（路由）
- Context API（全局状态管理）
- 自定义 Hooks
- 性能优化（useMemo, useCallback）
- 表单处理
- API 集成

### Next.js 学习路径

如果你准备好学习 Next.js，可以按照以下顺序阅读文档：

1. **入门** - 阅读 `learning/Next.js学习指南.md`
   - 了解 Next.js 是什么
   - 理解与 React 的区别
   - 学习核心概念

2. **路由系统** - 阅读 `learning/Next.js路由系统.md`
   - Pages Router 基础
   - App Router 新特性
   - 动态路由和嵌套路由

3. **数据获取** - 阅读 `learning/Next.js数据获取.md`
   - getStaticProps (SSG)
   - getServerSideProps (SSR)
   - 客户端数据获取
   - App Router 数据获取

4. **API 开发** - 阅读 `learning/Next.js-API路由.md`
   - 创建 API 端点
   - RESTful API 设计
   - 认证和授权

5. **App Router** - 阅读 `learning/Next.js-App-Router.md`
   - Server Components
   - Client Components
   - Streaming 和 Suspense

6. **实战练习** - 参考 `learning/Next.js实用示例.md`
   - 博客系统
   - 电商应用
   - 用户认证

### 推荐资源

- [React 官方文档](https://react.dev) - React 最新文档
- [Next.js 官方文档](https://nextjs.org/docs) - Next.js 官方指南
- [Next.js 中文文档](https://www.nextjs.cn/) - 中文翻译版本
- [Next.js 学习课程](https://nextjs.org/learn) - 官方互动教程

祝你学习愉快！🎉

