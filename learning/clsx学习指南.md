# clsx 使用指南

## 什么是 clsx？

`clsx` 是一个轻量级的 JavaScript 工具库（< 300 bytes），用于条件性地构建 `className` 字符串。它特别适用于 React 开发中需要根据条件动态添加 CSS 类名的场景。

## 为什么使用 clsx？

### ❌ 不使用 clsx 的问题

```javascript
// 代码冗长且容易出错
const classes = [
  'btn',
  isActive ? 'btn-active' : '',
  isDisabled ? 'btn-disabled' : '',
  variant === 'primary' ? 'btn-primary' : '',
  variant === 'danger' ? 'btn-danger' : ''
].filter(Boolean).join(' ');
```

### ✅ 使用 clsx 的优势

```javascript
// 简洁清晰，易于维护
const classes = clsx('btn', {
  'btn-active': isActive,
  'btn-disabled': isDisabled,
  'btn-primary': variant === 'primary',
  'btn-danger': variant === 'danger'
});
```

**主要优势：**
1. **代码更简洁易读** - 使用对象语法，一目了然
2. **自动处理 falsy 值** - 自动过滤 `false`、`null`、`undefined`、`0`、`''` 等
3. **支持多种输入格式** - 字符串、对象、数组都可以
4. **性能优秀** - 体积小，执行快
5. **类型安全** - 配合 TypeScript 使用体验更好

## 安装

```bash
npm install clsx
```

## 基础用法

### 1. 字符串组合

```javascript
import clsx from 'clsx';

clsx('foo', 'bar', 'baz');
// => "foo bar baz"
```

### 2. 条件类名（对象语法）

```javascript
const isActive = true;
const isDisabled = false;

clsx('button', {
  'button-active': isActive,      // 添加
  'button-disabled': isDisabled   // 不添加
});
// => "button button-active"
```

### 3. 数组语法

```javascript
const baseClasses = ['container', 'flex'];
const additionalClasses = ['p-4', 'bg-white'];

clsx(baseClasses, additionalClasses, 'rounded');
// => "container flex p-4 bg-white rounded"
```

### 4. 混合使用

```javascript
const isLoading = true;
const variant = 'success';

clsx(
  'card',                          // 基础类名
  {
    'card-loading': isLoading,     // 条件类名
    'card-success': variant === 'success'
  },
  ['shadow-md', 'border'],         // 数组类名
  variant && `card-${variant}`     // 条件字符串
);
// => "card card-loading card-success shadow-md border card-success"
```

### 5. 处理 falsy 值

clsx 会自动过滤掉所有 falsy 值：

```javascript
clsx(
  'foo',
  false && 'bar',        // 忽略
  null && 'baz',         // 忽略
  undefined && 'qux',    // 忽略
  0 && 'zero',           // 忽略
  '' && 'empty',         // 忽略
  'actual'               // 添加
);
// => "foo actual"
```

## React 组件中的实际应用

### 示例：Button 组件

```jsx
import clsx from 'clsx';
import './Button.css';

function Button({ 
  variant = 'default', 
  size = 'medium',
  disabled = false,
  loading = false,
  className,
  ...props 
}) {
  const buttonClasses = clsx(
    'btn',                              // 基础类名
    {
      // 变体样式
      'btn-primary': variant === 'primary',
      'btn-danger': variant === 'danger',
      
      // 尺寸样式
      'btn-small': size === 'small',
      'btn-medium': size === 'medium',
      'btn-large': size === 'large',
      
      // 状态样式
      'btn-disabled': disabled,
      'btn-loading': loading
    },
    className  // 允许外部传入额外的类名
  );

  return (
    <button 
      className={buttonClasses}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? '加载中...' : props.children}
    </button>
  );
}
```

### 使用示例

```jsx
// 基础用法
<Button variant="primary">点击我</Button>

// 组合多个属性
<Button 
  variant="danger" 
  size="large" 
  disabled
>
  禁用按钮
</Button>

// 加载状态
<Button variant="primary" loading>
  提交中...
</Button>

// 添加自定义类名
<Button 
  variant="primary" 
  className="my-custom-class"
>
  自定义样式
</Button>
```

## 常见使用场景

### 1. 导航菜单激活状态

```jsx
function NavItem({ isActive, children }) {
  return (
    <li className={clsx('nav-item', { 'nav-item-active': isActive })}>
      {children}
    </li>
  );
}
```

### 2. 表单验证状态

```jsx
function Input({ error, success, ...props }) {
  return (
    <input
      className={clsx('input', {
        'input-error': error,
        'input-success': success
      })}
      {...props}
    />
  );
}
```

### 3. 响应式布局

```jsx
function Container({ isMobile, isTablet, isDesktop }) {
  return (
    <div className={clsx('container', {
      'container-mobile': isMobile,
      'container-tablet': isTablet,
      'container-desktop': isDesktop
    })}>
      {/* 内容 */}
    </div>
  );
}
```

### 4. 主题切换

```jsx
function App({ theme }) {
  return (
    <div className={clsx('app', {
      'app-light': theme === 'light',
      'app-dark': theme === 'dark'
    })}>
      {/* 应用内容 */}
    </div>
  );
}
```

## 与模板字符串结合

```javascript
const prefix = 'ui';
const component = 'button';
const state = 'active';

clsx(
  `${prefix}-${component}`,           // "ui-button"
  `${prefix}-${component}--${state}`  // "ui-button--active"
);
// => "ui-button ui-button--active"
```

## 最佳实践

1. **总是将基础类名放在第一位** - 便于阅读和维护
2. **使用对象语法处理条件类名** - 更清晰直观
3. **将外部传入的 className 放在最后** - 允许覆盖默认样式
4. **避免过度嵌套** - 保持代码简洁
5. **配合 CSS Modules 或 Tailwind CSS 使用** - 效果更佳

## 相关资源

- [clsx GitHub 仓库](https://github.com/lukeed/clsx)
- [npm 包页面](https://www.npmjs.com/package/clsx)
- 项目示例：`src/components/Button.jsx`
- 学习代码：`learning/clsx使用示例.js`

## 总结

clsx 是一个简单但强大的工具，它让条件类名的管理变得轻松愉快。在 React 开发中，合理使用 clsx 可以让你的代码更加清晰、易维护。

记住：**简洁的代码就是最好的代码！** 🎉

