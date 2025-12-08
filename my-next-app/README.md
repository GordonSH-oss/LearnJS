# Next.js 学习项目

这是一个完整的 Next.js 学习项目，包含多个实用的示例，帮助你掌握 Next.js 的核心功能。

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

然后在浏览器中打开 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm start
```

## 📚 学习示例

本项目包含以下实用示例：

### 1. 📝 博客系统 (`/blog`)
**学习内容**：静态生成（SSG）和增量静态再生成（ISR）

- ✅ 使用 `generateStaticParams()` 预生成页面
- ✅ 动态路由 `[slug]`
- ✅ ISR（`revalidate: 60`）
- ✅ 动态元数据生成（SEO）
- ✅ `notFound()` 处理404

**关键文件**：
- `app/blog/page.tsx` - 博客列表页
- `app/blog/[slug]/page.tsx` - 文章详情页
- `app/lib/posts.ts` - 数据层

### 2. 🛍️ 产品列表 (`/products`)
**学习内容**：服务端渲染（SSR）和实时数据

- ✅ 使用 `dynamic = 'force-dynamic'` 启用 SSR
- ✅ 搜索、筛选、排序功能
- ✅ URL 查询参数处理（`searchParams`）
- ✅ Server Component + Client Component 结合
- ✅ useTransition 优化用户体验

**关键文件**：
- `app/products/page.tsx` - 产品列表页（Server Component）
- `app/products/ProductsClient.tsx` - 筛选器（Client Component）
- `app/lib/products.ts` - 产品数据

### 3. 🔌 API 路由 (`/api-demo`)
**学习内容**：创建和使用 API 端点

- ✅ Route Handlers（`route.ts`）
- ✅ 支持 GET、POST、PUT、DELETE 方法
- ✅ 动态路由 API（`/api/posts/[id]`）
- ✅ 错误处理和状态码
- ✅ NextResponse 使用

**关键文件**：
- `app/api/posts/route.ts` - 文章列表 API
- `app/api/posts/[id]/route.ts` - 单个文章 API
- `app/api-demo/page.tsx` - API 测试页面

### 4. 📋 Server Actions 表单 (`/forms`)
**学习内容**：使用 Server Actions 处理表单

- ✅ `'use server'` 声明服务器函数
- ✅ `useFormState` 处理表单状态
- ✅ `useFormStatus` 显示提交状态
- ✅ `revalidatePath()` 重新验证数据
- ✅ 表单验证和错误处理
- ✅ 渐进式增强（无 JS 也能工作）

**关键文件**：
- `app/forms/page.tsx` - 表单页面
- `app/forms/TodoForm.tsx` - 待办事项表单
- `app/forms/FeedbackForm.tsx` - 反馈表单
- `app/actions/todos.ts` - Server Actions

## 🎓 学习路径

### 第一周：基础概念
1. **Day 1-2**: 学习 SSG（博客系统）
   - 理解静态生成的优势
   - 掌握 `generateStaticParams()`
   - 学习 ISR 的使用

2. **Day 3-4**: 学习 SSR（产品列表）
   - 理解服务端渲染
   - 掌握 URL 参数处理
   - 学习 Server Component 和 Client Component

### 第二周：API 和表单
3. **Day 5-6**: 学习 API 路由
   - 创建 RESTful API
   - 处理不同 HTTP 方法
   - 错误处理

4. **Day 7**: 学习 Server Actions
   - 表单处理
   - 数据重新验证
   - useFormState 和 useFormStatus

## 📁 项目结构

```
my-next-app/
├── app/
│   ├── actions/           # Server Actions
│   │   └── todos.ts
│   ├── api/               # API 路由
│   │   └── posts/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── blog/              # 博客示例（SSG/ISR）
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── products/          # 产品列表示例（SSR）
│   │   ├── page.tsx
│   │   └── ProductsClient.tsx
│   ├── forms/             # Server Actions 表单
│   │   ├── page.tsx
│   │   ├── TodoForm.tsx
│   │   └── FeedbackForm.tsx
│   ├── api-demo/          # API 测试页面
│   │   └── page.tsx
│   ├── lib/               # 数据层
│   │   ├── posts.ts
│   │   └── products.ts
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── public/                # 静态资源
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ 技术栈

- **Next.js 16** - React 框架
- **React 19** - UI 库
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架

## 💡 核心概念总结

### Server Components vs Client Components

| 特性 | Server Component | Client Component |
|------|------------------|------------------|
| **渲染位置** | 服务器 | 客户端（也会预渲染） |
| **数据获取** | ✅ 可直接获取 | ❌ 需使用 API |
| **后端资源** | ✅ 可直接访问 | ❌ 不可访问 |
| **React Hooks** | ❌ 不支持 | ✅ 支持 |
| **交互性** | ❌ 不支持 | ✅ 支持 |
| **声明方式** | 默认 | `'use client'` |

### 渲染策略

| 策略 | 何时使用 | 示例 |
|------|----------|------|
| **SSG** | 内容不常变化 | 博客、文档 |
| **ISR** | 内容定期更新 | 新闻、产品 |
| **SSR** | 需要实时数据 | 用户仪表盘 |
| **CSR** | 交互式组件 | 表单、筛选器 |

### 数据获取方法

```typescript
// 1. Server Component 中直接获取
async function getData() {
  const res = await fetch('...')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return <div>{data.title}</div>
}

// 2. Server Actions
'use server'
export async function createPost(formData: FormData) {
  // 服务器端处理
  await db.posts.create(...)
  revalidatePath('/blog')
}

// 3. API 路由
// app/api/posts/route.ts
export async function GET() {
  const posts = await db.posts.findAll()
  return Response.json({ posts })
}
```

## 🎯 最佳实践

### 1. 数据获取
- ✅ 优先使用 Server Components 直接获取数据
- ✅ 使用 `fetch` 的缓存选项控制缓存策略
- ✅ 并行获取独立数据（Promise.all）
- ❌ 避免在 Client Components 中获取敏感数据

### 2. 组件组织
- ✅ 默认使用 Server Components
- ✅ 只在需要交互时使用 Client Components
- ✅ 将 Client Components 放在组件树的叶子节点
- ✅ 通过 props 将数据传递给 Client Components

### 3. 表单处理
- ✅ 优先使用 Server Actions
- ✅ 使用 useFormState 处理状态
- ✅ 使用 useFormStatus 显示加载状态
- ✅ 使用 revalidatePath 刷新数据

### 4. API 路由
- ✅ 用于需要公开的 API 端点
- ✅ 处理第三方 Webhook
- ✅ 实现复杂的业务逻辑
- ❌ 不要用于内部数据获取（改用 Server Components）

## 📖 相关文档

- [Next.js 官方文档](https://nextjs.org/docs)
- [React 官方文档](https://react.dev)
- [TypeScript 文档](https://www.typescriptlang.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

## 🔗 相关项目

- 查看 `../learning/` 目录获取更多学习文档
- 查看 `../src/` 目录的 React 示例组件

## 🤝 贡献

这是一个学习项目，欢迎提出建议和改进！

## 📝 许可

MIT

---

**祝你学习愉快！🎉**

如果遇到问题，请查看：
1. Next.js 官方文档
2. 项目中的代码注释
3. ../learning/ 目录下的详细文档
