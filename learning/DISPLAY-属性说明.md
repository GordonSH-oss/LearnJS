# CSS Display 属性详解

`display` 是 CSS 中最重要的属性之一，它决定了元素如何显示和布局。

## 📋 常用 Display 值

### 1. `display: block` - 块级元素

**特点：**
- 独占一行（换行显示）
- 可以设置宽度和高度
- 默认宽度是 100%
- 可以设置 margin 和 padding

**示例：**
```css
.block-element {
  display: block;
  width: 200px;
  height: 100px;
  background: #667eea;
}
```

**常见的块级元素：**
- `<div>`, `<p>`, `<h1>`-`<h6>`, `<section>`, `<article>`, `<ul>`, `<li>`

**视觉效果：**
```
┌─────────────┐
│  Block 1    │  ← 独占一行
└─────────────┘
┌─────────────┐
│  Block 2    │  ← 独占一行
└─────────────┘
```

---

### 2. `display: inline` - 行内元素

**特点：**
- 不换行，在同一行显示
- **不能**设置宽度和高度（由内容决定）
- 只能设置左右 margin 和 padding
- 常用于文本内的小元素

**示例：**
```css
.inline-element {
  display: inline;
  color: red;
  /* width: 100px; ← 无效！ */
}
```

**常见的行内元素：**
- `<span>`, `<a>`, `<strong>`, `<em>`, `<img>`

**视觉效果：**
```
Inline1 Inline2 Inline3  ← 都在同一行
```

---

### 3. `display: inline-block` - 行内块元素

**特点：**
- 结合了 `inline` 和 `block` 的优点
- 不换行（像 inline）
- 可以设置宽度和高度（像 block）
- 常用于导航按钮、图标等

**示例：**
```css
.inline-block-element {
  display: inline-block;
  width: 100px;
  height: 50px;
  background: #667eea;
}
```

**视觉效果：**
```
┌────┐ ┌────┐ ┌────┐  ← 在同一行，但有固定大小
│Box1│ │Box2│ │Box3│
└────┘ └────┘ └────┘
```

---

### 4. `display: flex` - Flexbox 布局 ⭐ 最常用

**特点：**
- 弹性盒子布局
- 子元素可以灵活排列（横向或纵向）
- 强大的对齐和分布功能
- 现代布局的首选方案

**示例：**
```css
.flex-container {
  display: flex;
  flex-direction: row;        /* 横向排列 */
  justify-content: center;    /* 主轴对齐 */
  align-items: center;        /* 交叉轴对齐 */
  gap: 1rem;                  /* 子元素间距 */
}
```

**常用属性：**
- `flex-direction`: `row`（横向）| `column`（纵向）
- `justify-content`: `flex-start` | `center` | `flex-end` | `space-between` | `space-around`
- `align-items`: `flex-start` | `center` | `flex-end` | `stretch`
- `gap`: 子元素之间的间距

**视觉效果：**
```
横向排列（flex-direction: row）:
┌────┐ ┌────┐ ┌────┐
│Box1│ │Box2│ │Box3│
└────┘ └────┘ └────┘

纵向排列（flex-direction: column）:
┌────┐
│Box1│
├────┤
│Box2│
├────┤
│Box3│
└────┘
```

**项目中的实际例子：**
```css
/* App.css */
.app {
  display: flex;
  flex-direction: column;  /* 垂直排列：header 在上，main 在下 */
}

.nav {
  display: flex;
  justify-content: center;  /* 导航按钮居中 */
  gap: 1rem;                /* 按钮之间的间距 */
}

/* TodoList.css */
.todo-input-section {
  display: flex;            /* input 和 button 横向排列 */
  align-items: center;      /* 垂直居中对齐 */
  gap: 1rem;                /* 间距 */
}
```

---

### 5. `display: grid` - Grid 网格布局

**特点：**
- 二维网格布局（行和列）
- 适合复杂的布局结构
- 可以精确控制每个网格的位置

**示例：**
```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* 3 列，每列等宽 */
  grid-template-rows: auto;               /* 行高自动 */
  gap: 1rem;                               /* 网格间距 */
}
```

**视觉效果：**
```
┌─────┬─────┬─────┐
│Box1 │Box2 │Box3 │
├─────┼─────┼─────┤
│Box4 │Box5 │Box6 │
└─────┴─────┴─────┘
```

**项目中的实际例子：**
```css
/* App.css */
.feature-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  /* 自动适应列数，每列最小 250px，最大等分 */
  gap: 1.5rem;
}
```

---

### 6. `display: none` - 隐藏元素

**特点：**
- 完全隐藏元素（不占据空间）
- 元素不会渲染在页面上
- 常用于响应式设计、条件显示

**示例：**
```css
.hidden {
  display: none;  /* 完全隐藏，不占据空间 */
}

/* 对比：visibility: hidden 会占据空间 */
.invisible {
  visibility: hidden;  /* 隐藏但占据空间 */
}
```

**区别：**
- `display: none` → 不占据空间，不渲染
- `visibility: hidden` → 占据空间，但不显示

---

### 7. `display: table` - 表格布局（较少使用）

**特点：**
- 模拟表格布局
- 现在很少使用（可以用 flex 或 grid 替代）

**示例：**
```css
.table-container {
  display: table;
  width: 100%;
}

.table-row {
  display: table-row;
}

.table-cell {
  display: table-cell;
  padding: 1rem;
}
```

---

## 🎯 如何选择合适的 Display 值？

### 场景选择指南

| 需求 | 推荐 Display 值 | 说明 |
|------|---------------|------|
| 简单的横向排列 | `flex` | 最灵活，最常用 |
| 简单的纵向排列 | `flex` + `flex-direction: column` | 垂直布局 |
| 复杂的网格布局 | `grid` | 二维布局 |
| 文本内的小元素 | `inline` 或 `inline-block` | 不换行 |
| 独占一行的容器 | `block` | 默认行为 |
| 隐藏元素 | `none` | 完全不显示 |

---

## 📊 对比总结

| Display 值 | 换行？ | 可设置宽高？ | 常用场景 |
|-----------|--------|------------|---------|
| `block` | ✅ 换行 | ✅ 可以 | 容器、段落 |
| `inline` | ❌ 不换行 | ❌ 不可以 | 文本内元素 |
| `inline-block` | ❌ 不换行 | ✅ 可以 | 按钮、图标 |
| `flex` | 可控 | ✅ 可以 | **现代布局首选** |
| `grid` | 可控 | ✅ 可以 | 复杂网格布局 |
| `none` | - | - | 隐藏元素 |

---

## 💡 实际应用建议

### 1. 优先使用 Flexbox
```css
/* ✅ 推荐：现代、灵活 */
.container {
  display: flex;
  gap: 1rem;
}
```

### 2. 复杂布局用 Grid
```css
/* ✅ 推荐：二维布局 */
.layout {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
}
```

### 3. 简单场景用 Block/Inline
```css
/* ✅ 简单文本布局 */
.text-container {
  display: block;  /* 默认值，可省略 */
}

.highlight {
  display: inline;  /* 文本内高亮 */
}
```

---

## 🔍 在你的项目中查找示例

在你的项目中，可以找到这些 display 的实际应用：

1. **`display: flex`** - `App.css` 第 3、20 行，`TodoList.css` 第 14 行
2. **`display: grid`** - `App.css` 第 70 行
3. **`display: block`** - 大多数元素默认值
4. **`display: none`** - 可用于条件显示（如加载状态）

希望这个说明对你有帮助！🎉

