// clsx 使用示例
// clsx 是一个用于条件性地构建 className 字符串的工具库
// 它可以帮助我们更优雅地处理 CSS 类名的组合和条件应用

import clsx from 'clsx';

// ============================================
// 1. 基础用法 - 简单的字符串组合
// ============================================
console.log('=== 基础用法 ===');
const basicClasses = clsx('foo', 'bar', 'baz');
console.log(basicClasses); // 输出: "foo bar baz"

// ============================================
// 2. 条件类名 - 使用布尔值控制类名
// ============================================
console.log('\n=== 条件类名 ===');
const isActive = true;
const isDisabled = false;

const conditionalClasses = clsx('button', {
  'button-active': isActive,      // 如果 isActive 为 true，添加 'button-active'
  'button-disabled': isDisabled   // 如果 isDisabled 为 true，添加 'button-disabled'
});
console.log(conditionalClasses); // 输出: "button button-active"

// ============================================
// 3. 对象语法 - 更直观的条件类名写法
// ============================================
console.log('\n=== 对象语法 ===');
const theme = 'dark';
const size = 'large';

const objectClasses = clsx({
  'btn': true,                    // 总是添加
  'btn-primary': theme === 'primary',
  'btn-dark': theme === 'dark',   // 这个会被添加
  'btn-small': size === 'small',
  'btn-large': size === 'large'   // 这个会被添加
});
console.log(objectClasses); // 输出: "btn btn-dark btn-large"

// ============================================
// 4. 数组语法 - 组合多个类名
// ============================================
console.log('\n=== 数组语法 ===');
const baseClasses = ['container', 'flex'];
const additionalClasses = ['p-4', 'bg-white'];

const arrayClasses = clsx(baseClasses, additionalClasses, 'rounded');
console.log(arrayClasses); // 输出: "container flex p-4 bg-white rounded"

// ============================================
// 5. 混合使用 - 字符串、对象、数组一起使用
// ============================================
console.log('\n=== 混合使用 ===');
const isLoading = true;
const hasError = false;
const variant = 'success';

const mixedClasses = clsx(
  'card',                          // 基础类名
  {
    'card-loading': isLoading,     // 条件类名
    'card-error': hasError,
    'card-success': variant === 'success'
  },
  ['shadow-md', 'border'],         // 数组类名
  variant && `card-${variant}`     // 条件字符串
);
console.log(mixedClasses); 
// 输出: "card card-loading card-success shadow-md border card-success"

// ============================================
// 6. 实际应用场景 - 按钮组件示例
// ============================================
console.log('\n=== 实际应用场景 ===');

function getButtonClasses(props) {
  const { 
    variant = 'default',  // 'default' | 'primary' | 'danger'
    size = 'medium',      // 'small' | 'medium' | 'large'
    disabled = false,
    loading = false,
    fullWidth = false
  } = props;

  return clsx(
    'btn',                              // 基础类名
    {
      // 变体样式
      'btn-default': variant === 'default',
      'btn-primary': variant === 'primary',
      'btn-danger': variant === 'danger',
      
      // 尺寸样式
      'btn-small': size === 'small',
      'btn-medium': size === 'medium',
      'btn-large': size === 'large',
      
      // 状态样式
      'btn-disabled': disabled,
      'btn-loading': loading,
      'btn-full-width': fullWidth
    }
  );
}

// 示例 1: 主要按钮，中等尺寸
const primaryButton = getButtonClasses({
  variant: 'primary',
  size: 'medium'
});
console.log('主要按钮:', primaryButton);
// 输出: "btn btn-primary btn-medium"

// 示例 2: 危险按钮，大尺寸，禁用状态
const dangerButton = getButtonClasses({
  variant: 'danger',
  size: 'large',
  disabled: true
});
console.log('危险按钮:', dangerButton);
// 输出: "btn btn-danger btn-large btn-disabled"

// 示例 3: 加载中的按钮
const loadingButton = getButtonClasses({
  variant: 'primary',
  loading: true
});
console.log('加载按钮:', loadingButton);
// 输出: "btn btn-primary btn-medium btn-loading"

// ============================================
// 7. 处理 falsy 值 - clsx 会自动过滤掉 falsy 值
// ============================================
console.log('\n=== 处理 falsy 值 ===');
const falsyClasses = clsx(
  'foo',
  false && 'bar',        // false 会被忽略
  null && 'baz',         // null 会被忽略
  undefined && 'qux',    // undefined 会被忽略
  0 && 'zero',           // 0 会被忽略
  '' && 'empty',         // 空字符串会被忽略
  'actual'               // 只有这个会被添加
);
console.log(falsyClasses); // 输出: "foo actual"

// ============================================
// 8. 与模板字符串结合使用
// ============================================
console.log('\n=== 与模板字符串结合 ===');
const prefix = 'ui';
const component = 'button';
const state = 'active';

const templateClasses = clsx(
  `${prefix}-${component}`,           // "ui-button"
  `${prefix}-${component}--${state}`  // "ui-button--active"
);
console.log(templateClasses); // 输出: "ui-button ui-button--active"

// ============================================
// 9. 实际 React 组件示例（注释形式）
// ============================================
console.log('\n=== React 组件示例 ===');
console.log(`
// React 组件中使用 clsx 的示例：

import clsx from 'clsx';
import './Button.css';

function Button({ 
  children, 
  variant = 'default', 
  size = 'medium',
  disabled = false,
  loading = false,
  className,
  ...props 
}) {
  const buttonClasses = clsx(
    'btn',
    {
      'btn-primary': variant === 'primary',
      'btn-secondary': variant === 'secondary',
      'btn-danger': variant === 'danger',
      'btn-small': size === 'small',
      'btn-medium': size === 'medium',
      'btn-large': size === 'large',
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
      {loading ? '加载中...' : children}
    </button>
  );
}

// 使用示例：
// <Button variant="primary" size="large">点击我</Button>
// <Button variant="danger" disabled>禁用按钮</Button>
// <Button variant="primary" loading>加载中</Button>
`);

// ============================================
// 10. 对比：不使用 clsx vs 使用 clsx
// ============================================
console.log('\n=== 对比：不使用 clsx vs 使用 clsx ===');
console.log(`
// ❌ 不使用 clsx - 代码冗长且容易出错
const classesWithoutClsx = [
  'btn',
  isActive ? 'btn-active' : '',
  isDisabled ? 'btn-disabled' : '',
  variant === 'primary' ? 'btn-primary' : '',
  variant === 'danger' ? 'btn-danger' : ''
].filter(Boolean).join(' ');

// ✅ 使用 clsx - 简洁清晰
const classesWithClsx = clsx('btn', {
  'btn-active': isActive,
  'btn-disabled': isDisabled,
  'btn-primary': variant === 'primary',
  'btn-danger': variant === 'danger'
});
`);

console.log('\n✅ clsx 使用示例演示完成！');
console.log('💡 提示：clsx 的主要优势：');
console.log('   1. 代码更简洁易读');
console.log('   2. 自动处理 falsy 值');
console.log('   3. 支持多种输入格式（字符串、对象、数组）');
console.log('   4. 性能优秀，体积小（< 300 bytes）');

