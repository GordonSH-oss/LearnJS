# CSS 布局知识点大全

这是一份全面的 CSS 布局学习指南，涵盖所有重要的布局概念和技巧。

---

## 📚 目录

1. [盒模型（Box Model）](#1-盒模型box-model)
2. [Flexbox 布局详解](#2-flexbox-布局详解)
3. [Grid 网格布局](#3-grid-网格布局)
4. [定位（Position）](#4-定位position)
5. [浮动（Float）](#5-浮动float)
6. [响应式布局](#6-响应式布局)
7. [常见布局模式](#7-常见布局模式)

---

## 1. 盒模型（Box Model）

### 什么是盒模型？

每个 HTML 元素都可以看作一个盒子，由以下部分组成：

```
┌─────────────────────────────────┐
│         margin (外边距)          │
│  ┌───────────────────────────┐  │
│  │      border (边框)         │  │
│  │  ┌─────────────────────┐   │  │
│  │  │   padding (内边距)  │   │  │
│  │  │  ┌───────────────┐  │   │  │
│  │  │  │   content     │  │   │  │
│  │  │  │   (内容)      │  │   │  │
│  │  │  └───────────────┘  │   │  │
│  │  └─────────────────────┘   │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘
```

### 盒模型的组成部分

```css
.element {
  width: 200px;           /* 内容宽度 */
  height: 100px;          /* 内容高度 */
  padding: 20px;           /* 内边距（内容与边框的距离）*/
  border: 2px solid #000; /* 边框 */
  margin: 10px;            /* 外边距（与其他元素的距离）*/
}
```

### box-sizing 属性

**默认值：`content-box`**
```css
.element {
  box-sizing: content-box;  /* 默认值 */
  width: 200px;              /* 只包括内容，不包括 padding 和 border */
  padding: 20px;             /* 会增加总宽度 */
  border: 2px solid;         /* 会增加总宽度 */
  /* 总宽度 = 200 + 20*2 + 2*2 = 244px */
}
```

**推荐：`border-box`**
```css
.element {
  box-sizing: border-box;    /* 推荐使用 */
  width: 200px;              /* 包括内容、padding 和 border */
  padding: 20px;             /* 不会增加总宽度 */
  border: 2px solid;        /* 不会增加总宽度 */
  /* 总宽度 = 200px（固定）*/
}
```

**全局设置（推荐）：**
```css
* {
  box-sizing: border-box;  /* 所有元素都使用 border-box */
}
```

---

## 2. Flexbox 布局详解

### 基本概念

Flexbox 是一维布局系统，用于在一个方向上（横向或纵向）排列元素。

### 容器属性（父元素）

#### `display: flex`
启用 Flexbox 布局

#### `flex-direction` - 排列方向
```css
.container {
  flex-direction: row;        /* 横向排列（默认）*/
  flex-direction: column;     /* 纵向排列 */
  flex-direction: row-reverse; /* 横向反向 */
  flex-direction: column-reverse; /* 纵向反向 */
}
```

#### `justify-content` - 主轴对齐
```css
.container {
  justify-content: flex-start;    /* 左对齐（默认）*/
  justify-content: center;        /* 居中 */
  justify-content: flex-end;      /* 右对齐 */
  justify-content: space-between; /* 两端对齐，中间等距 */
  justify-content: space-around;  /* 周围等距 */
  justify-content: space-evenly;  /* 完全等距 */
}
```

**视觉效果：**
```
flex-start:    [1][2][3]───────
center:        ───[1][2][3]───
flex-end:      ───────[1][2][3]
space-between: [1]───[2]───[3]
space-around:  ─[1]──[2]──[3]─
space-evenly:  ─[1]─[2]─[3]─
```

#### `align-items` - 交叉轴对齐
```css
.container {
  align-items: stretch;      /* 拉伸填满（默认）*/
  align-items: flex-start;   /* 顶部对齐 */
  align-items: center;       /* 居中对齐 */
  align-items: flex-end;     /* 底部对齐 */
  align-items: baseline;     /* 基线对齐 */
}
```

#### `gap` - 子元素间距
```css
.container {
  gap: 1rem;              /* 统一间距 */
  gap: 1rem 2rem;        /* 行间距 列间距 */
  row-gap: 1rem;         /* 行间距 */
  column-gap: 2rem;      /* 列间距 */
}
```

#### `flex-wrap` - 换行
```css
.container {
  flex-wrap: nowrap;      /* 不换行（默认）*/
  flex-wrap: wrap;        /* 换行 */
  flex-wrap: wrap-reverse; /* 反向换行 */
}
```

### 子元素属性

#### `flex` - 弹性空间
```css
.item {
  flex: 1;                /* 占据剩余空间 */
  flex: 0 1 auto;        /* 不放大，可缩小，基础大小自动 */
  flex: 1 1 0;           /* 等分空间 */
  flex: 2;               /* 占据 2 倍空间 */
}
```

**`flex` 是三个属性的简写：**
- `flex-grow`: 放大比例（默认 0）
- `flex-shrink`: 缩小比例（默认 1）
- `flex-basis`: 基础大小（默认 auto）

#### `align-self` - 单独对齐
```css
.item {
  align-self: flex-start;  /* 覆盖父元素的 align-items */
  align-self: center;
  align-self: flex-end;
}
```

### 实际应用示例

```css
/* 导航栏 */
.nav {
  display: flex;
  justify-content: space-between;  /* 左右分布 */
  align-items: center;
}

/* 卡片列表 */
.card-list {
  display: flex;
  flex-wrap: wrap;                 /* 允许换行 */
  gap: 1rem;                      /* 间距 */
}

/* 垂直居中 */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```

---

## 3. Grid 网格布局

### 基本概念

Grid 是二维布局系统，可以同时控制行和列。

### 容器属性

#### `display: grid`
启用 Grid 布局

#### `grid-template-columns` - 定义列
```css
.container {
  grid-template-columns: 200px 200px 200px;  /* 3 列，每列 200px */
  grid-template-columns: 1fr 2fr 1fr;       /* 3 列，比例 1:2:1 */
  grid-template-columns: repeat(3, 1fr);      /* 3 列，等宽 */
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); /* 自适应 */
}
```

#### `grid-template-rows` - 定义行
```css
.container {
  grid-template-rows: 100px 200px 100px;     /* 3 行 */
  grid-template-rows: repeat(3, 1fr);         /* 3 行，等高 */
}
```

#### `gap` - 网格间距
```css
.container {
  gap: 1rem;              /* 统一间距 */
  gap: 1rem 2rem;        /* 行间距 列间距 */
  row-gap: 1rem;
  column-gap: 2rem;
}
```

#### `grid-template-areas` - 命名区域
```css
.container {
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
```

### 子元素属性

#### `grid-column` / `grid-row` - 位置控制
```css
.item {
  grid-column: 1 / 3;     /* 从第 1 列到第 3 列 */
  grid-row: 1 / 2;        /* 从第 1 行到第 2 行 */
  grid-column: span 2;    /* 跨越 2 列 */
}
```

### 实际应用示例

```css
/* 响应式网格 */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

/* 经典布局 */
.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: 60px 1fr 60px;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  height: 100vh;
}
```

---

## 4. 定位（Position）

### position 属性值

#### `static` - 静态定位（默认）
```css
.element {
  position: static;  /* 默认值，正常文档流 */
}
```

#### `relative` - 相对定位
```css
.element {
  position: relative;
  top: 20px;         /* 相对于原位置向下移动 20px */
  left: 10px;        /* 相对于原位置向右移动 10px */
}
```
- 相对于**原位置**移动
- 仍占据原空间

#### `absolute` - 绝对定位
```css
.element {
  position: absolute;
  top: 0;
  right: 0;
}
```
- 相对于**最近的定位父元素**（position 不是 static）
- **脱离文档流**，不占据空间
- 如果没有定位父元素，相对于 `<body>`

#### `fixed` - 固定定位
```css
.element {
  position: fixed;
  top: 0;
  right: 0;
}
```
- 相对于**视口（viewport）**定位
- **脱离文档流**
- 常用于导航栏、返回顶部按钮

#### `sticky` - 粘性定位
```css
.element {
  position: sticky;
  top: 0;            /* 滚动到顶部时固定 */
}
```
- 结合 `relative` 和 `fixed`
- 滚动到指定位置时固定

### z-index - 层级控制
```css
.element {
  position: relative;
  z-index: 10;       /* 数字越大，层级越高 */
}
```

---

## 5. 浮动（Float）

### 基本用法

```css
.element {
  float: left;       /* 向左浮动 */
  float: right;      /* 向右浮动 */
  float: none;       /* 不浮动（默认）*/
}
```

### 清除浮动

```css
/* 方法 1：clearfix */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* 方法 2：clear 属性 */
.footer {
  clear: both;       /* 清除左右浮动 */
}
```

**注意：** 现在更推荐使用 Flexbox 或 Grid，而不是 Float。

---

## 6. 响应式布局

### 媒体查询（Media Queries）

```css
/* 移动端优先 */
.container {
  width: 100%;
}

/* 平板 */
@media (min-width: 768px) {
  .container {
    width: 750px;
    margin: 0 auto;
  }
}

/* 桌面 */
@media (min-width: 1200px) {
  .container {
    width: 1170px;
  }
}
```

### 常用断点

```css
/* 手机 */
@media (max-width: 767px) { }

/* 平板 */
@media (min-width: 768px) and (max-width: 1199px) { }

/* 桌面 */
@media (min-width: 1200px) { }
```

### 响应式单位

```css
.element {
  width: 100%;              /* 百分比 */
  font-size: 1rem;          /* rem：相对于根元素 */
  font-size: 1em;           /* em：相对于父元素 */
  width: 50vw;              /* vw：视口宽度 */
  height: 50vh;             /* vh：视口高度 */
}
```

---

## 7. 常见布局模式

### 7.1 居中布局

#### 水平居中
```css
/* 方法 1：margin auto（块级元素）*/
.element {
  width: 200px;
  margin: 0 auto;
}

/* 方法 2：flexbox */
.container {
  display: flex;
  justify-content: center;
}

/* 方法 3：text-align（行内元素）*/
.container {
  text-align: center;
}
```

#### 垂直居中
```css
/* 方法 1：flexbox（推荐）*/
.container {
  display: flex;
  align-items: center;
  height: 100vh;
}

/* 方法 2：绝对定位 */
.element {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
```

#### 完全居中
```css
/* flexbox（最简单）*/
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

/* 绝对定位 */
.element {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

### 7.2 两栏布局

```css
/* 方法 1：flexbox */
.layout {
  display: flex;
}

.sidebar {
  width: 200px;
}

.main {
  flex: 1;
}

/* 方法 2：grid */
.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
}
```

### 7.3 三栏布局

```css
/* flexbox */
.layout {
  display: flex;
}

.left {
  width: 200px;
}

.main {
  flex: 1;
}

.right {
  width: 200px;
}

/* grid */
.layout {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
}
```

### 7.4 圣杯布局 / 双飞翼布局

```css
/* 使用 grid（最简单）*/
.layout {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  grid-template-areas: "left main right";
}

.left { grid-area: left; }
.main { grid-area: main; }
.right { grid-area: right; }
```

### 7.5 卡片网格布局

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}
```

---

## 🎯 布局选择指南

| 需求 | 推荐方案 | 原因 |
|------|---------|------|
| 简单的横向/纵向排列 | **Flexbox** | 简单、灵活 |
| 复杂的二维网格 | **Grid** | 精确控制 |
| 居中元素 | **Flexbox** | 最简单 |
| 响应式布局 | **Grid + Media Queries** | 自适应 |
| 固定位置元素 | **Position: fixed** | 固定定位 |
| 粘性导航栏 | **Position: sticky** | 滚动固定 |

---

## 💡 最佳实践

1. **优先使用 Flexbox**：适合大多数场景
2. **复杂布局用 Grid**：二维布局更强大
3. **使用 `box-sizing: border-box`**：避免尺寸计算问题
4. **移动端优先**：响应式设计从移动端开始
5. **避免过度嵌套**：保持结构简单
6. **使用语义化 HTML**：结构清晰

---

## 📖 学习路径建议

1. **基础**：盒模型 → Flexbox → Grid
2. **进阶**：定位 → 响应式布局
3. **实战**：常见布局模式 → 项目实践

希望这份指南对你有帮助！🎉

