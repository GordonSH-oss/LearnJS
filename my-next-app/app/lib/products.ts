// 产品数据模型
export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  stock: number
  image: string
  rating: number
}

const products: Product[] = [
  {
    id: 1,
    name: 'Next.js 实战教程',
    description: '从零开始学习 Next.js 开发现代 Web 应用',
    price: 99,
    category: '教程',
    stock: 50,
    image: '📚',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'React Hooks 指南',
    description: '深入理解 React Hooks 的使用和最佳实践',
    price: 79,
    category: '教程',
    stock: 30,
    image: '⚛️',
    rating: 4.6,
  },
  {
    id: 3,
    name: 'TypeScript 入门',
    description: '掌握 TypeScript 类型系统和高级特性',
    price: 89,
    category: '教程',
    stock: 40,
    image: '📘',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Tailwind CSS 实战',
    description: '使用 Tailwind CSS 快速构建现代界面',
    price: 69,
    category: '教程',
    stock: 60,
    image: '🎨',
    rating: 4.5,
  },
  {
    id: 5,
    name: 'Node.js 后端开发',
    description: '使用 Node.js 构建高性能后端服务',
    price: 109,
    category: '教程',
    stock: 25,
    image: '🚀',
    rating: 4.9,
  },
  {
    id: 6,
    name: 'GraphQL 完全指南',
    description: '学习 GraphQL API 设计和实现',
    price: 99,
    category: '教程',
    stock: 35,
    image: '📊',
    rating: 4.6,
  },
  {
    id: 7,
    name: 'Docker 容器化',
    description: '掌握 Docker 和容器化部署',
    price: 119,
    category: '运维',
    stock: 20,
    image: '🐳',
    rating: 4.8,
  },
  {
    id: 8,
    name: 'MongoDB 数据库',
    description: 'NoSQL 数据库设计和优化',
    price: 89,
    category: '数据库',
    stock: 45,
    image: '🍃',
    rating: 4.4,
  },
]

// 模拟延迟
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface ProductsQuery {
  search?: string
  category?: string
  sortBy?: 'price' | 'rating' | 'name'
  order?: 'asc' | 'desc'
}

// 获取产品列表（支持搜索和筛选）
export async function getProducts(query: ProductsQuery = {}): Promise<Product[]> {
  await delay(500) // 模拟网络延迟

  let filtered = [...products]

  // 搜索
  if (query.search) {
    const searchLower = query.search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
    )
  }

  // 分类筛选
  if (query.category && query.category !== 'all') {
    filtered = filtered.filter((p) => p.category === query.category)
  }

  // 排序
  if (query.sortBy) {
    filtered.sort((a, b) => {
      const field = query.sortBy!
      const order = query.order === 'desc' ? -1 : 1
      
      if (field === 'price' || field === 'rating') {
        return (a[field] - b[field]) * order
      }
      
      if (field === 'name') {
        return a.name.localeCompare(b.name) * order
      }
      
      return 0
    })
  }

  return filtered
}

// 获取单个产品
export async function getProductById(id: number): Promise<Product | undefined> {
  await delay(200)
  return products.find((p) => p.id === id)
}

// 获取所有分类
export function getCategories(): string[] {
  return [...new Set(products.map((p) => p.category))]
}

// 获取产品统计
export async function getProductStats() {
  await delay(100)
  
  return {
    total: products.length,
    categories: getCategories().length,
    averagePrice: Math.round(
      products.reduce((sum, p) => sum + p.price, 0) / products.length
    ),
    totalStock: products.reduce((sum, p) => sum + p.stock, 0),
  }
}

