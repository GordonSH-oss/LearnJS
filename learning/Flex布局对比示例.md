# Flex 布局对比示例

## 场景：`.todo-input-section` div 的不同设置

### 情况 1：默认 block（不设置 display: flex）

```css
.todo-input-section {
  /* 不设置 display，默认是 block */
  gap: 1rem;
}
```

**视觉效果：**
```
┌─────────────────────────┐
│  [输入框输入框输入框...] │  ← input（inline-block）
└─────────────────────────┘
┌──────────┐
│ [添加]   │  ← button（inline-block）
└──────────┘
```

**特点：**
- div 独占一行 ✅
- input 和 button **垂直排列**（上下排列）
- 它们的高度**可以不同**

---

### 情况 2：设置 `display: flex`（当前代码）

```css
.todo-input-section {
  display: flex;  /* ✅ 当前设置 */
  gap: 1rem;
}
```

**视觉效果：**
```
┌─────────────────────────┬──────────┐
│ [输入框输入框输入框...] │ [添加]   │  ← 横向排列
└─────────────────────────┴──────────┘
```

**特点：**
- div 独占一行 ✅
- input 和 button **横向排列**（左右排列）
- 默认情况下，它们的高度**会被拉伸到相同**（因为 `align-items: stretch`）

---

### 情况 3：设置 `display: flex` + `align-items: center`

```css
.todo-input-section {
  display: flex;
  align-items: center;  /* 垂直居中，保持各自高度 */
  gap: 1rem;
}
```

**视觉效果：**
```
┌─────────────────────────┬──────────┐
│ [输入框输入框输入框...] │ [添加]   │  ← 横向排列，垂直居中
└─────────────────────────┴──────────┘
     ↑ 高度不同，但垂直居中对齐
```

**特点：**
- div 独占一行 ✅
- input 和 button **横向排列**
- 它们的高度**可以不同**，但会垂直居中对齐

---

## 总结对比

| 设置 | div 行为 | 子元素排列 | 子元素高度 |
|------|---------|-----------|----------|
| **默认 block** | 独占一行 | 垂直排列 | 可以不同 |
| **`display: flex`**（默认） | 独占一行 | 横向排列 | **会被拉伸到相同** |
| **`display: flex` + `align-items: center`** | 独占一行 | 横向排列 | 可以不同，垂直居中 |

---

## 回答你的问题

> "这个 div 就是默认是 block，独占一行，元素的高度都一样？"

**部分正确：**

1. ✅ **div 默认是 block，独占一行** - 正确！
   - 无论是否设置 `display: flex`，div 本身都会独占一行

2. ⚠️ **元素的高度都一样** - 取决于设置：
   - 如果设置了 `display: flex` 且**没有设置** `align-items`：
     - ✅ 是的，高度会被拉伸到相同（默认 `align-items: stretch`）
   - 如果设置了 `display: flex` 且设置了 `align-items: center`：
     - ❌ 不是，高度可以不同，但会垂直居中
   - 如果**不设置** `display: flex`：
     - ❌ 不是，高度可以不同，且会垂直排列

---

## 当前代码的实际行为

```css
.todo-input-section {
  display: flex;  /* 横向排列 */
  gap: 1rem;
  /* 没有设置 align-items，默认是 stretch */
}
```

**结果：**
- ✅ div 独占一行
- ✅ input 和 button 横向排列
- ✅ input 和 button 的高度**会被拉伸到相同**（因为 `align-items: stretch`）

如果你想让它们保持各自的高度，可以添加：

```css
.todo-input-section {
  display: flex;
  align-items: center;  /* 垂直居中，保持各自高度 */
  gap: 1rem;
}
```

