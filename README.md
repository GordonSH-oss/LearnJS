# React 学习项目

这是一个用于学习 React 的项目，包含了多个实用的示例组件。

## 📚 学习内容

这个项目涵盖了以下 React 核心概念：

1. **组件化开发** - 学习如何创建和使用 React 组件
2. **JSX 语法** - 学习如何在 JavaScript 中编写类似 HTML 的代码
3. **状态管理** - 使用 `useState` Hook 管理组件状态
4. **副作用处理** - 使用 `useEffect` Hook 处理副作用
5. **事件处理** - 学习如何处理用户交互事件
6. **列表渲染** - 学习如何使用 `map` 方法渲染动态列表
7. **条件渲染** - 学习如何根据条件显示不同的内容
8. **Props 传递** - 学习如何在组件间传递数据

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
├── src/
│   ├── components/          # React 组件
│   │   ├── Counter.jsx      # 计数器组件 - 学习 useState
│   │   ├── TodoList.jsx     # 待办事项组件 - 学习列表渲染
│   │   └── UserCard.jsx     # 用户卡片组件 - 学习 useEffect
│   ├── App.jsx              # 主应用组件
│   ├── main.jsx             # 应用入口文件
│   ├── App.css              # 应用样式
│   └── index.css            # 全局样式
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

- **React 18** - UI 框架
- **Vite** - 构建工具
- **JavaScript (ES6+)** - 编程语言

## 📖 下一步学习

掌握了这些基础后，你可以继续学习：

- React Router（路由）
- Context API（全局状态管理）
- 自定义 Hooks
- 性能优化（useMemo, useCallback）
- 表单处理
- API 集成

祝你学习愉快！🎉

